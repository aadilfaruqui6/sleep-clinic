// Phone menu and FAQ accordion. Everything else is plain HTML.
const menuButton = document.getElementById('menu-button');
const menu = document.getElementById('mobile-menu');
menuButton.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
  menuButton.setAttribute('aria-expanded', String(!menu.hidden));
});

const faqButtons = [...document.querySelectorAll('[data-faq]')];
faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const opening = button.getAttribute('aria-expanded') !== 'true';
    faqButtons.forEach((other) => {
      const open = other === button && opening;
      other.setAttribute('aria-expanded', String(open));
      document.getElementById(other.getAttribute('aria-controls')).hidden = !open;
      other.lastElementChild.textContent = open ? '–' : '+';
    });
  });
});
