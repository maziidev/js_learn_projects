import { colorCodeEl, historyList } from './dom.js';

import { colorHistory } from './state.js';

export function updateTextColor(hexColor) {
  const r = parseInt(hexColor.slice(1, 3), 16);

  const g = parseInt(hexColor.slice(3, 5), 16);

  const b = parseInt(hexColor.slice(5, 7), 16);

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  if (brightness > 128) {
    document.body.style.color = 'black';
  } else {
    document.body.style.color = 'white';
  }
}

export function updateListTextColor(element, hexColor) {
  const r = parseInt(hexColor.slice(1, 3), 16);

  const g = parseInt(hexColor.slice(3, 5), 16);

  const b = parseInt(hexColor.slice(5, 7), 16);

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  if (brightness > 128) {
    element.style.color = 'black';
  } else {
    element.style.color = 'white';
  }
}

export function renderColorHistory() {
  historyList.innerHTML = '';

  colorHistory.forEach(function (color) {
    const li = document.createElement('li');

    li.textContent = color;

    li.style.background = color;

    updateListTextColor(li, color);

    li.addEventListener('click', function () {
      document.body.style.background = color;

      colorCodeEl.textContent = color;

      updateTextColor(color);
    });

    historyList.appendChild(li);
  });
}
