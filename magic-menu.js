const menu = document.querySelector('.magic-menu');
document.addEventListener('click', event => {
  if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const switcher = document.querySelector('.finder-switch');
if (switcher) {
  const choices = [...switcher.querySelectorAll('button')];
  function selectGroup(active) {
    for (const choice of choices) {
      const selected = choice === active;
      choice.setAttribute('aria-pressed', String(selected));
      document.getElementById(choice.getAttribute('aria-controls')).hidden = !selected;
    }
  }
  for (const choice of choices) {
    choice.addEventListener('click', () => selectGroup(choice));
  }
  selectGroup(choices[0]);
  switcher.hidden = false;
}
