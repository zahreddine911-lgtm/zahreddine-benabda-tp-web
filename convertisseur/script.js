
const category = document.getElementById("category");
const value = document.getElementById("value");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const convertButton = document.getElementById("convert-button");
const swapButton = document.getElementById("swap-button");
const result = document.getElementById("result");

// Available units
const units = {
    length: ["Meter", "Kilometer", "Centimeter"],
    weight: ["Kilogram", "Gram", "Pound"],
    temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

// Update units when category changes
function updateUnits() {
    const selectedCategory = category.value;
    const selectedUnits = units[selectedCategory];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    selectedUnits.forEach(function(unit) {
        fromUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
        toUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
    });

    toUnit.selectedIndex = 1;
    result.textContent = "Your result will appear here";
}

// Convert the value
function convert() {
    const number = parseFloat(value.value);

    if (value.value.trim() === "" || isNaN(number)) {
        result.textContent = "Please enter a valid number!";
        return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;
    let answer;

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
            answer = (celsius * 9 / 5) + 32;
        }

        if (to === "Kelvin") {
            answer = celsius + 273.15;
        }
    }

    result.textContent = answer.toFixed(2) + " " + to;
}

// Swap units
function swapUnits() {
    const oldFrom = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = oldFrom;

    convert();
}

// Button events
category.addEventListener("change", updateUnits);
convertButton.addEventListener("click", convert);
swapButton.addEventListener("click", swapUnits);

// Start the converter
updateUnits();
