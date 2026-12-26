const expressionEl = document.querySelector('#expression');
const resultEl = document.querySelector('#result');
const keypadEl = document.querySelector('.keypad');

let expression = '';
let justEvaluated = false;

const OPERATORS = new Set(['+', '-', '*', '/', '%']);
const PRECEDENCE = {
    '+': 1,
    '-': 1,
    '*': 2,
    '/': 2,
    '%': 2
};

function normalizeExpression(expr) {
    return expr
        .replaceAll('x', '*')
        .replaceAll('÷', '/')
        .replaceAll('-', '-')
        .replace(/\s+/g, '');
}

function formatForDisplay(expr) {
    return expr
        .replaceAll('*', ' x ')
        .replaceAll('/', ' ÷ ')
        .replaceAll('+', ' + ')
        .replaceAll('-', ' - ')
        .replaceAll('%', ' % ')
        .replace(/\s+/g, ' ')
        .trim();
}

function tokenize(rawExpr) {
    const expr = normalizeExpression(rawExpr);
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
        const ch = expr[i];

        if (/\d|\./.test(ch)) {
            let numStr = '';
            while (i < expr.length && /\d|\./.test(expr[i])) {
                numStr += expr[i];
                i += 1;
            }
            if ((numStr.match(/\./g) || []).length > 1 || numStr === '.') {
                throw new Error('Số không hợp lệ');
            }
            tokens.push({ type: 'num', value: Number(numStr) });
            continue;
        }

        // Hỗ trợ dấu trừ âm (unary minus)
        if (ch === '-') {
            const prev = tokens[tokens.length - 1];
            const isUnary = !prev || prev.type === 'op' || prev.value === '(';
            if (isUnary) {
                i += 1;
                let numStr = '-';
                while (i < expr.length && /\d|\./.test(expr[i])) {
                    numStr += expr[i];
                    i += 1;
                }
                if (numStr === '-' || numStr === '-.' || (numStr.match(/\./g) || []).length > 1) {
                    throw new Error('Biểu thức sai cú pháp');
                }
                tokens.push({ type: 'num', value: Number(numStr) });
                continue;
            }
        }

        if (OPERATORS.has(ch)) {
            tokens.push({ type: 'op', value: ch });
            i += 1;
            continue;
        }

        if (ch === '(' || ch === ')') {
            tokens.push({ type: 'paren', value: ch });
            i += 1;
            continue;
        }

        throw new Error('Ký tự không hợp lệ');
    }

    return tokens;
}

function toRpn(tokens) {
    const output = [];
    const opStack = [];

    for (const token of tokens) {
        if (token.type === 'num') {
            output.push(token);
        } else if (token.type === 'op') {
            while (
                opStack.length > 0 &&
                opStack[opStack.length - 1].type === 'op' &&
                PRECEDENCE[opStack[opStack.length - 1].value] >= PRECEDENCE[token.value]
            ) {
                output.push(opStack.pop());
            }
            opStack.push(token);
        } else if (token.value === '(') {
            opStack.push(token);
        } else if (token.value === ')') {
            while (opStack.length > 0 && opStack[opStack.length - 1].value !== '(') {
                output.push(opStack.pop());
            }
            if (opStack.length === 0) {
                throw new Error('Thiếu dấu ngoặc mở');
            }
            opStack.pop();
        }
    }

    while (opStack.length > 0) {
        const top = opStack.pop();
        if (top.type === 'paren') {
            throw new Error('Thiếu dấu ngoặc đóng');
        }
        output.push(top);
    }

    return output;
}

function evaluateRpn(rpn) {
    const stack = [];

    for (const token of rpn) {
        if (token.type === 'num') {
            stack.push(token.value);
        } else {
            if (stack.length < 2) {
                throw new Error('Biểu thức thiếu toán hạng');
            }
            const b = stack.pop();
            const a = stack.pop();

            switch (token.value) {
                case '+':
                    stack.push(a + b);
                    break;
                case '-':
                    stack.push(a - b);
                    break;
                case '*':
                    stack.push(a * b);
                    break;
                case '/':
                    if (b === 0) throw new Error('Lỗi chia 0');
                    stack.push(a / b);
                    break;
                case '%':
                    if (b === 0) throw new Error('Lỗi chia 0');
                    stack.push(a % b);
                    break;
                default:
                    throw new Error('Phép tính không hỗ trợ');
            }
        }
    }

    if (stack.length !== 1 || !Number.isFinite(stack[0])) {
        throw new Error('Biểu thức không hợp lệ');
    }

    return Number(stack[0].toFixed(10));
}

function safeEvaluate(rawExpr) {
    const tokens = tokenize(rawExpr);
    if (tokens.length === 0) return 0;
    const rpn = toRpn(tokens);
    return evaluateRpn(rpn);
}

function updateDisplay() {
    expressionEl.textContent = formatForDisplay(expression);
    if (!expression) {
        resultEl.textContent = '0';
    }
}

function appendValue(val) {
    const normalized = normalizeExpression(val);
    if (justEvaluated && !OPERATORS.has(normalized)) {
        expression = '';
    }
    justEvaluated = false;
    expression += normalized;
    updateDisplay();
    resultEl.textContent = formatForDisplay(expression) || '0';
}

function clearAll() {
    expression = '';
    justEvaluated = false;
    expressionEl.textContent = '';
    resultEl.textContent = '0';
}

function backspace() {
    if (justEvaluated) {
        clearAll();
        return;
    }
    expression = expression.slice(0, -1);
    updateDisplay();
    resultEl.textContent = formatForDisplay(expression) || '0';
}

function calculate() {
    if (!expression.trim()) return;
    try {
        const value = safeEvaluate(expression);
        expressionEl.textContent = formatForDisplay(expression);
        resultEl.textContent = String(value);
        expression = String(value);
        justEvaluated = true;
    } catch (error) {
        expressionEl.textContent = formatForDisplay(expression);
        resultEl.textContent = error.message;
        justEvaluated = true;
    }
}

keypadEl.addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;

    const { action, value } = btn.dataset;
    if (action === 'clear') {
        clearAll();
    } else if (action === 'backspace') {
        backspace();
    } else if (action === 'equals') {
        calculate();
    } else if (value) {
        appendValue(value);
    }
});

document.addEventListener('keydown', (event) => {
    const { key } = event;
    if (/^[0-9.()+\-*/%]$/.test(key)) {
        event.preventDefault();
        appendValue(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        event.preventDefault();
        clearAll();
    }
});
