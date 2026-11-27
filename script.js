    const display = document.getElementById("display");

function addValue(value) {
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
    if (!display.value.trim()) return;

    if (!/^[0-9+\-*/. ]+$/.test(display.value)) {
      throw new Error("Invalid");
    }

    const result = Function(
      '"use strict"; return (' + display.value + ')'
    )();

    display.value = Number.isFinite(result)
      ? result
      : "Error";

  } catch {
    display.value = "Error";
  }
}