import { Mesh } from "@babylonjs/core";

// Outil de test Phase 0 (1d/1e) — pas du code de production
export function duplicateWithOwnMaterials(meshes: Mesh[], total: number, spacing: number): void {
  const gridSize = Math.ceil(Math.sqrt(total));

  for (let i = 1; i < total; i++) {
    const x = i % gridSize;
    const y = Math.floor(i / gridSize);

    meshes.forEach((mesh) => {
      const clone = mesh.clone(`${mesh.name}-clone-${i}`, mesh.parent);
      if (clone && mesh.material) {
        clone.material = mesh.material.clone(`${mesh.material.name}-clone-${i}`);
        clone.position.x += x * spacing;
        clone.position.y += y * spacing;
      }
    });
  }
}