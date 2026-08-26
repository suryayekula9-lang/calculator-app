let display = document.getElementById("display");

let firstNumber = "";
let operator = "";
let justCalculated = false;

function addNumber(number) {

    if (display.value === "0" || justCalculated) {
        display.value = number;
        justCalculated = false;
    } else {
        display.value += number;
    }
}

function chooseOperator(selectedOperator) {

    if (operator !== "" && !justCalculated) {
        calculate();
    }

    firstNumber = display.value;
    operator = selectedOperator;
    justCalculated = false;
    display.value = "0";
}

function calculate() {

    if (operator === "") {
        return;
    }

    let secondNumber = display.value;
    let result;

    if (operator === "+") {
        result = Number(firstNumber) + Number(secondNumber);
    }

    if (operator === "-") {
        result = Number(firstNumber) - Number(secondNumber);
    }

    if (operator === "*") {
        result = Number(firstNumber) * Number(secondNumber);
    }

    if (operator === "/") {

        if (Number(secondNumber) === 0) {
            display.value = "Error";
            firstNumber = "";
            operator = "";
            return;
        }

        result = Number(firstNumber) / Number(secondNumber);
    }

    display.value = result;
    justCalculated = true;
    operator = "";
}
function clearDisplay() {
    display.value = "0";
    firstNumber = "";
    operator = "";
    justCalculated = false;
}
function backspace() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = "0";
    }
}
function addDecimal() {
    if (!display.value.includes(".")) {
        display.value += ".";
    }
}
function percentage() {
    display.value = Number(display.value) / 100;
}

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers
    if (key >= "0" && key <= "9") {
        addNumber(key);
    }

    // Decimal
    else if (key === ".") {
        addDecimal();
    }

    // Operators
    else if (key === "+") {
        chooseOperator("+");
    }

    else if (key === "-") {
        chooseOperator("-");
    }

    else if (key === "*") {
        chooseOperator("*");
    }

    else if (key === "/") {
        chooseOperator("/");
    }

    // Equals
    else if (key === "Enter" || key === "=") {
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {
        backspace();
    }

    // Clear
    else if (key === "Escape") {
        clearDisplay();
    }

});

