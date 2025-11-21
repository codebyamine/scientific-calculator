const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');

let currentOperand = '0';
let previousOperand = '';
let operation = null;

function updateDisplay() {
    currentOperandElement.textContent = currentOperand;
    previousOperandElement.textContent = operation ? `${previousOperand} ${operation}` : previousOperand;
}

function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = null;
    updateDisplay();
}

function deleteNumber() {
    if (currentOperand === 'Error') {
        clear();
        return;
    }
    currentOperand = currentOperand.slice(0, -1) || '0';
    updateDisplay();
}

function appendNumber(number) {
    if (currentOperand === '0' || currentOperand === 'Error') {
        currentOperand = number;
    } else if (number === '.' && currentOperand.includes('.')) {
        return;
    } else {
        currentOperand += number;
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentOperand === 'Error') { clear(); return; }
    if (!currentOperand) return;
    if (previousOperand) compute();
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '0';
    updateDisplay();
}

function compute() {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;
    let result;
    switch (operation) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            if (current === 0) {
                currentOperand = 'Error';
                previousOperand = '';
                operation = null;
                updateDisplay();
                return;
            }
            result = prev / current; 
            break;
        case '^': result = Math.pow(prev, current); break;
        default: return;
    }
    if (result !== null) {
        // Limit precision to avoid floating point issues
        currentOperand = parseFloat(result.toFixed(8));
    }
    operation = null;
    previousOperand = '';
    updateDisplay();
}

function applyFunction(func) {
    let value = parseFloat(currentOperand);
    if (isNaN(value)) return;
    let result;
    switch (func) {
        case 'sin': result = Math.sin(value * Math.PI / 180); break; // Assuming input is in degrees
        case 'cos': result = Math.cos(value * Math.PI / 180); break; // Assuming input is in degrees
        case 'tan': result = Math.tan(value * Math.PI / 180); break; // Assuming input is in degrees
        case 'log': 
            if (value <= 0) {
                currentOperand = 'Error'; 
                updateDisplay(); 
                return;
            } 
            result = Math.log10(value); 
            break;
        case 'sqrt': 
            if (value < 0) {
                currentOperand = 'Error'; 
                updateDisplay(); 
                return;
            } 
            result = Math.sqrt(value); 
            break;
        case 'pow': result = Math.pow(value, 2); break;
        case 'exp': result = Math.exp(value); break;
        case 'pi': 
            currentOperand = Math.PI.toString(); 
            updateDisplay(); 
            return;
        default: return;
    }
    currentOperand = parseFloat(result.toFixed(8));
    updateDisplay();
}

document.querySelectorAll('[data-number]').forEach(b=>b.addEventListener('click',()=>appendNumber(b.dataset.number)));
document.querySelectorAll('[data-operator]').forEach(b=>b.addEventListener('click',()=>chooseOperation(b.dataset.operator)));
document.querySelector('[data-equals]').addEventListener('click',compute);
document.querySelector('[data-clear]').addEventListener('click',clear);
document.querySelector('[data-delete]').addEventListener('click',deleteNumber);
document.querySelectorAll('[data-function]').forEach(b=>b.addEventListener('click',()=>applyFunction(b.dataset.function)));

document.addEventListener('keydown',(e)=>{
    if(e.key>='0' && e.key<='9') appendNumber(e.key);
    if(e.key=='.') appendNumber('.');
    if(['+','-','*','/'].includes(e.key)) chooseOperation(e.key);
    if(e.key=='Enter'||e.key=='=') compute();
    if(e.key=='Escape') clear();
    if(e.key=='Backspace') deleteNumber();
});

updateDisplay();
