// عناصر الشاشة
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');

// متغيرات الحالة
let currentOperand = '0';
let previousOperand = '';
let operation = null;

// تحديث الشاشة
function updateDisplay() {
    currentOperandElement.textContent = currentOperand;
    if (operation != null) {
        previousOperandElement.textContent = `${previousOperand} ${operation}`;
    } else {
        previousOperandElement.textContent = previousOperand;
    }
}

// مسح الكل
function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = null;
    updateDisplay();
}

// حذف آخر رقم
function deleteNumber() {
    if (currentOperand === 'Error') {
        clear();
        return;
    }
    currentOperand = currentOperand.toString().slice(0, -1);
    if (currentOperand === '' || currentOperand === '-') {
        currentOperand = '0';
    }
    updateDisplay();
}

// إضافة رقم
function appendNumber(number) {
    if (currentOperand === '0' || currentOperand === 'Error') {
        currentOperand = number.toString();
    } else if (number === '.' && currentOperand.includes('.')) {
        return;
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}

// اختيار العملية
function chooseOperation(op) {
    if (currentOperand === 'Error') {
        clear();
        return;
    }
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '0';
    updateDisplay();
}

// حساب النتيجة
function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            if (current === 0) {
                currentOperand = 'Error';
                previousOperand = '';
                operation = null;
                updateDisplay();
                return;
            }
            computation = prev / current;
            break;
        case '^':
            computation = Math.pow(prev, current);
            break;
        default:
            return;
    }

    currentOperand = Math.round(computation * 100000000) / 100000000;
    operation = null;
    previousOperand = '';
    updateDisplay();
}

// الدوال العلمية
function applyFunction(func) {
    let value = parseFloat(currentOperand);
    if (isNaN(value)) return;

    let result;
    switch (func) {
        case 'sin':
            result = Math.sin(value * Math.PI / 180);
            break;
        case 'cos':
            result = Math.cos(value * Math.PI / 180);
            break;
        case 'tan':
            result = Math.tan(value * Math.PI / 180);
            break;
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
        case 'pow':
            result = Math.pow(value, 2);
            break;
        case 'exp':
            result = Math.exp(value);
            break;
        case 'pi':
            currentOperand = Math.PI.toString();
            updateDisplay();
            return;
        default:
            return;
    }

    currentOperand = Math.round(result * 100000000) / 100000000;
    updateDisplay();
}

// استماع للأزرار
document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.dataset.operator);
    });
});

document.querySelector('[data-equals]').addEventListener('click', () => {
    compute();
});

document.querySelector('[data-clear]').addEventListener('click', () => {
    clear();
});

document.querySelector('[data-delete]').addEventListener('click', () => {
    deleteNumber();
});

document.querySelectorAll('[data-function]').forEach(button => {
    button.addEventListener('click', () => {
        applyFunction(button.dataset.function);
    });
});

// دعم لوحة المفاتيح
document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (['+', '-', '*', '/'].includes(e.key)) chooseOperation(e.key);
    if (e.key === 'Enter' || e.key === '=') compute();
    if (e.key === 'Escape') clear();
    if (e.key === 'Backspace') deleteNumber();
});

// تهيئة الشاشة
updateDisplay();
