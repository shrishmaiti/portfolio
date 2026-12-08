import GameControl from '../../../GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '../../../GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '../../../GameEnginev1.1/essentials/ClickerGame.js';

class GameLevelClicker {
  static displayName = "Jolly Cookie Clicker";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", src: path + "/hacks/cookie-clicker/assets/background.jpg" }
      },
      {
        class: ClickerGame,
        data: {
          target: { name: "Cookie", src: path + "/hacks/cookie-clicker/assets/baseCookie.png" },
          targetCount: 1,
          targetSpeed: 0,
          goalScore: 1000,
          winMessage: "Christmas is saved!",
          powerUps: [
            {
              name: "More Elves",
              src: path + "/hacks/cookie-clicker/assets/grandma.png",
              cost: 50,
              effect: "auto-click",
              amount: 1
            },
            {
              name: "Magic Cookie Cutter",
              src: path + "/hacks/cookie-clicker/assets/baseCookie.png",
              cost: 50,
              effect: "per-click",
              amount: 1
            }
          ]
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelClicker];

export default GameLevelClicker;
