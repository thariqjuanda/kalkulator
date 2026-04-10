const display = document.getElementById('display');
const angleInput = document.getElementById('angle');
const sinBtn = document.getElementById('sin-btn');
const cosBtn = document.getElementById('cos-btn');
const tanBtn = document.getElementById('tan-btn');

let currentInput = '0';
let operator = null;
let previousInput = null;

display.value = currentInput;

document.querySelector('.buttons').addEventListener('click', function(e) {
    if (!e.target.classList.contains('btn')) return;

    const value = e.target.dataset.value;

    if (e.target.classList.contains('num') || value === '.') {
        if (currentInput === '0' || currentInput === 'Error') {
            currentInput = value;
        } else {
            currentInput += value;
        }
        display.value = currentInput;
    } else if (e.target.classList.contains('op')) {
        previousInput = parseFloat(currentInput);
        operator = value;
        currentInput = '0';
    } else if (e.target.classList.contains('eq')) {
        if (operator && previousInput !== null) {
            const current = parseFloat(currentInput);
            let result;
            switch (operator) {
                case '+':
                    result = previousInput + current;
                    break;
                case '-':
                    result = previousInput - current;
                    break;
                case '*':
                    result = previousInput * current;
                    break;
                case '/':
                    if (current === 0) {
                        result = 'Error';
                    } else {
                        result = previousInput / current;
                    }
                    break;
            }
            display.value = result;
            currentInput = result.toString();
            previousInput = null;
            operator = null;
        }
    } else if (value === 'C') {
        currentInput = '0';
        previousInput = null;
        operator = null;
        display.value = currentInput;
    }
});

// Trigonometry functions
function degreesToRadians(deg) {
    return deg * (Math.PI / 180);
}

sinBtn.addEventListener('click', function() {
    const angle = parseFloat(angleInput.value);
    if (isNaN(angle)) {
        alert('Masukkan sudut yang valid!');
        return;
    }
    const result = Math.sin(degreesToRadians(angle));
    display.value = result.toFixed(6);
    currentInput = result.toString();
    angleInput.value = '';
});

cosBtn.addEventListener('click', function() {
    const angle = parseFloat(angleInput.value);
    if (isNaN(angle)) {
        alert('Masukkan sudut yang valid!');
        return;
    }
    const result = Math.cos(degreesToRadians(angle));
    display.value = result.toFixed(6);
    currentInput = result.toString();
    angleInput.value = '';
});

tanBtn.addEventListener('click', function() {
    const angle = parseFloat(angleInput.value);
    if (isNaN(angle)) {
        alert('Masukkan sudut yang valid!');
        return;
    }
    const result = Math.tan(degreesToRadians(angle));
    if (!isFinite(result)) {
        display.value = 'Error';
        currentInput = 'Error';
    } else {
        display.value = result.toFixed(6);
        currentInput = result.toString();
    }
    angleInput.value = '';
});

