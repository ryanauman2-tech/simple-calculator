// Variables and Data Types Example
let expression = ""; // string type to store the full input

function press(value) {
  // Append the pressed button value to expression
  expression += value;
  document.getElementById("display").value = expression;
}

function calculate() {
  try {
    // Convert string expression into a numerical result using eval()
    let result = eval(expression);

    // Data type conversion: result is number
    document.getElementById("display").value = result;

    // Update expression to result (so next calculation continues)
    expression = result.toString();
  } catch (error) {
    document.getElementById("display").value = "Error";
    expression = "";
  }
}

function clearDisplay() {
  expression = "";
  document.getElementById("display").value = "";
}