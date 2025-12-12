let firstNumber = null;      
let currentOperator = null;  
let waitingForNewNumber = false;
let currentInput = '';  

const display = document.getElementById('myInput');
const calculationDisplay = document.getElementById('calculation'); 
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const decimalButton = document.querySelector('.decimal');
const equalsButton = document.querySelector('.equals');
const clearButton = document.querySelector('.clear');

function hasValue() {
    return currentInput !== "" || display.value !== "";
}

function shouldReplaceDisplay() {
    return waitingForNewNumber || currentInput === "0" || currentInput === '';
}

function canAddZero() {
    if (currentInput === '' || waitingForNewNumber) {
        return true;
    }
    if (currentInput.indexOf('.') !== -1 || currentInput !== "0") {
        return true;
    }
    return false;
}

function canAddDecimal() {
    if (waitingForNewNumber) {
        return true;
    }
    return currentInput.indexOf('.') === -1;
}

function updateCalculationDisplay() {
    if (firstNumber !== null && currentOperator !== null) {
        const inputToShow = currentInput || '0';
        calculationDisplay.textContent = `${firstNumber} ${currentOperator} ${inputToShow}`;
        
        if (currentInput && currentInput !== '' && currentInput !== '0.') {
            const liveResult = calculate(firstNumber, currentInput, currentOperator);
            if (liveResult !== 'Error') {
                display.value = liveResult.toString();
            }
        } else {
            display.value = currentInput;
        }
    } else if (firstNumber !== null) {
        calculationDisplay.textContent = firstNumber;
        display.value = currentInput || '';
    } else {
        calculationDisplay.textContent = '';
        display.value = currentInput || '';
    }
}

function addNumberToDisplay(number) {
    if (shouldReplaceDisplay()) {
        currentInput = number;
        waitingForNewNumber = false;
    } else {
        currentInput += number;
    }
    updateCalculationDisplay();
}

function calculate(first, second, operator) {
    const num1 = parseFloat(first);
    const num2 = parseFloat(second);
    
    if (operator === '+') {
        return num1 + num2;
    } else if (operator === '-') {
        return num1 - num2;
    } else if (operator === '*') {
        return num1 * num2;
    } else if (operator === '/') {
        if (num2 === 0) {
            return 'Error';
        }
        return num1 / num2;
    }
    return second; // Fallback
}

function handleOperator(operator) {
    const currentValue = currentInput || display.value;
    
    if (currentValue === '') {
        return;
    }
    
    if (firstNumber !== null && currentOperator !== null && !waitingForNewNumber) {
        const result = calculate(firstNumber, currentValue, currentOperator);
        firstNumber = result.toString();
    } else {
        firstNumber = currentValue;
    }
    
    currentOperator = operator;
    currentInput = ''; // Reset input voor nieuw getal
    waitingForNewNumber = true;
    updateCalculationDisplay();
}

function handleEquals() {
    const currentValue = currentInput || display.value;
    
    if (firstNumber === null || currentOperator === null || currentValue === '') {
        return;
    }
    
    calculationDisplay.textContent = `${firstNumber} ${currentOperator} ${currentValue} =`;
    
    const result = calculate(firstNumber, currentValue, currentOperator);
    
    display.value = result.toString();
    currentInput = result.toString();
    
    firstNumber = null;
    currentOperator = null;
    waitingForNewNumber = true;
}

function clearCalculator() {
    display.value = "";
    calculationDisplay.textContent = ""; 
    currentInput = '';
    firstNumber = null;
    currentOperator = null;
    waitingForNewNumber = false;
}

numberButtons.forEach(button => {
    button.addEventListener('click', function() {
        const number = this.dataset.number;
        
        if (number === '0') {
            if (canAddZero()) {
                addNumberToDisplay(number);
            }
        } else {
            addNumberToDisplay(number);
        }
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', function() {
        const operator = this.dataset.operator;
        handleOperator(operator);
    });
});

decimalButton.addEventListener('click', function() {
    if (canAddDecimal()) {
        if (waitingForNewNumber || currentInput === '') {
            currentInput = "0.";
            waitingForNewNumber = false;
        } else {
            currentInput += '.';
        }
        updateCalculationDisplay();
    }
});

equalsButton.addEventListener('click', handleEquals);

clearButton.addEventListener('click', clearCalculator);

document.addEventListener('keydown', function(event) {
    if (event.key >= '0' && event.key <= '9') {
        const number = event.key;
        if (number === '0') {
            if (canAddZero()) {
                addNumberToDisplay(number);
            }
        } else {
            addNumberToDisplay(number);
        }
    }
    
    if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        handleOperator(event.key);
    }
    
    if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        handleEquals();
    }
    
    if (event.key === '.' || event.key === ',') {
        if (canAddDecimal()) {
            if (waitingForNewNumber || !hasValue()) {
                currentInput = "0.";
                waitingForNewNumber = false;
            } else {
                currentInput += '.';
            }
        }
        updateCalculationDisplay();
    }
    
    if (event.key === 'Escape' || event.key === 'c' || event.key === 'C') {
        clearCalculator();
    }
    
    if (event.key === 'Backspace') {
        event.preventDefault();
        if (currentInput.length > 0) {
            currentInput = currentInput.slice(0, -1);
            updateCalculationDisplay();
        }
    }
});