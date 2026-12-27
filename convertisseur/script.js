
// Get HTML elements
let category = document.getElementById("category");
let value = document.getElementById("value");
let fromUnit = document.getElementById("from-unit");
let toUnit = document.getElementById("to-unit");
let convertButton = document.getElementById("convert-button");
let swapButton = document.getElementById("swap-button");
let result = document.getElementById("result");

// Available units
let units = {
    length: ["Meter", "Kilometer", "Centimeter"],
    weight: ["Kilogram", "Gram", "Pound"],
    temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

// Display available units
function updateUnits() {

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[category.value].forEach(function(unit) {

        let option1 = document.createElement("option");
        let option2 = document.createElement("option");

        option1.value = unit;
        option1.textContent = unit;

        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);

    });

    toUnit.selectedIndex = 1;
    result.textContent = "0.00";
}

// Convert values
function convert() {

    let number = Number(value.value);
    let from = fromUnit.value;
    let to = toUnit.value;
    let answer;

    if (value.value.trim() === "") {
        result.textContent = "Enter a value!";
        return;
    }

    if (!Number.isFinite(number)) {
        result.textContent = "Invalid value!";
        return;
    }

    if (category.value === "length") {

        let meters = number;

        if (from === "Kilometer") meters = number * 1000;
        if (from === "Centimeter") meters = number / 100;

        answer = meters;

        if (to === "Kilometer") answer = meters / 1000;
        if (to === "Centimeter") answer = meters * 100;

    }

    else if (category.value === "weight") {

        let kilograms = number;

        if (from === "Gram") kilograms = number / 1000;
        if (from === "Pound") kilograms = number * 0.453592;

        answer = kilograms;

        if (to === "Gram") answer = kilograms * 1000;
        if (to === "Pound") answer = kilograms / 0.453592;

    }

    else if (category.value === "temperature") {

        let celsius = number;

        if (from === "Fahrenheit") {
            celsius = (number - 32) * 5 / 9;
        }

        if (from === "Kelvin") {
            celsius = number - 273.15;
        }

        answer = celsius;

        if (to === "Fahrenheit") {
            answer = celsius * 9 / 5 + 32;
        }

        if (to === "Kelvin") {
            answer = celsius + 273.15;
        }

    }

    result.textContent = answer.toFixed(2) + " " + to;
}

// Change category
category.addEventListener("change", updateUnits);

// Convert button
convertButton.addEventListener("click", convert);

// Swap units
swapButton.addEventListener("click", function() {

    let temporary = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporary;

    convert();

});

// Start the converter
updateUnits();
