/* ======== MENU RESPONSIVO ======== */
const menuToggle = document.getElementById('menu-toggle');
const menu = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('active'); // Mostra/esconde o menu no mobile
});

/* ======== CARROSSEL SIMPLES ======== */
let index = 0;
const images = document.querySelectorAll('.carousel-images img');
const total = images.length;
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

function showImage(n) {
  index = (n + total) % total;
  document.querySelector('.carousel-images').style.transform = `translateX(${-index * 100}%)`;
}

prev.addEventListener('click', () => showImage(index - 1));
next.addEventListener('click', () => showImage(index + 1));

/* Auto play a cada 5s */
setInterval(() => showImage(index + 1), 5000);

/* ======== FORMULÁRIO ======== */
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Mensagem enviada com sucesso!');
  form.reset();
});
