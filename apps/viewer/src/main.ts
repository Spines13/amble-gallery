import { createScene } from "@amble-gallery/core";
import { loadDemoModel } from "./scene/loadDemoModel";
// import { duplicateWithOwnMaterials } from "./scene/stressTest"; // décommente pour retester le stress-test

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const fpsCounter = document.getElementById("fpsCounter") as HTMLDivElement;

const scene = createScene(canvas);

scene.getEngine().onEndFrameObservable.add(() => {
  fpsCounter.textContent = `${scene.getEngine().getFps().toFixed(0)} FPS`;
});

loadDemoModel(scene);