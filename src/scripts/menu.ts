const menu = document.getElementById('mobile-menu');
const opener = document.querySelector<HTMLButtonElement>('[data-menu-open]');

function setOpen(open: boolean) {
  if (!menu) return;
  menu.hidden = !open;
  menu.style.display = open ? 'flex' : '';
  opener?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

opener?.addEventListener('click', () => setOpen(true));
document.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setOpen(false);
});
