export function createMain() {

    const main = document.createElement("main");
    main.className = "main";

    const content = document.createElement("section");
    content.className = "content";

    main.append(content);

    return {

        element: main,

        elements: {

            content

        }

    };

}