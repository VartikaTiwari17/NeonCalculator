let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');
let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.getAttribute('data-value');

        if (button.id === 'clear') {
            currentInput = '';
        } else if (button.id === 'equals') {
            try {
                currentInput = eval(currentInput);
            } catch {
                currentInput = 'Error';
            }
        } else {
            currentInput += value;
        }

        display.innerText = currentInput || '0';
    });
});
