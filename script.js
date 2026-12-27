const timeElement = document.querySelector('#local-time');

function updatePuneTime() {
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());

  timeElement.textContent = time;
}

updatePuneTime();
setInterval(updatePuneTime, 1000);
