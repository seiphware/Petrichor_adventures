// Mobile navigation and accessible open/close state.
const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  primaryNav?.classList.toggle('open', !isOpen);
});

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    primaryNav.classList.remove('open');
  });
});

// Keep the footer year current.
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// The form is backend-free: prepare an email draft for the visitor to review.
// Replace this placeholder with the business's real bookings address before launch.
const BOOKINGS_EMAIL = 'YOUR_BOOKING_EMAIL@example.com';
const inquiryForm = document.querySelector('#inquiry-form');
inquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;

  const data = new FormData(inquiryForm);
  const subject = `Safari inquiry from ${data.get('name')}`;
  const body = [
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Destination: ${data.get('destination')}`,
    `Travel dates: ${data.get('dates') || 'Flexible / not specified'}`,
    '',
    'About the trip:',
    data.get('message') || 'Not specified',
  ].join('\n');

  if (BOOKINGS_EMAIL === 'YOUR_BOOKING_EMAIL@example.com') {
    const note = document.querySelector('#form-note');
    if (note) note.textContent = 'Thanks! Before launch, add your bookings email in script.js (BOOKINGS_EMAIL) to enable inquiries.';
    return;
  }
  window.location.href = `mailto:${BOOKINGS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
