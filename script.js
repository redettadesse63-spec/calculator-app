const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';

function isOperator(char) {
  return ['+', '-', '*', '/'].includes(char);
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'C') {
      currentInput = '';
      display.textContent = '0'
      return;
    }

    if (value === '=') {
      if (currentInput === '') return;

      if (isOperator(currentInput.slice(-1))) {
        alert('Expression cannot end with an operator.');
        return;
      }

      try {
        const result = eval(currentInput);
        if (result === Infinity || result === -Infinity) {
          alert('Division by zero is not allowed.');
          return;
        }
        display.textContent = result;
        currentInput = result.toString();
      } catch {
        alert('Invalid expression.');
      }
      return;
    }

    if (isOperator(value)) {
      if (currentInput === '') {
        if (value !== '-') return;
      } else {
        if (isOperator(currentInput.slice(-1))) {
          currentInput = currentInput.slice(0, -1);
        }
      }
    }

    currentInput += value;
    display.textContent = currentInput;
  });
});