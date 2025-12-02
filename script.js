const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const clear = document.getElementById('clear');
const equals = document.getElementById('equals');

let currentInput = '';

// Function to update display
function updateDisplay() {
  display.value = currentInput;
}

// Add click event for each button
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    if (value) {
      currentInput += value;
      updateDisplay();
    }
  });
});

// Clear button
clear.addEventListener('click', () => {
  currentInput = '';
  updateDisplay();
});

// Equals button
equals.addEventListener('click', () => {
  try {
    currentInput = eval(currentInput);
    updateDisplay();
  } catch (e) {
    display.value = 'Error';
    currentInput = '';
  }
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.'].includes(e.key)) {
    currentInput += e.key;
    updateDisplay();
  } else if (e.key === 'Enter') {
    try {
      currentInput = eval(currentInput);
      updateDisplay();
    } catch {
      display.value = 'Error';
      currentInput = '';
    }
  } else if (e.key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
  } else if (e.key.toLowerCase() === 'c') {
    currentInput = '';
    updateDisplay();
  }
});
