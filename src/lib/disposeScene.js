// Frees GPU buffers, materials and textures under a Three.js object.
// renderer.dispose() alone does not release these.
export function disposeScene(root) {
  root.traverse((obj) => {
    obj.geometry?.dispose();
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
    materials.forEach((m) => {
      m?.map?.dispose();
      m?.dispose();
    });
  });
}
