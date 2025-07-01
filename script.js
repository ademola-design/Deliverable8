// This file contains the JavaScript functionality for the calculator.

const display = document.getElementById("display");
let currentInput = "";
let operator = "";
let firstOperand = null;

function appendNumber(number) {
  currentInput += number;
  updateDisplay();
}

function chooseOperator(op) {
  if (currentInput === "") return;
  if (firstOperand === null) {
    firstOperand = parseFloat(currentInput);
  } else if (operator) {
    firstOperand = operate(operator, firstOperand, parseFloat(currentInput));
  }
  operator = op;
  currentInput = "";
}

function operate(op, a, b) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return a / b;
    default:
      return b;
  }
}

function calculate() {
  if (currentInput === "" || firstOperand === null) return;
  currentInput = operate(
    operator,
    firstOperand,
    parseFloat(currentInput)
  ).toString();
  operator = "";
  firstOperand = null;
  updateDisplay();
}

function clear() {
  currentInput = "";
  operator = "";
  firstOperand = null;
  updateDisplay();
}

function updateDisplay() {
  display.value = currentInput || "0";
}

function appendToDisplay(value) {
  const display = document.getElementById("display");
  display.value += value;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}

function calculateResult() {
  const display = document.getElementById("display");
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

document.querySelectorAll(".number").forEach((button) => {
  button.addEventListener("click", () => appendNumber(button.innerText));
});

document.querySelectorAll(".operator").forEach((button) => {
  button.addEventListener("click", () => chooseOperator(button.innerText));
});

document.getElementById("equals").addEventListener("click", calculate);
document.getElementById("clear").addEventListener("click", clear);
