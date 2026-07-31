export default class ScoreManager {

    constructor() {

        this.score = 0;
        this.scorePerSecond = 1;

    }

    update(deltaTime) {

        this.score += this.scorePerSecond * deltaTime;

    }

    getScore() {

        return this.score;

    }

    getScorePerSecond() {

        return this.scorePerSecond;

    }

}