const confettiCanvas = document.getElementById('confetti');
const ctx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

let particles = [];

function createConfetti() {
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, false);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
  updateConfetti();
}

function updateConfetti() {
  particles.forEach(p => {
    p.y += p.d;
    if (p.y > confettiCanvas.height) p.y = -10;
  });
}

function animateConfetti() {
  drawConfetti();
  requestAnimationFrame(animateConfetti);
}

const angkaBenarBaru = () => Math.floor(Math.random() * 10) + 1;
let angkaBenar = angkaBenarBaru();
let percobaan = 0;

const input = document.getElementById("tebakan");
const popup = document.getElementById("popup");
const btnTebak = document.getElementById("btnTebak");
const btnReset = document.getElementById("btnReset");
const soundBenar = document.getElementById("soundBenar");
const soundSalah = document.getElementById("soundSalah");
const percobaanText = document.getElementById("percobaan");

function tampilkanPopup(pesan, benar) {
  popup.innerText = pesan;
  popup.classList.add("show");
  popup.classList.toggle("correct", benar);
  popup.classList.toggle("wrong", !benar);

  setTimeout(() => popup.classList.remove("show"), 1500);
}

btnTebak.addEventListener("click", function () {
  let tebakan = parseInt(input.value);
  if (isNaN(tebakan)) return tampilkanPopup("Masukkan angka dulu!", false);

  percobaan++;
  percobaanText.innerText = `Percobaan: ${percobaan}`;

  if (tebakan === angkaBenar) {
    tampilkanPopup(`🎉 Tebakan kamu benar! (${angkaBenar})`, true);
    soundBenar.play();
    createConfetti();
    animateConfetti();
    btnTebak.style.display = "none";
    btnReset.style.display = "inline-block";
  } else if (tebakan < angkaBenar) {
    tampilkanPopup("Terlalu kecil!", false);
    soundSalah.play();
  } else {
    tampilkanPopup("Terlalu besar!", false);
    soundSalah.play();
  }

  input.value = "";
});

btnReset.addEventListener("click", function () {
  angkaBenar = angkaBenarBaru();
  percobaan = 0;
  percobaanText.innerText = "Percobaan: 0";
  btnTebak.style.display = "inline-block";
  btnReset.style.display = "none";
  popup.classList.remove("show");
  particles = [];
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
});
