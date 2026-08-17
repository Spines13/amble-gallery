import { Scene, MeshBuilder, Color3, Mesh } from "@babylonjs/core";
import { GridMaterial } from "@babylonjs/materials";

export function createGroundGrid(scene: Scene): Mesh {
  const ground = MeshBuilder.CreateGround("ground", { width: 200, height: 200 }, scene);
  const gridMaterial = new GridMaterial("groundGrid", scene);
  gridMaterial.majorUnitFrequency = 5;
  gridMaterial.minorUnitVisibility = 0.3;
  gridMaterial.mainColor = new Color3(0.85, 0.85, 0.86);
  gridMaterial.lineColor = new Color3(0.6, 0.6, 0.62);
  ground.material = gridMaterial;
  return ground;
}