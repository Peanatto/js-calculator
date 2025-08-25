let screen = document.querySelector(".screen");
const buttonContainer = document.querySelector(".button-container");

let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

let memory = 0;

const insertNum = (number) => {

    if (waitingForSecondOperand) {
        screen.textContent = number;
        waitingForSecondOperand = false;
    }
    else {
        const currText = screen.textContent;
        screen.textContent = currText === "0" ? number : currText + number;
    }

};

const insertDecimal = (dot) => {
    if (waitingForSecondOperand) {
        screen.textContent = '0.';
        waitingForSecondOperand = false;
        return;
    }
    
    if (!screen.textContent.includes(dot)) {
        screen.textContent += dot;
    }
};

const handleOperator = (nextOp) => {
    const value = parseFloat(screen.textContent);

    if (operator && !waitingForSecondOperand) {
        const result = handleEquals(firstOperand, operator, value);
        screen.textContent = result;
        firstOperand = result;
    }
    else {
        firstOperand = value;
    }

    operator = nextOp;
    waitingForSecondOperand = true;

    screen.textContent = `${firstOperand} ${operator}`;
};

const handleSqrt = () => {
    const value = parseFloat(screen.textContent);

    if (value < 0)
    {
        screen.textContent = 'Error';
    }
    else {
        screen.textContent = Math.sqrt(value);
    }

    operator = null;
    waitingForSecondOperand = false;
};

const handleEquals = (first, op, second) => {
    switch (op) {
        case '+':
            return first + second;
        case '-':
            return first - second;
        case '*':
            return first * second;
        case '/':
            return first / second;
        default:
            return second;
    }
};

const handlePercent = (first, op, second) => {
    const percentage = first * (second / 100);

    switch (op) {
        case '+':
            return first + percentage;
        case '-':
            return first - percentage;
        case '*':
        case '/':
            return percentage;
        default:
            return percentage;
    }
}

const handleClear = () => {
    // This serves as "Clear Entry", only clearing out what's on screen
    if (screen.textContent !== '0' && !waitingForSecondOperand) {
        screen.textContent = '0';
    }
    // This serves as "Clear", clearing all operation info
    else {
        firstOperand = null;
        operator = null;
        waitingForSecondOperand = false;
        screen.textContent = '0';
    }
};

const handleMemory = (op) => {
    const value = parseFloat(screen.textContent);

    switch (op) {
        case 'MRC':
            if (value === memory) {
                memory = 0;
            }
            else {
                screen.textContent = memory;
                waitingForSecondOperand = false;
            }
            break;
            
        case 'M-':
            memory -= value;
            break;

        case 'M+':
            memory += value;
            break;

        default:
            return;
    }
}

buttonContainer.addEventListener('click', function(event) {
    // Checks if click came from a button
    if (event.target.classList.contains('button')) {

        // Checks if the click came from a number button
        if (event.target.classList.contains('number')) {

            insertNum(event.target.textContent.trim());
            return;

        }

        // Checks if the click came from an operation button
        if (event.target.classList.contains('basicOp')) {

            handleOperator(event.target.textContent.trim());
            return;

        }

        // Checks if the click came from the equals button
        if (event.target.classList.contains('equals')) {

            if (operator && !waitingForSecondOperand) {
                const secondOperand = parseFloat(screen.textContent);
                const result = handleEquals(firstOperand, operator, secondOperand);

                screen.textContent = result;
                // Resetting for next calculation
                firstOperand = result; // Allows for chaining calculations
                operator = null;
            }

            return;

        }

        // Checks if the click came from the percentage button
        if (event.target.id === 'perButton') {

            if (operator && !waitingForSecondOperand) {
                const secondOperand = parseFloat(screen.textContent);
                const result = handlePercent(firstOperand, operator, secondOperand);

                screen.textContent = result;
                // Resetting for next calculation
                firstOperand = result;
                operator = null;
            }

            return;

        }

        // Checks if the click came from the clear/clear entry button
        if (event.target.id === 'c/ceButton') {

            handleClear();
            return;

        }

        // Checks if the click came from the . button
        if (event.target.id === '.Button') {

            insertDecimal(event.target.textContent.trim());
            return;

        }

        // Checks if the click came from the SQRT button
        if (event.target.id === 'sqrtButton') {

            handleSqrt();
            return;

        }

        // Checks if the click came from one of the memory buttons
        if (event.target.classList.contains('memory')) {

            handleMemory(event.target.textContent.trim());
            return;

        }

    }

})