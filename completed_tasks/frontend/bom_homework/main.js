const userInfo = document.getElementById("userInfo");
const onlineStatus = document.getElementById("onlineStatus");
const countdownEl = document.getElementById("countdown");
const startTimerBtn = document.getElementById("startTimerBtn");
const backBtn = document.getElementById("backBtn");
const forwardBtn = document.getElementById("forwardBtn");
const reloadBtn = document.getElementById("reloadBtn");
const bizCard = document.getElementById("bizCard");

function fillUserInfo() {
  const data = [
    `Язык браузера: ${navigator.language}`,
    `Платформа: ${navigator.platform}`,
    `User Agent: ${navigator.userAgent}`,
    `Ширина экрана: ${screen.width}`,
    `Высота экрана: ${screen.height}`,
    `Размер окна: ${window.innerWidth}x${window.innerHeight}`,
    `Текущий URL: ${location.href}`
  ];

  userInfo.innerHTML = data.map((line) => `<li>${line}</li>`).join("");
}

function updateOnlineStatus() {
  const isOnline = navigator.onLine;
  onlineStatus.className = isOnline ? "online" : "offline";
  onlineStatus.textContent = isOnline
    ? "Интернет-соединение активно ✅"
    : "Интернет-соединение отсутствует ❌";
}

function startReloadTimer() {
  let seconds = 10;
  countdownEl.textContent = String(seconds);

  const timer = setInterval(() => {
    seconds -= 1;
    countdownEl.textContent = String(seconds);

    if (seconds <= 0) {
      clearInterval(timer);
      location.reload();
    }
  }, 1000);
}

function fillBizCard() {
  const startedAt = new Date().toLocaleString("ru-RU");
  bizCard.textContent = `Привет! Это моя BOM-визитка. Страница запущена: ${startedAt}. Браузер: ${navigator.appName}.`;
}

window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);
startTimerBtn.addEventListener("click", startReloadTimer);
backBtn.addEventListener("click", () => history.back());
forwardBtn.addEventListener("click", () => history.forward());
reloadBtn.addEventListener("click", () => location.reload());

fillUserInfo();
updateOnlineStatus();
fillBizCard();
