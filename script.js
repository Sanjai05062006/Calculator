// JavaScript - Logic

const display = document.getElementById('display');

// Function to add numbers/operators to the display
function appendToDisplay(input) {
    display.value += input;
}

// Function to clear the entire display
function clearDisplay() {
    display.value = "";
}

// Function to delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Function to calculate the result
function calculate() {
    try {
        // eval() interprets the string as math code
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}