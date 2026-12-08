import GameControl from '../../../GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '../../../GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '../../../GameEnginev1.1/essentials/LapRace.js';
import SplineBarrier from '../../../GameEnginev1.1/essentials/SplineBarrier.js';

class GameLevelRacing {
  static displayName = "Jolly Race";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Winter Track",
          src: path + "/images/projects/racing-game/Winter_Track.png"
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-1",
          name: "Blue Car",
          src: path + "/images/projects/racing-game/Directions_blue_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.775 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 4, acceleration: 0.05 }
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-2",
          name: "Red Car",
          src: path + "/images/projects/racing-game/Directions_red_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.8250000000000001 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 38, left: 37, down: 40, right: 39 },
          driverPhysics: { maxSpeed: 4, acceleration: 0.05 }
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-6",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.4891, y: 0.763 },
            { x: 0.8084, y: 0.7758 },
            { x: 0.8319, y: 0.7171 },
            { x: 0.803, y: 0.6788 },
            { x: 0.7478, y: 0.6457 },
            { x: 0.7325, y: 0.587 },
            { x: 0.7551, y: 0.5181 },
            { x: 0.8057, y: 0.4569 },
            { x: 0.917, y: 0.4645 },
            { x: 0.9305, y: 0.4263 },
            { x: 0.8455, y: 0.2987 },
            { x: 0.6574, y: 0.314 },
            { x: 0.6022, y: 0.2809 },
            { x: 0.4322, y: 0.2962 },
            { x: 0.3281, y: 0.3191 },
            { x: 0.2314, y: 0.2477 },
            { x: 0.1717, y: 0.3242 },
            { x: 0.0966, y: 0.3497 },
            { x: 0.0866, y: 0.4237 },
            { x: 0.1771, y: 0.4339 },
            { x: 0.263, y: 0.5105 },
            { x: 0.282, y: 0.5967 },
            { x: 0.2685, y: 0.6783 },
            { x: 0.197, y: 0.7115 },
            { x: 0.1644, y: 0.7497 },
            { x: 0.2115, y: 0.7778 },
            { x: 0.3137, y: 0.7906 },
            { x: 0.4801, y: 0.7599 }
          ]
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-7",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.4964, y: 0.8844 },
            { x: 0.8265, y: 0.8666 },
            { x: 0.8817, y: 0.7926 },
            { x: 0.8925, y: 0.6523 },
            { x: 0.8455, y: 0.5885 },
            { x: 0.7949, y: 0.5783 },
            { x: 0.8401, y: 0.5452 },
            { x: 0.8971, y: 0.5579 },
            { x: 0.9531, y: 0.5457 },
            { x: 0.9893, y: 0.4946 },
            { x: 0.9767, y: 0.3594 },
            { x: 0.9758, y: 0.2319 },
            { x: 0.9215, y: 0.1732 },
            { x: 0.9179, y: 0.2727 },
            { x: 0.8591, y: 0.2115 },
            { x: 0.7198, y: 0.2064 },
            { x: 0.4032, y: 0.2191 },
            { x: 0.3462, y: 0.2319 },
            { x: 0.273, y: 0.1503 },
            { x: 0.2079, y: 0.1783 },
            { x: 0.1599, y: 0.2089 },
            { x: 0.1228, y: 0.2548 },
            { x: 0.0722, y: 0.2676 },
            { x: 0.0387, y: 0.3467 },
            { x: 0.0333, y: 0.4793 },
            { x: 0.0794, y: 0.538 },
            { x: 0.1545, y: 0.5355 },
            { x: 0.2115, y: 0.5712 },
            { x: 0.2187, y: 0.6273 },
            { x: 0.1635, y: 0.6401 },
            { x: 0.1246, y: 0.6962 },
            { x: 0.1111, y: 0.7906 },
            { x: 0.1491, y: 0.8467 },
            { x: 0.2124, y: 0.8671 },
            { x: 0.2956, y: 0.862 },
            { x: 0.3815, y: 0.8594 },
            { x: 0.4295, y: 0.8875 },
            { x: 0.4665, y: 0.9028 },
            { x: 0.4891, y: 0.8977 }
          ]
        }
      },
      {
        class: LapRace,
        data: {
          totalLaps: 3,
          finishLine: { x: 0.5, top: 0.764, bottom: 0.864 },
          checkpoint: { x: 0.5, top: 0.21, bottom: 0.28 }
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelRacing];

export default GameLevelRacing;
