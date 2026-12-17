const banner = document.querySelector('.banner');
const buttons = document.querySelectorAll('nav button');
const preview = document.querySelector('#preview');
const details = document.querySelector('#details');

function expand(open) {
  details.hidden = !open;
  preview.setAttribute('aria-expanded', String(open));
}

for (const button of buttons) {
  button.onclick = () => {
    banner.className = 'banner ' + button.value;
    banner.querySelector('strong').textContent = button.textContent;
    preview.textContent = button.value === 'doordash' ? 'Join DashPass' : 'Try Instacart+';
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    expand(false);
  };
}
preview.onclick = () => expand(details.hidden);
