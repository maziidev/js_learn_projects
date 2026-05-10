import { autoBtn, colorCodeEl, copyBtn, generateBtn } from './dom.js';

import { intervalId, setIntervalId } from './state.js';

import { applyRandomColor } from './main.js';

export function initializeEvents() {
  generateBtn.addEventListener('click', function () {
    applyRandomColor();
  });

  copyBtn.addEventListener('click', function () {
    const color = colorCodeEl.textContent;

    navigator.clipboard.writeText(color);

    copyBtn.textContent = 'Copied!';

    setTimeout(function () {
      copyBtn.textContent = 'Copy Color';
    }, 2000);
  });

  autoBtn.addEventListener('click', function () {
    if (intervalId === null) {
      const id = setInterval(function () {
        applyRandomColor();
      }, 2000);

      setIntervalId(id);

      autoBtn.textContent = 'Stop Auto';
    } else {
      clearInterval(intervalId);

      setIntervalId(null);

      autoBtn.textContent = 'Auto Generate';
    }
  });
}
