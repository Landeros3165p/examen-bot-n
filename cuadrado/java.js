const cuadrado = document.getElementById('cuadrado');
const transformarBoton = document.getElementById('transformarBoton');
const recolorBoton = document.getElementById('recolorBoton');

const colors = ['#2563eb', '#10b981', '#f59e0b'];
let colorIndex = 0;

transformarBoton.addEventListener('click', () => {
  cuadrado.classList.toggle('transformar');
});

recolorBoton.addEventListener('click', () => {
  colorIndex = (colorIndex + 1) % colors.length;
  cuadrado.style.background = colors[colorIndex];
});
