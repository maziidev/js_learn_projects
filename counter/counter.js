let count = 0;

const countEl = document.getElementById('count');
const incBtn = document.getElementById('increase');
const decBtn = document.getElementById('decrease');

const resetbtn = document.getElementById('reset');

function updateCount() {
  countEl.textContent = count;
  if (count > 0) {
    countEl.style.color = 'green';
  } else if (count < 0) {
    countEl.style.color = 'red';
  } else {
    countEl.style.color = 'black';
  }
}

incBtn.addEventListener('click', function () {
  count++;
  updateCount();
});
decBtn.addEventListener('click', function () {
  count--;
  updateCount();
});
resetbtn.addEventListener('click', function () {
  count = 0;
  updateCount();
});
