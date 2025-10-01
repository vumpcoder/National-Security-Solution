// Smooth scrolling for navigation links
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Example: alert when WhatsApp button is clicked
const whatsappBtn = document.querySelector('.whatsapp-btn');
whatsappBtn.addEventListener('click', () => {
  console.log('Redirecting to WhatsApp chat...');
});