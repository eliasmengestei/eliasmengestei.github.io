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
document.querySelector('#year').textContent = new Date().getFullYear();

const resumeDownload = document.querySelector('[data-resume-download]');
if (resumeDownload && window.location.protocol !== 'file:') {
  resumeDownload.addEventListener('click', async (event) => {
    event.preventDefault();
    if (resumeDownload.dataset.downloading === 'true') return;

    const originalLabel = resumeDownload.textContent;
    resumeDownload.dataset.downloading = 'true';
    resumeDownload.textContent = '↓ Downloading...';

    try {
      const response = await fetch(resumeDownload.href, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Resume download failed: ${response.status}`);

      const file = await response.blob();
      const fileUrl = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = resumeDownload.getAttribute('download') || 'Elias-Mengestei-Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
    } catch (error) {
      console.error(error);
      resumeDownload.textContent = 'Download unavailable — try again';
      window.setTimeout(() => {
        resumeDownload.textContent = originalLabel;
      }, 2500);
      return;
    }

    resumeDownload.textContent = '✓ Downloaded';
    window.setTimeout(() => {
      resumeDownload.textContent = originalLabel;
      delete resumeDownload.dataset.downloading;
    }, 1800);
  });
}
