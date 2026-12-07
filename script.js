const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector('.booking-form');
form?.addEventListener('submit', event => {
  event.preventEvent?.();
  event.preventDefault();
  const status = form.querySelector('.form-status');
  if (status) status.textContent = 'Thank you. Your safari inquiry is ready for the Petrichor team.';
  form.reset();
});

const galleryImages = document.querySelectorAll('[data-lightbox]');
galleryImages.forEach(image => image.addEventListener('click', () => {
  const existing = document.querySelector('.lightbox');
  if (existing) existing.remove();
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = `<button aria-label="Close image">×</button><img src="${image.src}" alt="${image.alt}">`;
  box.style.cssText='position:fixed;inset:0;z-index:1000;background:#10271ef5;display:grid;place-items:center;padding:30px';
  box.querySelector('button').style.cssText='position:absolute;right:25px;top:20px;border:0;background:none;color:white;font-size:32px';
  box.querySelector('img').style.cssText='width:auto;height:auto;max-width:90vw;max-height:85vh';
  document.body.append(box);
  box.addEventListener('click', () => box.remove());
}));
