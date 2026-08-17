import { Scene, ImportMeshAsync, Mesh } from "@babylonjs/core";
import "@babylonjs/loaders/glTF";

export async function loadDemoModel(scene: Scene): Promise<Mesh[]> {
  const result = await ImportMeshAsync("/models/Talkie-draco.glb", scene);
  return result.meshes.filter((m): m is Mesh => m instanceof Mesh && m.getTotalVertices() > 0);
}