(() => {
  const link = document.querySelector('.opening');
  const label = link.querySelector('[role=status]');
  const paris = new Intl.DateTimeFormat('fr-FR', {
    timeZone:'Europe/Paris', year:'numeric', month:'numeric', day:'numeric', hour:'numeric',hourCycle:'h23'
  });
  const DAY = 86400000;
  // Dates civiles de métropole. UTC sert seulement à l’arithmétique des dates.
  function holiday(timestamp) {
    const date = new Date(timestamp);
    if (['01-01','05-01','05-08','07-14','08-15','11-01','11-11','12-25'].includes(date.toISOString().slice(5,10))) return true;
    // Pâques grégoriennes (Meeus/Jones/Butcher).
    const y = date.getUTCFullYear(), floor = Math.floor;
    const a = y%19, b = floor(y/100), c = y%100;
    const f = floor((b+8)/25), g = floor((b-f+1)/3);
    const h = (19*a+b-floor(b/4)-g+15)%30;
    const l = (32+2*(b%4)+2*floor(c/4)-h-c%4)%7;
    const n = h+l-7*floor((a+11*h+22*l)/451)+114;
    const easter = Date.UTC(y,floor(n/31)-1,n%31+1);
    return [1,39,50].includes((timestamp-easter)/DAY);
  }

  function refresh() {
    const {day,month,year,hour} = Object.fromEntries(paris.formatToParts(new Date()).map(p=>[p.type,Number(p.value)]));
    const today = Date.UTC(year,month-1,day);
    const weekday = new Date(today).getUTCDay();
    const evening = weekday >= 2 && hour >= 18;
    const late = hour === 0 && (weekday === 0 || weekday >= 3);
    const uncertain = holiday(today) || (late && holiday(today-DAY));
    const nextHoliday = weekday < 2 && !late && holiday(today+(2-weekday)*DAY);
    const message = uncertain ? 'Jour férié · Horaires à confirmer'
      : nextHoliday ? 'Mardi férié · Horaires à confirmer'
      : evening ? 'Ouvert ce soir jusqu’à 1 h'
      : late ? 'Ouvert jusqu’à 1 h'
      : weekday === 0 ? 'Fermé · Réouverture mardi à 18 h'
      : weekday === 1 ? 'Fermé · Ouverture demain à 18 h'
      : 'Ouverture ce soir à 18 h';
    link.classList.toggle('open', !uncertain && (evening || late));
    if (label.textContent !== message) {
      label.textContent = message;
      link.href = uncertain || nextHoliday ? 'tel:+33296333709' : '#horaires';
      link.title = uncertain || nextHoliday ? 'Appeler le Picca pour vérifier les horaires' : 'Voir les horaires';
      link.querySelector('.call-hint').hidden = !(uncertain || nextHoliday);
    }
  }
  refresh();
  setInterval(refresh, 10000);
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
})();
