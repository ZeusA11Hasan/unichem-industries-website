import * as THREE from "three";

/**
 * Project a point inside an element's bounding box into Three.js world space
 * on a plane parallel to the screen at `planeZ` (default 0).
 */
export function elementPointToWorld(
  el: HTMLElement,
  camera: THREE.Camera,
  {
    offsetX = 0.5,
    offsetY = 0.5,
    planeZ = 0,
  }: { offsetX?: number; offsetY?: number; planeZ?: number } = {},
): THREE.Vector3 {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width * offsetX;
  const cy = rect.top + rect.height * offsetY;

  const ndc = new THREE.Vector2(
    (cx / window.innerWidth) * 2 - 1,
    -(cy / window.innerHeight) * 2 + 1,
  );

  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(ndc, camera);

  // Plane z = planeZ, facing +Z
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -planeZ);
  const out = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(plane, out)) {
    // Fallback if ray is parallel: unproject at near/far mid
    out.set(ndc.x, ndc.y, 0.5).unproject(camera);
  }
  return out;
}

/** Linear interpolate two vectors into `out`. */
export function lerpVec3(
  a: THREE.Vector3,
  b: THREE.Vector3,
  t: number,
  out: THREE.Vector3,
): THREE.Vector3 {
  return out.copy(a).lerp(b, t);
}
