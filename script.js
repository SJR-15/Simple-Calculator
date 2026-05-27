// Get display = document. getElementById("display");

const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

/* Append value to display */

function appendValue(value) {

    // Replace division symbol for Javascript calculation

    if (value === "÷") {
        value = "/";
        }

        display.value += value
}

/* Clear display */

function clearDisplay() {
    display.value = "";
}

/* Calculate result */

function calculateResult() {

    try {

        // Store the original expression

        let expression = display.value;

        // Evaluate the expression

        let result = eval(expression);

        // Add calculation to history

        addToHistory(expression + " = " + result);

        // Show result on display

        display.value = result;

    } catch (error) {

        // Show error message if calculation fails

        display.value = "Error"
    }
}

/* Add calculations to history */

function addToHistory(calculation) {

    // Create list item

    const listItem = document.createElement("li");

    // Add text to list item

    listItem.textContent = calculation;

    // Add item to history list

    historyList.appendChild(listItem);
}

/* Toggle Light/Dark Theme */

function toggleTheme() {

    // Toggle dark class on body

    document.body.classList.toggle("dark");
}