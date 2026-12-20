const canvas = document.querySelector('#stars');
const context = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.floor(window.innerWidth / 8) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.2 + 0.25,
    speed: Math.random() * 0.12 + 0.025,
    alpha: Math.random() * 0.65 + 0.15
  }));
}

function drawStars() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    star.y += star.speed;
    if (star.y > window.innerHeight + 3) star.y = -3;
    context.beginPath();
    context.fillStyle = `rgba(247, 243, 250, ${star.alpha})`;
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas();
drawStars();
window.addEventListener('resize', resizeCanvas);

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#nav-links');
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const categoryDetails = {
  fullstack: ['Full Stack Projects', 'Web applications built with modern frameworks and technologies.'],
  cloud: ['Cloud Projects', 'New cloud projects are currently in development.'],
  mobile: ['Mobile App Projects', 'New mobile app projects are currently in development.']
};
const buttons = document.querySelectorAll('.project-tabs button');
const cards = document.querySelectorAll('.showcase-card');
const title = document.querySelector('#category-title');
const description = document.querySelector('#category-description');

buttons.forEach((button) => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  buttons.forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  title.textContent = categoryDetails[category][0];
  description.textContent = categoryDetails[category][1];
  cards.forEach((card) => card.classList.toggle('is-hidden', card.dataset.category !== category));
  const visibleCards = [...cards].filter((card) => !card.classList.contains('is-hidden'));
  document.querySelector('.project-showcase').classList.toggle('single-project', visibleCards.length === 1);
}));

document.querySelector('#year').textContent = new Date().getFullYear();
