const minInput = document.getElementById('min');
const maxInput = document.getElementById('max');

const genBTN = document.getElementById('generate');
const resultEl = document.getElementById('result');

const errorEl = document.getElementById('error');

function generateRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

genBTN.addEventListener('click', function () {
  const min = Number(minInput.value);
  const max = Number(maxInput.value);

  errorEl.textContent = '';

  if (minInput.value === '' || maxInput.value === '') {
    errorEl.textContent = 'Please fill in all fields';
    return;
  }

  if (min >= max) {
    errorEl.textContent = 'Maximum must be greater than minimum';
    return;
  }

  const randomNumber = generateRandomNumber(min, max);

  resultEl.textContent = `Random Number: ${randomNumber}`;
});
