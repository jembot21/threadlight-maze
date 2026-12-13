// DOM input translation only; game state transitions belong to main.js.
export function createInput(canvas, onPress, onClick) {
  const keys = new Set();
  addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Tab', 'Backspace'].includes(event.key)) event.preventDefault();
    const key = event.key.toLowerCase();
    if (!keys.has(key)) onPress(key);
    keys.add(key);
  });
  addEventListener('keyup', event => keys.delete(event.key.toLowerCase()));
  addEventListener('blur', () => keys.clear());
  canvas.addEventListener('pointerdown', event => {
    const rect = canvas.getBoundingClientRect();
    onClick((event.clientX - rect.left) * 1280 / rect.width, (event.clientY - rect.top) * 720 / rect.height);
  });
  return keys;
}
