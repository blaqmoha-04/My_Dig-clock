function updateClock() {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();
  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;
  if (s < 10) s = "0" + s;
  document.getElementById("time").innerHTML = h + ":" + m + ":" + s;

  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const date = now.getDate();
  const year = now.getFullYear();
  document.getElementById("date").innerHTML = dayName + ", " + monthName + " " + date + ", " + year;
}

setInterval(updateClock, 1000);
updateClock();

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function() {
  document.getElementById("mybody").classList.toggle("dark");
  if (document.getElementById("mybody").classList.contains("dark")) {
    themeToggle.textContent = "☾";
  } else {
    themeToggle.textContent = "☀";
  }
});
