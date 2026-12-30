// Phone menu. Everything else is plain HTML.
const menuButton = document.getElementById('menu-button');
const menu = document.getElementById('mobile-menu');
menuButton.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
  menuButton.setAttribute('aria-expanded', String(!menu.hidden));
});
