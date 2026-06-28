// =========================
// CONSOLE ART
// =========================

const consoleArt = `
RRRR    OOO   SSSS  EEEEE  L      AAAA  N   N  DDDD
R   R  O   O  S     E      L     A    A NN  N  D   D
RRRR   O   O   SSS  EEEE   L     AAAAAA N N N  D   D
R  R   O   O      S E      L     A    A N  NN  D   D
R   R   OOO   SSSS  EEEEE  LLLLL A    A N   N  DDDD
`;

console.log(consoleArt);


// =========================
// GLOBAL PAGE FADE
// =========================

document.addEventListener("DOMContentLoaded", () => {

  // анимируем main контент
  const main = document.querySelector("main");

  if (main) {
    main.classList.add("page-animate");

    setTimeout(() => {
      main.classList.add("visible");
    }, 100);
  }

});


// =========================
// HERO SLIDER (если есть)
// =========================

const slides = [
  "logo/hero-bg.jpg",
  "logo/hero-bg2.jpg",
  "logo/hero-bg3.jpg",
  "logo/hero-bg4.jpg"
];

let currentSlide = 0;
const slideDuration = 4000;

const banner = document.getElementById("heroBanner");
const indicators = document.querySelectorAll(".progress");

if (banner) {

  function updateSlider() {
    indicators.forEach(indicator => {
      indicator.style.transition = "none";
      indicator.style.width = "0%";
    });

    banner.style.backgroundImage = `url('${slides[currentSlide]}')`;

    setTimeout(() => {
      indicators[currentSlide].style.transition =
        `width ${slideDuration}ms linear`;
      indicators[currentSlide].style.width = "100%";
    }, 50);
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
  }

  let slideTimer = setInterval(nextSlide, slideDuration);

  document.querySelectorAll(".indicator").forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      currentSlide = index;
      updateSlider();
      clearInterval(slideTimer);
      slideTimer = setInterval(nextSlide, slideDuration);
    });
  });

  updateSlider();
}

// HEADER BLUR ON SCROLL

const header = document.querySelector(".main-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

(function keepAlive() {
    // Пинг
    const PING_INTERVAL = 5 * 60 * 1000; 
    
    function ping() {
        fetch(window.location.href, { 
            method: 'HEAD',
            cache: 'no-store',
            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache'
            }
        })
        .then(response => {
            console.log(`✅ [Авто-пинг] Статус: ${response.status} - ${new Date().toLocaleString()}`);
        })
        .catch(error => {
            console.warn(`⚠️ [Авто-пинг] Ошибка: ${error.message} - ${new Date().toLocaleString()}`);
        });
    }
    
    // Первый пинг через 30 секунд после загрузки страницы
    setTimeout(ping, 30000);
    
    // каждые 5 минут
    setInterval(ping, PING_INTERVAL);
    
    console.log(`🔄 [Авто-пинг] Включён! Буду пинговать сайт каждые ${PING_INTERVAL / 60000} минут`);
})();
