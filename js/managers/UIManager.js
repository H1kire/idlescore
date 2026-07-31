import { createHeader } from "../ui/header/Header.js";
import { createMain } from "../ui/panels/Panels.js";
import { createFooter } from "../ui/footer/Footer.js";
import { formatNumber } from "../utils/Format.js";




export default class UIManager {

    constructor() {

        this.app = document.getElementById("app");

        this.components = {};

    }

    render() {

        this.app.replaceChildren();

        this.components.header = createHeader();
        this.components.main = createMain();
        this.components.footer = createFooter();

        this.app.append(

            this.components.header.element,
            this.components.main.element,
            this.components.footer.element

        );

    }

    updateScore(score) {

        this.components.header.elements.score.textContent =
            formatNumber(score);

    }

    updateIncome(scorePerSecond) {

        this.components.header.elements.income.textContent =
            `+${formatNumber(scorePerSecond)} / sec`;

    }

}