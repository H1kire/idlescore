const SUFFIXES = [

    "",
    "K",
    "M",
    "B"

];

export function formatNumber(value) {

    if (value < 1000) {

        return Math.floor(value).toString();

    }

    let index = 0;
    let number = value;

    while (number >= 1000 && index < SUFFIXES.length - 1) {

        number /= 1000;
        index++;

    }

    return `${number.toFixed(1)}${SUFFIXES[index]}`;

}