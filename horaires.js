(() => {
  const link = document.querySelector('.opening');
  const label = link.querySelector('[role=status]');
  const paris = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', hourCycle: 'h23'
  });

  function refresh() {
    const parts = Object.fromEntries(paris.formatToParts(new Date()).map(p => [p.type, p.value]));
    const day = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(parts.weekday);
    const hour = Number(parts.hour);
    // À minuit, le service de la veille continue jusqu’à 1 h.
    const evening = day >= 2 && hour >= 18;
    const late = hour === 0 && (day === 0 || day >= 3);
    const message = evening ? 'Ouvert ce soir jusqu’à 1 h'
      : late ? 'Ouvert jusqu’à 1 h'
      : day === 0 ? 'Fermé · Réouverture mardi à 18 h'
      : day === 1 ? 'Fermé · Ouverture demain à 18 h'
      : 'Ouverture ce soir à 18 h';
    link.classList.toggle('open', evening || late);
    if (label.textContent !== message) label.textContent = message;
  }

  refresh();
  window.setInterval(refresh, 1000);
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
})();
