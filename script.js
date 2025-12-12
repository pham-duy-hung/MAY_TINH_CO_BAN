let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

const resultDisplay = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');

// Cập nhật hiển thị
function updateDisplay() {
    resultDisplay.textContent = formatNumber(currentInput);
    if (previousInput && operator) {
        expressionDisplay.textContent = `${formatNumber(previousInput)} ${getOperatorSymbol(operator)}`;
    } else {
        expressionDisplay.textContent = '';
    }
}

// Định dạng số để hiển thị
function formatNumber(num) {
    if (num === '') return '0';
    const number = parseFloat(num);
    if (isNaN(number)) return '0';
    
    // Xử lý số quá lớn
    if (Math.abs(number) > 999999999) {
        return number.toExponential(3);
    }
    
    // Xử lý số thập phân
    if (num.includes('.')) {
        const parts = num.split('.');
        if (parts[1].length > 8) {
            return number.toFixed(8).replace(/\.?0+$/, '');
        }
        return num;
    }
    
    return num;
}

// Lấy ký hiệu toán tử
function getOperatorSymbol(op) {
    const symbols = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷'
    };
    return symbols[op] || op;
}

// Nhập số
function inputNumber(num) {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    if (currentInput === '0') {
        currentInput = num;
    } else {
        // Giới hạn độ dài số
        if (currentInput.length < 15) {
            currentInput += num;
        }
    }
    updateDisplay();
}

// Nhập dấu thập phân
function inputDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0';
        shouldResetDisplay = false;
    }
    
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

// Nhập toán tử
function inputOperator(op) {
    const inputValue = parseFloat(currentInput);
    
    if (previousInput === '') {
        previousInput = currentInput;
    } else if (operator) {
        // Tính toán phép tính trước đó nếu có
        const result = performCalculation();
        previousInput = result.toString();
        currentInput = result.toString();
    }
    
    shouldResetDisplay = true;
    operator = op;
    updateDisplay();
}

// Thực hiện phép tính
function performCalculation() {
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return currentInput;
    
    let result;
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                return 'Lỗi: Chia cho 0';
            }
            result = prev / current;
            break;
        default:
            return currentInput;
    }
    
    // Làm tròn để tránh lỗi số thập phân
    result = Math.round(result * 100000000) / 100000000;
    
    return result;
}

// Tính toán và hiển thị kết quả
function calculate() {
    if (previousInput === '' || operator === null) {
        return;
    }
    
    const result = performCalculation();
    
    // Kiểm tra lỗi
    if (typeof result === 'string' && result.includes('Lỗi')) {
        currentInput = result;
        previousInput = '';
        operator = null;
    } else {
        currentInput = result.toString();
        previousInput = '';
        operator = null;
    }
    
    shouldResetDisplay = true;
    updateDisplay();
    expressionDisplay.textContent = '';
}

// Xóa tất cả
function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Xóa mục nhập hiện tại
function clearEntry() {
    currentInput = '0';
    updateDisplay();
}

// Xóa ký tự cuối cùng
function deleteLast() {
    if (shouldResetDisplay) {
        return;
    }
    
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

// Xử lý bàn phím
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        inputNumber(key);
    } else if (key === '.') {
        inputDecimal();
    } else if (key === '+' || key === '-') {
        inputOperator(key);
    } else if (key === '*') {
        inputOperator('*');
    } else if (key === '/') {
        event.preventDefault();
        inputOperator('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
});

// Khởi tạo hiển thị
updateDisplay();

