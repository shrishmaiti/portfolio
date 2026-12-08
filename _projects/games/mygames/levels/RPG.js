import GameControl from '../../../GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '../../../GameEnginev1.1/essentials/Player.js';
import Npc from '../../../GameEnginev1.1/essentials/Npc.js';
import SplineBarrier from '../../../GameEnginev1.1/essentials/SplineBarrier.js';


class GameLevelBuilder {
  static displayName = "Jolly RPG";

  constructor(gameEnv) {
    const path = gameEnv.path;
    const backgroundData = {
      name: "Alien Planet",
      src: path + "/images/projects/gamebuilder/bg/alien_planet.jpg"
    };
    const playerData = {
      id: "kirby",
      src: path + "/images/projects/gamebuilder/sprites/kirby.png",
      SCALE_FACTOR: 6,
      STEP_FACTOR: 1000,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.5, y: 0.8 },
      orientation: { rows: 1, columns: 13 },
      down: { row: 0, start: 0, columns: 3 },
      downRight: { row: 0, start: 0, columns: 3 },
      downLeft: { row: 0, start: 0, columns: 3 },
      right: { row: 0, start: 0, columns: 3 },
      left: { row: 0, start: 0, columns: 3 },
      up: { row: 0, start: 0, columns: 3 },
      upRight: { row: 0, start: 0, columns: 3 },
      upLeft: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const npcData1 = {
      id: "npc-1_acquainted_astronaut",
      greeting: "Kirby! Thank the stars you decided to come back to the planet Jolly for Christmas! I'm sure your mother would love a word with you.",
      src: path + "/images/projects/gamebuilder/sprites/astro.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.15, y: 0.65 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };
    const npcData2 = {
      id: "npc-2_mother_kirby",
      greeting: "Kirby!! It's been so long! Now we can all have a jolly Christmas!",
      src: path + "/images/projects/gamebuilder/sprites/kirby.png",
      SCALE_FACTOR: 6,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.85, y: 0.65 },
      orientation: { rows: 1, columns: 13 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };


    const barrierData1 = {
      id: "barrier-5",
      coordinateSpace: "normalized",
      visible: false,
      splinePoints: [{"x":0.0016,"y":0.7778},{"x":0.093,"y":0.8339},{"x":0.1409,"y":0.7344},{"x":0.1943,"y":0.6554},{"x":0.216,"y":0.6681},{"x":0.2413,"y":0.6477},{"x":0.2829,"y":0.7115},{"x":0.3064,"y":0.7446},{"x":0.3471,"y":0.7038},{"x":0.3571,"y":0.612},{"x":0.3933,"y":0.5788},{"x":0.4331,"y":0.6145},{"x":0.4448,"y":0.7013},{"x":0.4557,"y":0.7395},{"x":0.4765,"y":0.7931},{"x":0.4964,"y":0.7599},{"x":0.5235,"y":0.7727},{"x":0.5687,"y":0.7599},{"x":0.604,"y":0.7268},{"x":0.642,"y":0.6987},{"x":0.6854,"y":0.686},{"x":0.7451,"y":0.6656},{"x":0.7768,"y":0.6681},{"x":0.8301,"y":0.6426},{"x":0.8853,"y":0.6554},{"x":0.9115,"y":0.6783},{"x":0.9378,"y":0.7395},{"x":0.9577,"y":0.839},{"x":0.9902,"y":0.9385}]
    };


    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 },
      { class: Npc, data: npcData2 },
      { class: SplineBarrier, data: barrierData1 }
    ];
  }
}

export const gameLevelClasses = [GameLevelBuilder];

export default GameLevelBuilder;
