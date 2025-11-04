// === Выпадающее меню с задержкой исчезновения появления текста ===
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll('.fade-element');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  fadeElements.forEach(el => observer.observe(el));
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





document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById('serviceModal');
  const modalImage = document.getElementById('modalImage');
  const modalDots = document.getElementById('modalDots');
  const modalClose = document.getElementById('modalClose');
  const prevBtn = modal.querySelector('.modal-nav.prev');
  const nextBtn = modal.querySelector('.modal-nav.next');

  // Галереї для кожної послуги
  const galleries = {
    banya: ['../../img/service/banya/ba1.jpeg', '../../img/service/banya/ba2.jpg', '../../img/service/banya/ba3.jpg','../../img/service/banya/ba4.jpg','../../img/service/banya/ba5.jpg'],
    bassein: ['../../img/service/pool/pool2.jpg', '../../img/service/pool/pool3.jpg', '../../img/service/pool/pool4.jpg'],
    bilyard: ['../../img/service/bilyard/bil1.jpg', '../../img/service/bilyard/bil2.jpg', '../../img/service/bilyard/bil3.jpg','../../img/service/bilyard/bil4.jpg'],
    bar: ['../../img/service/bar/bar1.jpg', '../../img/service/bar/bar2.jpg', '../../img/service/bar/bar3.jpg', '../../img/service/bar/bar4.jpg', '../../img/service/bar/bar5.jpg', '../../img/service/bar/bar6.jpg', '../../img/service/bar/bar7.jpg'],
    spa: ['../../img/service/spa/spa1.jpg', '../../img/service/spa/spa2.jpg', '../../img/service/spa/spa3.jpg', '../../img/service/spa/spa4.jpg'],
    fitnes: ['../../img/service/sport/sport1.jpg', '../../img/service/sport/sport2.jpg', '../../img/service/sport/sport3.jpg', '../../img/service/sport/sport4.jpg', '../../img/service/sport/sport5.jpg', '../../img/service/sport/sport6.jpg']
  };

  let currentGallery = [];
  let currentIndex = 0;

  function openModal(galleryKey) {
    currentGallery = galleries[galleryKey] || [];
    currentIndex = 0;
    updateModal();
    modal.classList.add('visible');
  }

  function closeModal() {
    modal.classList.remove('visible');
  }

  function updateModal() {
    if (!currentGallery.length) return;
    modalImage.src = currentGallery[currentIndex];
    updateDots();
  }

  function updateDots() {
    modalDots.innerHTML = '';
    currentGallery.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('modal-dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateModal();
      });
      modalDots.appendChild(dot);
    });
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    updateModal();
  });
  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateModal();
  });
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Підключення кнопок і картинок
  document.querySelectorAll('[data-gallery]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const key = el.dataset.gallery;
      openModal(key);
    });
  });
});


  // Скрол


/* Плавная прокрутка с учётом фиксированной шапки — надёжный универсальный вариант.
   Вешаем делегированно, чтобы точно поймать клик (даже если ссылки добавляются динамически).
*/
document.addEventListener('DOMContentLoaded', () => {
  // Делегируем клики по документу
  document.addEventListener('click', function (e) {
    // Найдём ближайший <a>
    const a = e.target.closest('a[href^="#"]');
    if (!a) return; // клик не по нужной ссылке — ничего не делаем

    const href = a.getAttribute('href');
    // Игнорируем пустые/ссылки вида "#" (если хочешь — можно всё же обрабатывать)
    if (!href || href === '#') {
      // если href === '#' и ты используешь его для кнопок — можно e.preventDefault();
      // e.preventDefault();
      return;
    }

    // Если ссылка указывает на другой документ (начинается с "#", но содержит пробелы/что-то странное) — безопасно игнорируем
    if (!href.startsWith('#')) return;

    const targetEl = document.querySelector(href);
    if (!targetEl) return; // цель не найдена

    // Отменяем стандартное поведение (чтобы не прыгало)
    e.preventDefault();

    // Определяем высоту шапки. Если шапки нет — 0.
    const header = document.querySelector('.site-header');
    // используем getBoundingClientRect().height — надёжнее при transform/scale
    const headerHeight = header ? Math.round(header.getBoundingClientRect().height) : 0;

    // Дополнительный отступ (чтобы секция не прилипала впритык к шапке)
    const extraOffset = 10;

    // Вычисляем итоговую позицию верхней границы target относительно документа
    const targetTop = targetEl.getBoundingClientRect().top + window.scrollY;
    const scrollToY = Math.max(0, Math.round(targetTop - headerHeight - extraOffset));

    // Выполняем плавную прокрутку через window.scrollTo
    window.scrollTo({
      top: scrollToY,
      behavior: 'smooth'
    });

    // Обновим адресную строку (необязательно). Убирай, если не нужно:
    // history.pushState(null, '', href);
  }, { passive: false }); // passive: false чтобы можно было preventDefault в некоторых браузерах
});

