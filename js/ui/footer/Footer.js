export function createFooter() {

    const footer = document.createElement("footer");
    footer.className = "footer";

    const navigation = document.createElement("nav");
    navigation.className = "navigation";

    const tabs = [
        "Home",
        "Shop",
        "Auto",
        "Research",
        "Stats"
    ];

    const buttons = [];

    tabs.forEach((name, index) => {

        const button = document.createElement("button");

        button.className = "navigation__button";

        if (index === 0) {
            button.classList.add("navigation__button--active");
        }

        button.textContent = name;

        buttons.push(button);

        navigation.append(button);

    });

    footer.append(navigation);

    return {

        element: footer,

        elements: {

            navigation,
            buttons

        }

    };

}