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
    radius: Math.random() * 1.25 + 0.25,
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
    context.fillStyle = `rgba(249, 250, 251, ${star.alpha})`;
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

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const contributionGrid = document.querySelector('#contribution-grid');
for (let index = 0; index < 364; index += 1) {
  const cell = document.createElement('i');
  const seed = (index * 17 + index % 11 * 13) % 100;
  const level = seed > 90 ? 4 : seed > 76 ? 3 : seed > 56 ? 2 : seed > 34 ? 1 : 0;
  cell.dataset.level = String(level);
  cell.title = level ? `${level * 2} demo contributions` : 'No demo contributions';
  contributionGrid.appendChild(cell);
}

const filterButtons = document.querySelectorAll('.filters button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach((button) => button.addEventListener('click', () => {
  filterButtons.forEach((item) => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  projectCards.forEach((card) => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
}));

document.querySelector('#year').textContent = new Date().getFullYear();
