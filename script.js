// script.js — замените старый файл целиком этим кодом

// Параметры
const colors = ["#4da6ff", "#ffec66", "#66ccff"]; // синий, жёлтый, голубой
let colorIndex = 0;

let currentSection = 0;
const sections = document.querySelectorAll("section");

// ----------------- звук + сердечки при клике -----------------
function playSound() {
  const clickSound = document.getElementById("clickSound");
  if (clickSound) {
    try {
      clickSound.currentTime = 0;
      clickSound.play();
    } catch (e) {
      // Некоторые браузеры требуют взаимодействия; игнорируем ошибку
    }
  }
}

function createHeart(x, y) {
  const heart = document.createElement("div");
  heart.textContent = "❤";
  heart.style.position = "fixed";
  heart.style.left = x + "px";
  heart.style.top = y + "px";
  heart.style.transform = "translate(-50%, -50%) scale(1)";
  heart.style.rotate = `${Math.random() * 60 - 30}deg`;
  heart.style.fontSize = `${18 + Math.random() * 14}px`; // случайный размер 18-32px
  const c = colors[colorIndex];
  heart.style.color = c;
  heart.style.opacity = "0.75";
  heart.style.textShadow = `0 0 8px ${c}, 0 0 15px ${c}`;
  heart.style.pointerEvents = "none";
  heart.style.transition = "transform 1s ease-out, opacity 1s ease-out, filter 1s";
  heart.style.filter = "blur(0.6px)";

  document.body.appendChild(heart);

  // через кадр запускаем анимацию "взлёта"
  requestAnimationFrame(() => {
    heart.style.transform = "translate(-50%, -150%) scale(1.8)";
    heart.style.opacity = "0";
    heart.style.rotate = `${Math.random() * 60 - 30}deg`;
    heart.style.filter = "blur(1.2px)";
  });

  setTimeout(() => heart.remove(), 1000);

  // переключаем цвет по кругу
  colorIndex = (colorIndex + 1) % colors.length;
}

// глобальный слушатель кликов — только один, в одном месте
document.addEventListener("click", (event) => {
  // не создавать сердечко если клик по элементу, где это нежелательно
  // (опция — пока создаём везде)
  playSound();
  createHeart(event.clientX, event.clientY);
}, {passive: true});

// ----------------- переходы между секциями -----------------
function nextSection() {
  if (currentSection < sections.length - 1) {
    sections[currentSection].classList.add("hidden");
    // убрать класс анимации, чтобы при повторе она сработала снова
    sections[currentSection].classList.remove("fade-in");

    currentSection++;
    sections[currentSection].classList.remove("hidden");
    // форсируем перезапуск анимации
    sections[currentSection].classList.remove("fade-in");
    void sections[currentSection].offsetWidth;
    sections[currentSection].classList.add("fade-in");

    if (sections[currentSection].id === "final") {
      spawnParticles();
      // показать кнопку рестарта, если есть
      const restartBtn = document.querySelector(".restart-btn");
      if (restartBtn) restartBtn.classList.remove("hidden");
    }
  }
}

// ----------------- частицы в финале -----------------
function spawnParticles() {
  const container = document.querySelector(".particles");
  if (!container) return;

  // чистим перед добавлением (если повторно зашли)
  container.innerHTML = "";

  for (let i = 0; i < 25; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.position = "absolute";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.width = `${4 + Math.random() * 6}px`;
    particle.style.height = particle.style.width;
    particle.style.borderRadius = "50%";
    const r = Math.floor(200 + Math.random() * 55);
    const g = Math.floor(200 + Math.random() * 55);
    particle.style.background = `rgba(${r}, ${g}, 255, ${0.45 + Math.random() * 0.25})`;
    particle.style.animation = `float ${3 + Math.random() * 3}s ease-in-out infinite alternate`;
    container.appendChild(particle);
  }
}

// ----------------- плавающие сердечки на фоне -----------------
function spawnFloatingHeart() {
  const heart = document.createElement("div");
  heart.innerHTML = "❤";
  heart.classList.add("floating-heart");
  document.body.appendChild(heart);

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.color = ["#7db7ff", "#fff0a5", "#aee4ff"][Math.floor(Math.random() * 3)];
  heart.style.fontSize = `${18 + Math.random() * 36}px`; // случайный размер фона

  setTimeout(() => heart.remove(), 8000);
}

// запуск фоновых сердечек
setInterval(() => {
  if (Math.random() < 0.6) spawnFloatingHeart();
}, 2500);

// ----------------- рестарт страницы (плавно) -----------------
function restart() {
  sections.forEach(s => {
    s.classList.add("hidden");
    s.classList.remove("fade-in");
  });
  currentSection = 0;
  sections[0].classList.remove("hidden");
  // дать время, затем анимировать
  setTimeout(() => sections[0].classList.add("fade-in"), 20);

  // скрыть кнопку рестарта если есть
  const restartBtn = document.querySelector(".restart-btn");
  if (restartBtn) restartBtn.classList.add("hidden");
}

// ----------------- добавляем ключевыеframes для float, если их нет -----------------
(function appendKeyframes() {
  const s = document.createElement("style");
  s.innerHTML = `
  @keyframes float {
    0% { transform: translateY(0) scale(1); opacity: 1; }
    50% { transform: translateY(-25px) scale(1.05); opacity: 0.85; }
    100% { transform: translateY(-50px) scale(1); opacity: 0; }
  }
  `;

  document.head.appendChild(s);
})();
