const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value.trim() === "") return;
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
        setTimeout(() => {
            display.value = "";
        }, 1000);
    }
}

// Keyboard Support
document.addEventListener("keydown", function (e) {

    if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
        append(e.key);
    }

    if (e.key === "Enter") {
        e.preventDefault();
        calculate();
    }

    if (e.key === "Backspace") {
        e.preventDefault();
        deleteLast();
    }

    if (e.key === "Escape") {
        clearDisplay();
    }
});