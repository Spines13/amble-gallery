import { Engine, Scene, HemisphericLight, Vector3 } from "@babylonjs/core";
import "@babylonjs/loaders/glTF";
import { SceneLoader } from "@babylonjs/core";
import { createCamera } from "./camera";

export async function createScene(canvas: HTMLCanvasElement): Promise<Scene> {
  const engine = new Engine(canvas, true);
  const scene = new Scene(engine);

  createCamera(scene, canvas);
  new HemisphericLight("light", new Vector3(0, 1, 0), scene);

  await SceneLoader.ImportMeshAsync("", "/models/", "Talkie.glb", scene);

  engine.runRenderLoop(() => scene.render());
  window.addEventListener("resize", () => engine.resize());

  return scene;
}