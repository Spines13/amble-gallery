import { createScene } from "@amble-gallery/core";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const fpsCounter = document.getElementById("fpsCounter") as HTMLDivElement;

createScene(canvas).then((scene) => {
  scene.getEngine().onEndFrameObservable.add(() => {
    fpsCounter.textContent = `${scene.getEngine().getFps().toFixed(0)} FPS`;
  });
});