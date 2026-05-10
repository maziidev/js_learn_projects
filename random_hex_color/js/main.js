import { generateHexColor } from './colors.js';

import { colorCodeEl } from './dom.js';

import { colorHistory } from './state.js';

import { renderColorHistory, updateTextColor } from './ui.js';

import { initializeEvents } from './events.js';

export function applyRandomColor() {
  const randomColor = generateHexColor();

  colorCodeEl.textContent = randomColor;

  document.body.style.background = randomColor;

  updateTextColor(randomColor);

  colorHistory.unshift(randomColor);

  renderColorHistory();
}

initializeEvents();
