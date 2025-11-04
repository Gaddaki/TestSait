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








// === Изменение фона шапки при скролле ===
window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});







// === МОДАЛЬНОЕ ОКНО ДЛЯ "ДЕТАЛЬНІШЕ" ===
const modalOverlay = document.getElementById('modal-overlay');
const modalTitle = document.querySelector('.modal-title');
const modalContent = document.querySelector('.modal-content');
const closeModal = document.querySelector('.close-modal');

// Тексты для каждого пакета
const offerDetails = {
  0: {
    title: 'Романтичний вікенд',
    text: `Це ідеальна можливість відпочити удвох у затишній атмосфері нашого готелю.
    Вас чекає розкішний номер, романтична вечеря при свічках, шампанське та фрукти у номері.
    Наступного дня — сніданок у ліжко, відвідування SPA-зони та можливість пізнього виїзду.
    Усе створено для того, щоб ви могли насолодитися кожною хвилиною разом.`
  },
  1: {
    title: 'Сімейний відпочинок',
    text: `Пропозиція для сімей із дітьми: комфортні номери, дитяча кімната, басейн і спеціальне дитяче меню.
    Ви зможете розслабитися у SPA або фітнес-залі, поки малюки насолоджуються розвагами під наглядом аніматорів.
    У вартість входить сніданок "шведський стіл" і безкоштовне відвідування басейну.`
  },
  2: {
    title: 'Бізнес-пакет',
    text: `Ідеальний варіант для ділових подорожей. Зручні номери з робочою зоною, швидкий Wi-Fi, ранній сніданок.
    У розпорядженні гостей конференц-зал, коворкінг-зона та можливість бронювання трансферу.
    Ми дбаємо про ваш комфорт, щоб ви могли ефективно працювати і відпочивати одночасно.`
  }
};

// Навешиваем обработчик на все кнопки "Детальніше"
document.querySelectorAll('.btn-details').forEach((btn, index) => {
  btn.addEventListener('click', () => {
    modalTitle.textContent = offerDetails[index].title;
    modalContent.textContent = offerDetails[index].text;
    modalOverlay.style.display = 'flex';
  });
});

// Закрытие по крестику
closeModal.addEventListener('click', () => {
  modalOverlay.style.display = 'none';
});

// Закрытие при клике вне окна
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.style.display = 'none';
  }
});










// Плавное появление окна
  const reveals = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - 100) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);