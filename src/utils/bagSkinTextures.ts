import * as THREE from "three";
import { bagSkins } from "../data/bagSkins";

export function findBagDiffuseMap(root: THREE.Object3D): THREE.Texture | null {
  let found: THREE.Texture | null = null;
  root.traverse((obj) => {
    if (found) return;
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = mesh.material;
    const materials = Array.isArray(mat) ? mat : [mat];
    for (const m of materials) {
      const std = m as THREE.MeshStandardMaterial;
      if (std?.map) {
        found = std.map;
        return;
      }
    }
  });
  return found;
}

export function applyBagMap(root: THREE.Object3D, map: THREE.Texture) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mat = mesh.material;
    const materials = Array.isArray(mat) ? mat : [mat];
    for (const m of materials) {
      const std = m as THREE.MeshStandardMaterial;
      if (!std) continue;
      std.map = map;
      std.color.set(0xffffff);
      // Matte kraft paper — kills wet / mirror-like env reflections on the back
      std.roughness = 1;
      std.metalness = 0;
      std.envMapIntensity = 0;
      std.needsUpdate = true;
    }
  });
}

export function copyTextureSettings(target: THREE.Texture, source: THREE.Texture) {
  target.wrapS = source.wrapS;
  target.wrapT = source.wrapT;
  target.magFilter = source.magFilter;
  target.minFilter = source.minFilter;
  target.anisotropy = source.anisotropy;
  target.offset.copy(source.offset);
  target.repeat.copy(source.repeat);
  target.center.copy(source.center);
  target.rotation = source.rotation;
  target.flipY = false;
  target.colorSpace = THREE.SRGBColorSpace;
  target.needsUpdate = true;
}

/**
 * Load branded bag skins.
 * Orientation is baked into the JPEG; front label only (back = plain kraft).
 */
export function loadBagSkinTextures(
  referenceMap: THREE.Texture | null,
): Promise<THREE.Texture[]> {
  const loader = new THREE.TextureLoader();

  return Promise.all(
    bagSkins.map(
      (skin) =>
        new Promise<THREE.Texture>((resolve, reject) => {
          loader.load(
            skin.mapUrl,
            (tex) => {
              tex.colorSpace = THREE.SRGBColorSpace;
              tex.flipY = false;
              if (referenceMap) copyTextureSettings(tex, referenceMap);
              // Identity mapping — orientation baked into JPG (flipHV)
              tex.wrapS = THREE.ClampToEdgeWrapping;
              tex.wrapT = THREE.ClampToEdgeWrapping;
              tex.center.set(0.5, 0.5);
              tex.rotation = 0;
              tex.repeat.set(1, 1);
              tex.offset.set(0, 0);
              tex.flipY = false;
              tex.colorSpace = THREE.SRGBColorSpace;
              tex.needsUpdate = true;
              resolve(tex);
            },
            undefined,
            reject,
          );
        }),
    ),
  );
}
