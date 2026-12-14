const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', !isOpen);
  menu.hidden = isOpen;
});
