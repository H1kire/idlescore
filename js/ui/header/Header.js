export function createHeader() {

    const header = document.createElement("header");
    header.className = "header";

    const container = document.createElement("div");
    container.className = "header__container";

    const label = document.createElement("p");
    label.className = "header__label";
    label.textContent = "SCORE";

    const score = document.createElement("h1");
    score.className = "header__score";
    score.textContent = "0";

    const income = document.createElement("p");
    income.className = "header__income";
    income.textContent = "+0 / sec";

    container.append(label, score, income);

    header.append(container);

    return {

        element: header,

        elements: {

            score,
            income

        }

    };

}