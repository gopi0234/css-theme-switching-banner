const banner = document.querySelector('.banner');
const toggle = banner.querySelector('button');

toggle.addEventListener('click', () => {
  const dark = banner.classList.toggle('dark');
  toggle.setAttribute('aria-pressed', String(dark));
});
