import * as THREE from 'three';

/**
 * Converts a PBR material (`MeshStandardMaterial`, `MeshPhysicalMaterial`, etc.)
 * into a lightweight `MeshLambertMaterial` for Lite Mode on low-spec GPUs.
 * Omits expensive roughness/metalness/bump/normal/envMap shader work while keeping
 * tissue color, albedo map, opacity, side, and highlight emissive tint crisp.
 */
export function toLiteMaterial(source: THREE.Material): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial({
    name: source.name,
    transparent: source.transparent,
    opacity: source.opacity,
    depthWrite: source.depthWrite,
    depthTest: source.depthTest,
    side: source.side,
    alphaTest: source.alphaTest,
    vertexColors: source.vertexColors,
  });

  if ('color' in source && source.color instanceof THREE.Color) {
    mat.color.copy(source.color);
  }
  if ('map' in source && source.map instanceof THREE.Texture) {
    mat.map = source.map;
  }
  if ('emissive' in source && source.emissive instanceof THREE.Color) {
    mat.emissive.copy(source.emissive);
  }
  if ('emissiveIntensity' in source && typeof source.emissiveIntensity === 'number') {
    mat.emissiveIntensity = source.emissiveIntensity;
  }

  return mat;
}
