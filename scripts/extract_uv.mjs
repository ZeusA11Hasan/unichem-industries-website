/**
 * extract_uv.mjs
 * ----------------
 * This script extracts the Base Color texture from `cement_bag.glb`, computes the UV
 * coordinate bounds for the front face, back face, side panels (left & right), and
 * the top panel of the bag, and generates two visual aids:
 *   1. `cement_bag_uv_preview.png` – the original texture with rectangular outlines
 *      and labels for each region.
 *   2. `cement_bag_uv_map.png` – the same texture overlaid with semi‑transparent
 *      coloured boxes and labels, providing a quick visual mapping.
 *
 * The script uses the `@gltf-transform/core` library to read the GLB and access the
 * mesh geometry, and `jimp` for image manipulation.
 */

import { NodeIO } from "@gltf-transform/core";
import * as Jimp from "jimp";
import { writeFile } from "fs/promises";

// ---------------------------------------------------------------------------
// Helper functions
// ---------------------------------------------------------------------------

/**
 * Convert a UV coordinate (0‑1) to pixel space for a texture of given dimensions.
 * The V axis is flipped because image origin is top‑left while UV origin is bottom‑left.
 */
function uvToPixel(u, v, width, height) {
    const x = Math.round(u * (width - 1));
    // Flip V: 0 => bottom, 1 => top
    const y = Math.round((1 - v) * (height - 1));
    return { x, y };
}

/**
 * Determine which bag region a face belongs to based on its normal.
 * Returns one of: "front", "back", "sides", "top" or null (if not matched).
 */
function classifyRegion(normal) {
    const { x, y, z } = normal;
    const eps = 0.9; // tolerance for dot product
    // Front (+Z)
    if (z > eps) return "front";
    // Back (‑Z)
    if (z < -eps) return "back";
    // Top (+Y)
    if (y > eps) return "top";
    // Side panels (±X)
    if (Math.abs(x) > eps) return "sides";
    return null;
}

/**
 * Draw a rectangle outline on a Jimp image.
 */
function drawRectOutline(image, minX, minY, maxX, maxY, color) {
    // Top & bottom edges
    for (let x = minX; x <= maxX; x++) {
        image.setPixelColor(color, x, minY);
        image.setPixelColor(color, x, maxY);
    }
    // Left & right edges
    for (let y = minY; y <= maxY; y++) {
        image.setPixelColor(color, minX, y);
        image.setPixelColor(color, maxX, y);
    }
}

/**
 * Fill a rectangle region with a semi‑transparent colour.
 */
function fillRect(image, minX, minY, maxX, maxY, rgba) {
    const { r, g, b, a } = rgba;
    const overlayColor = Jimp.rgbaToInt(r, g, b, a);
    for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
            // Simple alpha blending over the existing pixel
            const src = image.getPixelColor(x, y);
            const srcRGBA = Jimp.intToRGBA(src);
            const outA = a + srcRGBA.a * (255 - a) / 255;
            const outR = Math.round((r * a + srcRGBA.r * srcRGBA.a * (255 - a) / 255) / outA);
            const outG = Math.round((g * a + srcRGBA.g * srcRGBA.a * (255 - a) / 255) / outA);
            const outB = Math.round((b * a + srcRGBA.b * srcRGBA.a * (255 - a) / 255) / outA);
            const blended = Jimp.rgbaToInt(outR, outG, outB, outA);
            image.setPixelColor(blended, x, y);
        }
    }
}

/**
 * Main execution block – async IIFE.
 */
