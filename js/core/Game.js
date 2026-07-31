import Loop from "./Loop.js";

import UIManager from "../managers/UIManager.js";
import ScoreManager from "../managers/ScoreManager.js";

export default class Game {

    constructor() {

        console.log("[Game] Initialized");

        this.uiManager = new UIManager();
        this.scoreManager = new ScoreManager();

        this.loop = new Loop(this.update.bind(this));

    }

    start() {

        console.log("[Game] Started");

        this.uiManager.render();

        this.loop.start();

    }

    update(deltaTime) {

        this.scoreManager.update(deltaTime);

        this.uiManager.updateScore(
            this.scoreManager.getScore()
        );

        this.uiManager.updateIncome(
            this.scoreManager.getScorePerSecond()
        );

    }

}