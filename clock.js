// Kullanıcıdan isim al
let userName = prompt("Adınızı giriniz:");
let myName = document.querySelector("#myName");
myName.innerHTML = userName ? userName : "Misafir";

// Saat ve gün
function showTime() {
  let myClock = document.querySelector("#myClock");
  let date = new Date();

  let hours = date.getHours().toString().padStart(2, "0");
  let minutes = date.getMinutes().toString().padStart(2, "0");
  let seconds = date.getSeconds().toString().padStart(2, "0");

  // Günler
  let days = [
    "Pazar",
    "Pazartesi",
    "Salı",
    "Çarşamba",
    "Perşembe",
    "Cuma",
    "Cumartesi",
  ];
  let day = days[date.getDay()];

  myClock.innerHTML = `${hours}:${minutes}:${seconds} ${day}`;
}

// Her 1 saniyede yenilensin
setInterval(showTime, 1000);
showTime();
