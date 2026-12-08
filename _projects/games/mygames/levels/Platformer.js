import GameControl from '../../../GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import Barrier from '../../../GameEnginev1.1/essentials/Barrier.js';
import PlayerPlatformer from '../../../GameEnginev1.1/essentials/PlayerPlatformer.js';
import PlatformChallenge from '../../../GameEnginev1.1/essentials/PlatformChallenge.js';

class GameLevelPlatform {
  static displayName = "Jolly Platformer";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Winter", src: path + "/images/platformer/backgrounds/winter.png" }
      },
      {
        class: Barrier,
        data: {
          id: "platform-1",
          x: 0.16,
          y: 0.81,
          width: 0.14,
          height: 0.06,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-2",
          x: 0.33,
          y: 0.68,
          width: 0.03,
          height: 0.18,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-3",
          x: 0.11,
          y: 0.48,
          width: 0.02,
          height: 0.05,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-4",
          x: 0.03,
          y: 0.34,
          width: 0.06,
          height: 0.03,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-5",
          x: 0.14,
          y: 0.29,
          width: 0.15,
          height: 0.03,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-6",
          x: 0.3,
          y: 0.44,
          width: 0.05,
          height: 0.01,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-7",
          x: 0.29,
          y: 0.33,
          width: 0.01,
          height: 0.12,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-8",
          x: 0.43,
          y: 0.01,
          width: 0.01,
          height: 0.43,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-9",
          x: 0.19,
          y: 0.66,
          width: 0.07,
          height: 0.01,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-10",
          x: 0.15,
          y: 0.59,
          width: 0.02,
          height: 0.04,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-11",
          x: 0.43,
          y: 0.64,
          width: 0.01,
          height: 0.32,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-12",
          x: 0.35,
          y: 0.46,
          width: 0.01,
          height: 0.22,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-13",
          x: 0.55,
          y: 0.73,
          width: 0.1,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-14",
          x: 0.69,
          y: 0.66,
          width: 0.01,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-15",
          x: 0.75,
          y: 0.62,
          width: 0.01,
          height: 0.01,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-16",
          x: 0.8,
          y: 0.55,
          width: 0.01,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-17",
          x: 0.84,
          y: 0.48,
          width: 0.01,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-18",
          x: 0.72,
          y: 0.42,
          width: 0.06,
          height: 0.01,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-19",
          x: 0.56,
          y: 0.39,
          width: 0.12,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-20",
          x: 0.48,
          y: 0.34,
          width: 0.04,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-21",
          x: 0.57,
          y: 0.27,
          width: 0.07,
          height: 0.02,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-22",
          x: 0.91,
          y: 0.28,
          width: 0.01,
          height: 0.67,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-23",
          x: 0.64,
          y: 0.19,
          width: 0.25,
          height: 0.01,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-24",
          x: 0,
          y: 0.92,
          width: 1,
          height: 0.08,
          color: "rgba(120, 72, 32, 0.9)",
          visible: true
        }
      },
      {
        class: PlayerPlatformer,
        data: {
          id: "player",
          name: "Player",
          src: path + "/images/platformer/sprites/monkey.png",
          SCALE_FACTOR: 8,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 20,
          INIT_POSITION: { x: 0.1, y: 0.5 },
          pixels: { width: 640, height: 400 },
          orientation: { rows: 10, columns: 16 },
          down: { row: 0, start: 7, columns: 1 },
          left: { row: 1, start: 0, columns: 15 },
          right: { row: 0, start: 0, columns: 15 },
          hitbox: { widthPercentage: 0.2, heightPercentage: 0.2 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 0.4,
          jumpVelocity: 10
        }
      },
      {
        class: PlatformChallenge,
        data: {
          coins: [
            {
              src: path + "/images/platformer/obstacles/coin.png",
              x: 0.65,
              y: 0.8,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: path + "/images/platformer/obstacles/dimonds.png",
              x: 0.95,
              y: 0.8,
              pixels: { width: 225, height: 225 },
              size: 0.06
            }
          ],
          enemies: [
            {
              src: path + "/images/platformer/sprites/penguin.png",
              x: 0.6,
              y: 0.9,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/platformer/sprites/snowman.png",
              x: 0.4,
              y: 0.85,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/platformer/sprites/snowman.png",
              x: 0.8,
              y: 0.85,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            }
          ]
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelPlatform];

export default GameLevelPlatform;
