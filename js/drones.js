// Dron paketi: three.js, GSAP ve sahneler. main.js bunu sayfayı bekletmeden ister.
import { initDroneStages } from './droneStage.js';
import { startLoop } from './loop.js';

export async function boot() {
  const system = await initDroneStages();
  startLoop(system);
  system.startHeroIntro();
}
