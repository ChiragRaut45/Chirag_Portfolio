/** Gazette edition date in India Standard Time. */
export function initDate() {

  const date = document.getElementById('gazette-date');
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const updateDate = () => { date.textContent = formatter.format(new Date()); };
  updateDate();
  setInterval(updateDate, 30000);
  document.addEventListener('visibilitychange', updateDate);
}
