import { Scene, HemisphericLight, Vector3, Color3 } from "@babylonjs/core";

export function createEnvironment(scene: Scene): void {
  new HemisphericLight("light", new Vector3(0, 1, 0), scene);

  scene.createDefaultEnvironment({
    createGround: false,
    skyboxColor: new Color3(0.93, 0.93, 0.94),
    skyboxSize: 500,
  });
}