const reveals = [...document.querySelectorAll('.reveal')];
const showVisible = () => {
  const viewportBottom = window.innerHeight * 1.08;
  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < viewportBottom) el.classList.add('visible');
  });
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px 60px 0px' });

reveals.forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 3, 2) * 90}ms`;
  observer.observe(el);
});
showVisible();
window.addEventListener('scroll', showVisible, { passive: true });
window.addEventListener('resize', showVisible);

document.getElementById('currentYear').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');
menuButton.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  document.body.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileMenu.setAttribute('aria-hidden', String(!open));
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
}));

const subjectSelect = document.getElementById('subjectSelect');
document.querySelectorAll('[data-programme]').forEach((link) => {
  link.addEventListener('click', () => {
    const programme = link.dataset.programme;
    if (programme === 'Science') subjectSelect.value = 'Multiple subjects';
    else subjectSelect.value = programme;
  });
});

document.getElementById('leadForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const text = [
    'Hi Tower Hill, I would like to enquire about a class.',
    '',
    `Student: ${data.get('name')}`,
    `Syllabus: ${data.get('syllabus')}`,
    `Level: ${data.get('level')}`,
    `Subject: ${data.get('subject')}`,
    data.get('message') ? `Question: ${data.get('message')}` : '',
    '',
    'Please share the most suitable class details.'
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/94769158234?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});

const stage = document.getElementById('orbitalStage');
if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
  stage.addEventListener('mousemove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    stage.querySelector('.core-sphere').style.transform = `translateZ(25px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    stage.querySelector('.glow-orb').style.transform = `translate(${x * 10}px, ${y * 10}px)`;
  });
  stage.addEventListener('mouseleave', () => {
    stage.querySelector('.core-sphere').style.transform = '';
    stage.querySelector('.glow-orb').style.transform = '';
  });
}
