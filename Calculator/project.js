// Get the display element
const display = document.getElementById('display');

function appendValue(input) {
    if (display.value === "" && ['+', '*', '/'].includes(input)) {
        return;
    }
    display.value += input;
}


function clearDisplay() {
    display.value = "";
}
function calculateResult() {
    const equation = display.value;
    if (equation.trim() === "") {
        return;
    }

    try {

        const result = new Function(`return ${equation}`)();
        if (result === Infinity || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = Number(result.toFixed(4));
        }
    } catch (error) {
        display.value = "Error";
    }
}