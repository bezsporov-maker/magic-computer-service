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
    choice.addEventListener('click', () => {
      selectGroup(choice);
      history.replaceState({...history.state, repairGroup: choice.getAttribute('aria-controls')}, '');
    });
  }
  selectGroup(choices.find(choice => choice.getAttribute('aria-controls') === history.state?.repairGroup) || choices[0]);
  switcher.hidden = false;
}

const requestedService = document.getElementById('requested-service');
if (requestedService) {
  const services = new Map([
    ['apple', 'Ремонт Apple'], ['laptops', 'Ремонт ноутбука'],
    ['phones', 'Ремонт телефона'], ['tv', 'Ремонт телевизора'],
    ['tablets', 'Ремонт планшета'], ['cleaning', 'Чистка техники']
  ]);
  const service = services.get(new URLSearchParams(location.search).get('service'));
  if (service) {
    requestedService.textContent = service;
    requestedService.hidden = false;
    const email = document.querySelector('main a[href^="mailto:"]');
    email.href += '?subject=' + encodeURIComponent(service);
  }
}
