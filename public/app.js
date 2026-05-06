(function (root, factory) {
    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    } else {
        root.CalculatorApp = factory();
    }
})(typeof self !== "undefined" ? self : this, function () {
    function formatResult(value) {
        if (!Number.isFinite(value)) {
            return "Erro";
        }

        return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(8)));
    }

    function createCalculatorController(display) {
        let currentValue = "0";
        let storedValue = null;
        let selectedOperator = null;
        let shouldResetDisplay = false;

        function updateDisplay(value) {
            display.textContent = value;
        }

        function clear() {
            currentValue = "0";
            storedValue = null;
            selectedOperator = null;
            shouldResetDisplay = false;
            updateDisplay(currentValue);
        }

        function appendDigit(digit) {
            if (shouldResetDisplay || currentValue === "Erro") {
                currentValue = digit;
                shouldResetDisplay = false;
            } else if (currentValue === "-0") {
                currentValue = "-" + digit;
            } else if (currentValue === "0") {
                currentValue = digit;
            } else {
                currentValue += digit;
            }

            updateDisplay(currentValue);
        }

        function appendDecimal() {
            if (shouldResetDisplay || currentValue === "Erro") {
                currentValue = "0";
                shouldResetDisplay = false;
            }

            if (!currentValue.includes(".")) {
                currentValue += ".";
            }

            updateDisplay(currentValue);
        }

        function backspace() {
            if (shouldResetDisplay || currentValue === "Erro") {
                clear();
                return;
            }

            currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
            if (currentValue === "-") {
                currentValue = "0";
            }
            updateDisplay(currentValue);
        }

        function toggleSign() {
            if (currentValue === "Erro") {
                clear();
                return;
            }

            if (shouldResetDisplay) {
                currentValue = "-0";
                shouldResetDisplay = false;
            } else if (currentValue.startsWith("-")) {
                currentValue = currentValue.slice(1) || "0";
            } else {
                currentValue = "-" + currentValue;
            }

            updateDisplay(currentValue);
        }

        function calculate(firstValue, operator, secondValue) {
            if (operator === "+") {
                return firstValue + secondValue;
            }
            if (operator === "-") {
                return firstValue - secondValue;
            }
            if (operator === "*") {
                return firstValue * secondValue;
            }
            if (operator === "/") {
                if (secondValue === 0) {
                    return NaN;
                }
                return firstValue / secondValue;
            }

            return secondValue;
        }

        function chooseOperator(operator) {
            const numericValue = Number(currentValue);

            if (selectedOperator && !shouldResetDisplay) {
                const result = calculate(storedValue, selectedOperator, numericValue);
                currentValue = formatResult(result);
                storedValue = currentValue === "Erro" ? null : Number(currentValue);
                updateDisplay(currentValue);
            } else {
                storedValue = numericValue;
            }

            selectedOperator = operator;
            shouldResetDisplay = true;
        }

        function showResult() {
            if (!selectedOperator || shouldResetDisplay) {
                return;
            }

            const result = calculate(storedValue, selectedOperator, Number(currentValue));
            currentValue = formatResult(result);
            storedValue = null;
            selectedOperator = null;
            shouldResetDisplay = true;
            updateDisplay(currentValue);
        }

        function press(value) {
            if (/^\d$/.test(value)) {
                appendDigit(value);
                return;
            }

            if (value === ".") {
                appendDecimal();
                return;
            }

            if (value === "C") {
                clear();
                return;
            }

            if (value === "backspace") {
                backspace();
                return;
            }

            if (value === "sign") {
                toggleSign();
                return;
            }

            if (["+", "-", "*", "/"].includes(value)) {
                chooseOperator(value);
                return;
            }

            if (value === "=") {
                showResult();
            }
        }

        updateDisplay(currentValue);

        return { press, clear };
    }

    function attachCalculator() {
        const display = document.querySelector("#display");
        const controller = createCalculatorController(display);

        document.querySelectorAll("[data-value]").forEach(function (button) {
            button.addEventListener("click", function () {
                controller.press(button.dataset.value);
            });
        });

        document.addEventListener("keydown", function (event) {
            const keyMap = {
                Enter: "=",
                Escape: "C",
                Backspace: "backspace",
                ",": ".",
                x: "*",
                X: "*",
                F9: "sign",
            };
            const value = keyMap[event.key] || event.key;

            if (/^\d$/.test(value) || [".", "+", "-", "*", "/", "="].includes(value)) {
                event.preventDefault();
                controller.press(value);
            } else if (["C", "backspace", "sign"].includes(value)) {
                event.preventDefault();
                controller.press(value);
            }
        });
    }

    if (typeof document !== "undefined") {
        document.addEventListener("DOMContentLoaded", attachCalculator);
    }

    return {
        createCalculatorController: createCalculatorController,
        formatResult: formatResult,
    };
});
