function setColor(color) {
  document.body.style.backgroundColor = color;
  document.querySelector('.button-container').style.display = 'none';
  document.querySelector('h1').style.display = 'none';
}

function resetScreen() {
  document.body.style.backgroundColor = '#f5f5f5';
  document.querySelector('.button-container').style.display = 'block';
  document.querySelector('h1').style.display = 'block';
}
