import { Scene, SceneOptimizer, SceneOptimizerOptions } from "@babylonjs/core";

export function attachOptimizer(scene: Scene, targetFps: number = 60): void {
  const options = SceneOptimizerOptions.ModerateDegradationAllowed(targetFps);
  const optimizer = new SceneOptimizer(scene, options);
  optimizer.start();
}