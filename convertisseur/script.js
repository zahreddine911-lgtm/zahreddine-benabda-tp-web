
// Get HTML elements
let value = document.getElementById("value");
let fromUnit = document.getElementById("from-unit");
let toUnit = document.getElementById("to-unit");
let convertButton = document.getElementById("convert-button");
let swapButton = document.getElementById("swap-button");
let result = document.getElementById("result");
let categoryButtons = document.querySelectorAll(".category");

// Current category
let currentCategory = "length";

// Available units
let units = {
    length: ["Meter", "Kilometer", "Centimeter"],
    weight: ["Kilogram", "Gram", "Pound"],
    temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

// Update the unit lists
function updateUnits() {

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[currentCategory].forEach(function(unit) {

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

// Select a category
categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentCategory = button.dataset.category;

        categoryButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        updateUnits();

    });

});

// Convert the value
function convert() {

    let number = Number(value.value);
    let from = fromUnit.value;
    let to = toUnit.value;
    let answer;

    if (value.value.trim() === "" || !Number.isFinite(number)) {
        result.textContent = "Enter a valid number!";
        return;
    }

    if (currentCategory === "length") {

        let meters = number;

        if (from === "Kilometer") meters = number * 1000;
        if (from === "Centimeter") meters = number / 100;

        answer = meters;

        if (to === "Kilometer") answer = meters / 1000;
        if (to === "Centimeter") answer = meters * 100;

    }

    else if (currentCategory === "weight") {

        let kilograms = number;

        if (from === "Gram") kilograms = number / 1000;
        if (from === "Pound") kilograms = number * 0.453592;

        answer = kilograms;

        if (to === "Gram") answer = kilograms * 1000;
        if (to === "Pound") answer = kilograms / 0.453592;

    }

    else if (currentCategory === "temperature") {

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

// Swap units
swapButton.addEventListener("click", function() {

    let temporary = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporary;

    convert();

});

// Convert button
convertButton.addEventListener("click", convert);

// Initialize the converter
updateUnits();
