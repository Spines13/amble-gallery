import { Engine, Scene, HemisphericLight, Vector3, ImportMeshAsync, Mesh, SceneOptimizer, SceneOptimizerOptions } from "@babylonjs/core";
import "@babylonjs/loaders/glTF";
import { createCamera } from "./camera";


function duplicateWithOwnMaterials(meshes: Mesh[], total: number, spacing: number): void {
  const gridSize = Math.ceil(Math.sqrt(total)); // ex: 32 pour total=1000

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

export async function createScene(canvas: HTMLCanvasElement): Promise<Scene> {
  const engine = new Engine(canvas, true);
  const scene = new Scene(engine);

  createCamera(scene, canvas);
  new HemisphericLight("light", new Vector3(0, 1, 0), scene);

  

  const result = await ImportMeshAsync("/models/Talkie-draco.glb", scene);
  const realMeshes = result.meshes.filter((m): m is Mesh => m instanceof Mesh && m.getTotalVertices() > 0);

  ///duplicateWithOwnMaterials(realMeshes, 1000, 3); // 200 copies, espacées de 3 unités

  engine.runRenderLoop(() => scene.render());
  window.addEventListener("resize", () => engine.resize());

  // Optimisation: Degradation de la qualité de rendu si le framerate chute en dessous de 60fps
  const optimizerOptions = SceneOptimizerOptions.ModerateDegradationAllowed(60);
  const optimizer = new SceneOptimizer(scene, optimizerOptions);
  optimizer.start();

  return scene;
}