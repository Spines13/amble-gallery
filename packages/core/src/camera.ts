import { ArcRotateCamera, Scene, Vector3 } from "@babylonjs/core";

export function createCamera(scene: Scene, canvas: HTMLCanvasElement): ArcRotateCamera {
  const camera = new ArcRotateCamera("camera", Math.PI / 2, Math.PI / 2.5, 5, Vector3.Zero(), scene);
  camera.attachControl(canvas, true);
  return camera;
}