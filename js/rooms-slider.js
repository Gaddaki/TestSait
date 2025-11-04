document.addEventListener("DOMContentLoaded", function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const prevBtn = document.querySelector(".slide-btn.prev");
  const nextBtn = document.querySelector(".slide-btn.next");
  const dotsContainer = document.querySelector(".dots");

  if (!slides.length || !dotsContainer) return;

  let current = slides.findIndex(s => s.classList.contains('active'));
  if (current < 0) current = 0; // на случай, если active нет

  // Создаём индикаторы
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === current ? ' active' : '');
    dot.dataset.index = i;
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

  function showSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
    current = index;
  }

  prevBtn && prevBtn.addEventListener('click', () => {
    showSlide(current - 1);
  });

  nextBtn && nextBtn.addEventListener('click', () => {
    showSlide(current + 1);
  });

  dots.forEach(d => d.addEventListener('click', (e) => {
    const i = parseInt(e.currentTarget.dataset.index, 10);
    showSlide(i);
  }));

  // авто-переключение (4 секунды)
  let auto = setInterval(() => showSlide(current + 1), 4000);

  // при взаимодействии остановим автоплей на некоторое время
  function pauseAuto() {
    clearInterval(auto);
    clearTimeout(window._sliderResumeTO);
    window._sliderResumeTO = setTimeout(() => {
      auto = setInterval(() => showSlide(current + 1), 4000);
    }, 8000); // через 8 сек возобновляем автоплей
  }

  // слушаем взаимодействия
  [prevBtn, nextBtn, ...dots, ...slides].forEach(el => {
    if (el) el.addEventListener('click', pauseAuto);
  });

  // нажание клавиш
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { showSlide(current + 1); pauseAuto(); }
    if (e.key === 'ArrowLeft')  { showSlide(current - 1); pauseAuto(); }
  });
});




// === Выпадающее меню с задержкой исчезновения ===
document.querySelectorAll('.main-nav > ul > li').forEach(li => {
  let hideTimeout;

  li.addEventListener('mouseenter', () => {
    // Закрываем другие открытые подменю
    document.querySelectorAll('.main-nav li.show-submenu').forEach(openLi => {
      if (openLi !== li) openLi.classList.remove('show-submenu');
    });

    // Отменяем таймер скрытия и показываем текущее меню
    clearTimeout(hideTimeout);
    li.classList.add('show-submenu');
  });

  li.addEventListener('mouseleave', () => {
    // Небольшая задержка при уходе курсора
    hideTimeout = setTimeout(() => {
      li.classList.remove('show-submenu');
    }, 250); // ← задержка в миллисекундах
  });
});
