const grid = document.querySelector('.container');
const head = document.querySelector('.head');

let col = 0;
let row = 0;
let cellSize = 100;

document.addEventListener('keydown', (e) => {
  if (e.key == 'ArrowDown') {
    if (row + 1 > 4) {
      row = -1;
    }
    row++;
    head.style.transform = `translate(${col * cellSize}px, ${row * cellSize}px)`;
    display();
  } else if (e.key == 'ArrowUp') {
    if (row - 1 < 0) {
      row = 5;
    }
    row--;
    head.style.transform = `translate(${col * cellSize}px, ${row * cellSize}px)`;
    display();
  } else if (e.key == 'ArrowLeft') {
    if (col - 1 < 0) {
      col = 5;
    }
    col--;
    head.style.transform = `translate(${col * cellSize}px, ${row * cellSize}px)`;
    display();
  } else if (e.key == 'ArrowRight') {
    if (col + 1 > 4) {
      col = -1;
    }
    col++;
    head.style.transform = `translate(${col * cellSize}px, ${row * cellSize}px)`;
    display();
  }
});

function display() {
  grid.innerHTML = '';
  grid.appendChild(head);
}
