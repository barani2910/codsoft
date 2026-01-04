let display = document.getElementById('display');
let operationDisplay = document.getElementById('operation');
let currentValue = '0';
let previousValue = null;
let operation = null;
let waitingForOperand = false;

function updateDisplay() {
    display.textContent = currentValue;
    if (previousValue !== null && operation !== null) {
        operationDisplay.textContent = `${previousValue} ${operation}`;
    } else {
        operationDisplay.textContent = '';
    }
}

function handleNumber(num) {
    if (waitingForOperand) {
        currentValue = num;
        waitingForOperand = false;
    } else {
        currentValue = currentValue === '0' ? num : currentValue + num;
    }
    updateDisplay();
}

function handleDecimal() {
    if (waitingForOperand) {
        currentValue = '0.';
        waitingForOperand = false;
    } else if (currentValue.indexOf('.') === -1) {
        currentValue = currentValue + '.';
    }
    updateDisplay();
}

function handleOperator(nextOperation) {
    const inputValue = parseFloat(currentValue);

    if (previousValue === null) {
        previousValue = inputValue;
    } else if (operation) {
        const result = performCalculation();
        currentValue = String(result);
        previousValue = result;
    }

    waitingForOperand = true;
    operation = nextOperation;
    updateDisplay();
}

function performCalculation() {
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result = 0;

    if (operation === '+') {
        result = prev + current;
    } else if (operation === '-') {
        result = prev - current;
    } else if (operation === '×') {
        result = prev * current;
    } else if (operation === '÷') {
        if (current === 0) {
            alert('Cannot divide by zero!');
            clearDisplay();
            return 0;
        }
        result = prev / current;
    }

    return Math.round(result * 100000000) / 100000000;
}

function calculate() {
    if (previousValue !== null && operation !== null) {
        const result = performCalculation();
        currentValue = String(result);
        previousValue = null;
        operation = null;
        waitingForOperand = true;
        updateDisplay();
    }
}

function clearDisplay() {
    currentValue = '0';
    previousValue = null;
    operation = null;
    waitingForOperand = false;
    updateDisplay();
}

updateDisplay();