(async () => {
    const glbPath = "cement_bag.glb";
    const io = new NodeIO();
    // NodeIO.read returns a Document; await it to get the actual document instance.
    const doc = await io.read(glbPath);

    // -----------------------------------------------------------------------
    // 1️⃣ Verify material and texture information
    // -----------------------------------------------------------------------
    const material = doc.getRoot().listMaterials().find(m => m.getName() === "Cement_Bag");
    if (!material) {
        console.error("Material 'Cement_Bag' not found in the GLB.");
        process.exit(1);
    }
    const baseColorTexInfo = material.getBaseColorTexture();
    if (!baseColorTexInfo) {
        console.error("Base Color texture not found on material 'Cement_Bag'.");
        process.exit(1);
    }
    const texture = baseColorTexInfo.getTexture();
    const imageData = texture.getImage();
    if (!imageData) {
        console.error("Base Color texture image data is missing.");
        process.exit(1);
    }
    // Write the extracted texture to a file (JPEG as stored in the GLB)
    const baseColorPath = "cement_bag_basecolor.jpg";
    await writeFile(baseColorPath, Buffer.from(imageData));
    console.log(`Base Color texture extracted to ${baseColorPath}`);

    // -----------------------------------------------------------------------
    // 2️⃣ Load the texture with Jimp for annotation
    // -----------------------------------------------------------------------
    const textureImg = await Jimp.read(baseColorPath);
    const { width, height } = textureImg.bitmap;
    console.log(`Texture dimensions: ${width}×${height}`);

    // -----------------------------------------------------------------------
    // 3️⃣ Analyse UVs per region (front, back, sides, top)
    // -----------------------------------------------------------------------
    const mesh = doc.getRoot().listMeshes()[0];
    if (!mesh) {
        console.error("No mesh found in the GLB.");
        process.exit(1);
    }
    const prim = mesh.listPrimitives()[0];
    const posAttr = prim.getAttribute("POSITION");
    const normAttr = prim.getAttribute("NORMAL");
    const uvAttr = prim.getAttribute("TEXCOORD_0");
    const indices = prim.getIndices();
    if (!posAttr || !normAttr || !uvAttr) {
        console.error("Mesh primitive missing POSITION, NORMAL, or TEXCOORD_0 attributes.");
        process.exit(1);
    }
    const positions = posAttr.getArray(); // Float32Array
    const normals = normAttr.getArray(); // Float32Array
    const uvs = uvAttr.getArray(); // Float32Array
    const idxArray = indices ? indices.getArray() : null;

    // Prepare containers for UV bounds per region
    const regions = {
        front: [], // each entry: {u, v}
        back: [],
        sides: [],
        top: [],
    };

    // Helper to push UVs of a vertex index into a region array
    const pushUV = (regionKey, vertexIdx) => {
        const u = uvs[vertexIdx * 2];
        const v = uvs[vertexIdx * 2 + 1];
        regions[regionKey].push({ u, v });
    };

    // Iterate over triangles
    const triCount = idxArray ? idxArray.length / 3 : positions.length / 9; // 3 verts per tri
    for (let i = 0; i < triCount; i++) {
        const a = idxArray ? idxArray[i * 3] : i * 3;
        const b = idxArray ? idxArray[i * 3 + 1] : i * 3 + 1;
        const c = idxArray ? idxArray[i * 3 + 2] : i * 3 + 2;

        // Use the normal of the first vertex as representative for the face
        const nx = normals[a * 3];
        const ny = normals[a * 3 + 1];
        const nz = normals[a * 3 + 2];
        const regionKey = classifyRegion({ x: nx, y: ny, z: nz });
        if (!regionKey) continue; // skip if classification failed

        pushUV(regionKey, a);
        pushUV(regionKey, b);
        pushUV(regionKey, c);
    }

    // Compute UV bounds for each region
    const uvBounds = {};
    for (const [key, points] of Object.entries(regions)) {
        if (points.length === 0) continue;
        let minU = 1,
            maxU = 0,
            minV = 1,
            maxV = 0;
        for (const { u, v } of points) {
            if (u < minU) minU = u;
            if (u > maxU) maxU = u;
            if (v < minV) minV = v;
            if (v > maxV) maxV = v;
        }
        uvBounds[key] = { minU, maxU, minV, maxV };
    }

    console.log("UV bounds per region (in UV space):", uvBounds);

    // -----------------------------------------------------------------------
    // 4️⃣ Generate preview (outline) and map (filled) images
    // -----------------------------------------------------------------------
    const previewImg = textureImg.clone();
    const mapImg = textureImg.clone();

    // Colours for each region (RGBA)
    const regionStyles = {
        front: { outline: Jimp.rgbaToInt(255, 0, 0, 255), fill: { r: 255, g: 0, b: 0, a: 80 } }, // red
        back: { outline: Jimp.rgbaToInt(0, 255, 0, 255), fill: { r: 0, g: 255, b: 0, a: 80 } }, // green
        sides: { outline: Jimp.rgbaToInt(0, 0, 255, 255), fill: { r: 0, g: 0, b: 255, a: 80 } }, // blue
        top: { outline: Jimp.rgbaToInt(255, 255, 0, 255), fill: { r: 255, g: 255, b: 0, a: 80 } }, // yellow
    };

    // Load a font for labels (fallback to built‑in font)
    const font = await Jimp.loadFont(Jimp.FONT_SANS_32_BLACK);

    for (const [region, bounds] of Object.entries(uvBounds)) {
        const { minU, maxU, minV, maxV } = bounds;
        const { x: minX, y: minY } = uvToPixel(minU, maxV, width, height); // note maxV for top edge
        const { x: maxX, y: maxY } = uvToPixel(maxU, minV, width, height); // note minV for bottom edge

        // Ensure integer pixel bounds and clamp to image dimensions
        const clamped = {
            minX: Math.max(0, Math.min(width - 1, Math.floor(minX))),
            maxX: Math.max(0, Math.min(width - 1, Math.ceil(maxX))),
            minY: Math.max(0, Math.min(height - 1, Math.floor(minY))),
            maxY: Math.max(0, Math.min(height - 1, Math.ceil(maxY))),
        };

        // Draw outline on preview image
        drawRectOutline(previewImg, clamped.minX, clamped.minY, clamped.maxX, clamped.maxY, regionStyles[region].outline);

        // Fill region on map image
        fillRect(mapImg, clamped.minX, clamped.minY, clamped.maxX, clamped.maxY, regionStyles[region].fill);

        // Add label text (region name) near the centre of the rectangle
        const label = region.charAt(0).toUpperCase() + region.slice(1);
        const labelX = Math.floor((clamped.minX + clamped.maxX) / 2) - 30; // rough centre offset
        const labelY = Math.floor((clamped.minY + clamped.maxY) / 2) - 16;
        previewImg.print(font, labelX, labelY, label);
        mapImg.print(font, labelX, labelY, label);
    }

    // Save the generated images
    await previewImg.writeAsync("cement_bag_uv_preview.png");
    await mapImg.writeAsync("cement_bag_uv_map.png");
    console.log("Generated preview → cement_bag_uv_preview.png");
    console.log("Generated annotated map → cement_bag_uv_map.png");
})();

