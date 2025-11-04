// === Плавне з’явлення блоків ===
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

// === Обробка форми ===
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Дякуємо! Ми зв’яжемось із вами найближчим часом 💜');
    form.reset();
  });
});



// === МОДАЛЬНА КАРТА ===
document.addEventListener('DOMContentLoaded', () => {
  const mapModal = document.getElementById('mapModal');
  const openMapBtn = document.getElementById('openMapBtn');
  const mapClose = document.getElementById('mapClose');

  if (openMapBtn && mapModal) {
    openMapBtn.addEventListener('click', (e) => {
      e.preventDefault();
      mapModal.classList.add('visible');
    });
  }

  if (mapClose) {
    mapClose.addEventListener('click', () => {
      mapModal.classList.remove('visible');
    });
  }

  // Закрити при кліку поза вікном
  mapModal.addEventListener('click', (e) => {
    if (e.target === mapModal) {
      mapModal.classList.remove('visible');
    }
  });

  // Закрити при натисканні Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      mapModal.classList.remove('visible');
    }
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