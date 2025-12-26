document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons button');
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;

    let currentInput = '0';
    let operator = null;
    let previousValue = null;
    let shouldResetDisplay = false;

    // Theme handling
    function applyTheme(theme) {
        if (theme === 'light') {
            root.setAttribute('data-theme', 'light');
            if (themeToggle) themeToggle.textContent = '☾';
            if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to dark theme');
        } else {
            root.removeAttribute('data-theme');
            if (themeToggle) themeToggle.textContent = '☀︎';
            if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to light theme');
        }
    }

    // Initialize theme
    const saved = localStorage.getItem('theme');
    if (saved) {
        applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        applyTheme('light');
    } else {
        applyTheme('dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isLight = root.getAttribute('data-theme') === 'light';
            const next = isLight ? 'dark' : 'light';
            applyTheme(next);
            localStorage.setItem('theme', next);
        });
    }

    // Calculator logic
    function updateDisplay() {
        display.textContent = currentInput;
    }

    function handleNumber(num) {
        if (shouldResetDisplay) {
            currentInput = num;
            shouldResetDisplay = false;
        } else {
            if (currentInput === '0' && num !== '.') {
                currentInput = num;
            } else if (num === '.' && currentInput.includes('.')) {
                return;
            } else {
                currentInput += num;
            }
        }
        updateDisplay();
    }

    function handleOperator(op) {
        if (previousValue === null) {
            previousValue = parseFloat(currentInput);
        } else if (!shouldResetDisplay) {
            const result = performCalculation(previousValue, parseFloat(currentInput), operator);
            currentInput = String(result);
            previousValue = result;
        }
        operator = op;
        shouldResetDisplay = true;
        updateDisplay();
    }

    function performCalculation(prev, current, op) {
        if (op === '+') return prev + current;
        if (op === '-') return prev - current;
        if (op === '*') return prev * current;
        if (op === '/') return current !== 0 ? prev / current : 0;
        return current;
    }

    function handleEquals() {
        if (operator !== null && previousValue !== null) {
            const result = performCalculation(previousValue, parseFloat(currentInput), operator);
            currentInput = String(result);
            operator = null;
            previousValue = null;
            shouldResetDisplay = true;
            updateDisplay();
        }
    }

    function handleClear() {
        currentInput = '0';
        operator = null;
        previousValue = null;
        shouldResetDisplay = false;
        updateDisplay();
    }

    function handleDelete() {
        if (currentInput.length > 1) {
            currentInput = currentInput.slice(0, -1);
        } else {
            currentInput = '0';
        }
        updateDisplay();
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const num = button.dataset.num;
            const action = button.dataset.action;

            if (num !== undefined) {
                handleNumber(num);
            } else if (action === 'clear') {
                handleClear();
            } else if (action === 'delete') {
                handleDelete();
            } else if (action === '=') {
                handleEquals();
            } else if (action && ['+', '-', '*', '/'].includes(action)) {
                handleOperator(action);
            }
        });
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.key >= '0' && e.key <= '9') handleNumber(e.key);
        if (e.key === '.') handleNumber('.');
        if (e.key === '+' || e.key === '-') handleOperator(e.key);
        if (e.key === '*') {
            e.preventDefault();
            handleOperator('*');
        }
        if (e.key === '/') {
            e.preventDefault();
            handleOperator('/');
        }
        if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            handleEquals();
        }
        if (e.key === 'Backspace') {
            e.preventDefault();
            handleDelete();
        }
        if (e.key === 'Escape') {
            e.preventDefault();
            handleClear();
        }
    });

    updateDisplay();
});
