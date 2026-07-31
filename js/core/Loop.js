export default class Loop {

    constructor(update) {

        this.update = update;

        this.lastTime = null;

        this.frameId = null;

    }

    start() {

        this.frameId = requestAnimationFrame(this.tick.bind(this));

    }

    stop() {

        if (this.frameId !== null) {

            cancelAnimationFrame(this.frameId);

            this.frameId = null;

        }

    }

    tick(currentTime) {

        if (this.lastTime === null) {

            this.lastTime = currentTime;

        }

        const deltaTime = (currentTime - this.lastTime) / 1000;

        this.lastTime = currentTime;

        this.update(deltaTime);

        this.frameId = requestAnimationFrame(this.tick.bind(this));

    }

}