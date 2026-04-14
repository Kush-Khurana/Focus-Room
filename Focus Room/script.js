let time = 1500;
let interval;

function startTimer() {
  if (!interval) {
    interval = setInterval(updateTimer, 1000);
  }
}

function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  clearInterval(interval);
  interval = null;
  time = 1500;
  updateDisplay();
}

function updateTimer() {
  if (time > 0) {
    time--;
    updateDisplay();
  } else {
    clearInterval(interval);
    alert("Time's up! Take a break.");
  }
}

function updateDisplay() {
  let min = Math.floor(time / 60);
  let sec = time % 60;

  document.getElementById("timer").innerText =
    `${min}:${sec < 10 ? "0" : ""}${sec}`;
}