import { Scene } from "@babylonjs/core";
import { createEngine } from "./engine";
import { createCamera } from "./camera";
import { createEnvironment } from "./environment";
import { createGroundGrid } from "./grid";
import { attachOptimizer } from "./optimizer";

export function createScene(canvas: HTMLCanvasElement): Scene {
  const engine = createEngine(canvas);
  const scene = new Scene(engine);

  createCamera(scene, canvas);
  createEnvironment(scene);
  createGroundGrid(scene);
  attachOptimizer(scene);

  engine.runRenderLoop(() => scene.render());

  return scene;
}