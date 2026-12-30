(() => {
  const local = new Intl.DateTimeFormat('fr-FR', {
    timeZone:'Europe/Paris', year:'numeric', month:'numeric', day:'numeric'
  });
  const display = new Intl.DateTimeFormat('fr-FR', {
    timeZone:'UTC', weekday:'long', day:'numeric', month:'long', year:'numeric'
  });
  const label = document.querySelector('#session-date');
  function thirdFriday(year, month) {
    const first = new Date(Date.UTC(year, month, 1));
    first.setUTCDate(15 + (5 - first.getUTCDay() + 7) % 7);
    return first;
  }
  function update() {
    const {day, month, year} = Object.fromEntries(local.formatToParts(new Date()).map(p => [p.type, Number(p.value)]));
    let date = thirdFriday(year, month - 1);
    if (day > date.getUTCDate()) date = thirdFriday(year, month);
    const today = Date.UTC(year, month - 1, day) === date.getTime();
    document.querySelector('#when').textContent = today ? 'Ce soir au Picca' : 'Prochaine session';
    label.dateTime = date.toISOString().slice(0,10);
    label.textContent = display.format(date).replace(/^v/, 'V');
  }
  update();
  setInterval(update, 30000);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
})();
