const display = document.getElementById("display");

function append(value) {
    if (display.value === "0") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function backspace() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") display.value = "0";
}
function calculate() {
    try {
        display.value = Function('"use strict";return (' + display.value + ')')();
    } catch {
        display.value = "Error";
    }
}

function toggleSign() {
    display.value = display.value * -1;
}

function apply(type) {
    let v = parseFloat(display.value);
    if (isNaN(v)) return;

    if (type === "sin") display.value = Math.sin(v);
    else if (type === "cos") display.value = Math.cos(v);
    else if (type === "tan") display.value = Math.tan(v);
    else if (type === "ln") display.value = Math.log(v);
    else if (type === "sqrt") display.value = Math.sqrt(v);
    else if (type === "sq") display.value = v * v;
    else if (type === "exp") display.value = Math.exp(v);
}
