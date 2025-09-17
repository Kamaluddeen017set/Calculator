document.addEventListener('DOMContentLoaded', () => {
    const screen = document.querySelector('.screen');
    const buttons = document.querySelectorAll('button');

    let firstValue = '';
    let operator = '';
    let secondValue = '';
    let resultShown = false;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.value;

            button.classList.add('active');
            setTimeout(() => button.classList.remove('active'), 300);

    
            if (value === 'AC') {
                firstValue = '';
                operator = '';
                secondValue = '';
                screen.value = '';
                resultShown = false;
                return;
            }

      
            if (value === 'DEL') {
                if (resultShown) {
                    firstValue = '';
                    resultShown = false;
                    screen.value = '';
                } else if (secondValue) {
                    secondValue = secondValue.slice(0, -1);
                    screen.value = secondValue;
                } else if (operator) {
                    operator = '';
                    screen.value = firstValue;
                } else {
                    firstValue = firstValue.slice(0, -1);
                    screen.value = firstValue;
                }
                return;
            }

          
            if (value === '%') {
                if (!operator && firstValue) {
                    firstValue = (parseFloat(firstValue) / 100).toString();
                    screen.value = firstValue;
                } else if (operator && secondValue) {
                    secondValue = (parseFloat(secondValue) / 100).toString();
                    screen.value = secondValue;
                }
                return;
            }

           
            if (value === '=') {
                if (firstValue && operator && secondValue) {
                    try {
                        const expression = `${firstValue}${operator}${secondValue}`.replace(/x/g, '*');
                        const result = eval(expression);
                        screen.value = result;
                        firstValue = result.toString();
                        operator = '';
                        secondValue = '';
                        resultShown = true;
                    } catch {
                        screen.value = 'Error';
                        firstValue = '';
                        operator = '';
                        secondValue = '';
                        resultShown = false;
                    }
                }
                return;
            }

           
            if (['+', '-', 'x', '/'].includes(value)) {
                if (firstValue && !operator) {
                    operator = value;
                }
                resultShown = false;
                return;
            }

           
            if (!operator) {
                if (resultShown) {
                    firstValue = value;
                    resultShown = false;
                } else {
                    firstValue += value;
                }
                screen.value = firstValue;
            } else {
                secondValue += value;
                screen.value = secondValue;
            }
        });
    });
});
