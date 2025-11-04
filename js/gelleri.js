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






/* ===================================================
   gallery.js — фиксированная сетка 5 в ряд,
   автопрокрутка, модал, управление стрелками и клавиатурой
=================================================== */

const mainImage = document.getElementById('main-image');
const prevBtn = document.querySelector('.nav.prev');
const nextBtn = document.querySelector('.nav.next');
const thumbsGrid = document.getElementById('thumbsGrid');
let thumbs = Array.from(document.querySelectorAll('.thumb'));
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalLink = document.getElementById('modalLink');
const modalClose = document.getElementById('modalClose');
let currentIndex = 0;

let autoScroll = true; // флаг автопрокрутки
let autoTimer = null;
let autoStartTimer = null;

/* === УСТАНОВИТЬ ГЛАВНОЕ ФОТО === */
function setMainByIndex(index) {
  if (!thumbs.length) return;
  if (index < 0) index = thumbs.length - 1;
  if (index >= thumbs.length) index = 0;
  currentIndex = index;

  const src = thumbs[currentIndex].getAttribute('src');

  // плавная смена изображения
  mainImage.style.opacity = '0';
  setTimeout(() => {
    mainImage.src = src;
    mainImage.style.opacity = '1';
  }, 120);

  thumbs.forEach(t => t.classList.remove('active'));
  thumbs[currentIndex].classList.add('active');

  // обновляем ссылку в viewer-footer
  const viewerFooterLink = document.querySelector('.viewer-footer-link');
  if (viewerFooterLink) {
    viewerFooterLink.href = thumbs[currentIndex].dataset.link || '#';
  }
}

/* === АВТОПРОКРУТКА === */
function startAutoScroll() {
  clearTimeout(autoStartTimer);
  clearInterval(autoTimer);
  if (!autoScroll) return;
  autoStartTimer = setTimeout(() => {
    if (!autoScroll) return;
    autoTimer = setInterval(() => {
      if (autoScroll) setMainByIndex(currentIndex + 1);
    }, 2000);
  }, 400);
}

function stopAutoScroll() {
  autoScroll = false;
  clearTimeout(autoStartTimer);
  clearInterval(autoTimer);
}

/* === ИНИЦИАЛИЗАЦИЯ ГАЛЕРЕИ === */
function initGallery() {
  thumbs = Array.from(document.querySelectorAll('.thumb'));

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', (e) => {
      setMainByIndex(idx);
      openModalForIndex(idx);
      stopAutoScroll();
    });

    // фикс для ссылок под миниатюрами
    const container = thumb.closest('.thumb-card');
    if (container) {
      const a = container.querySelector('.thumb-link');
      if (a) a.setAttribute('target', '_self');
    }
  });

  prevBtn.addEventListener('click', (e) => {
    e.preventDefault();
    setMainByIndex(currentIndex - 1);
    stopAutoScroll();
  });

  nextBtn.addEventListener('click', (e) => {
    e.preventDefault();
    setMainByIndex(currentIndex + 1);
    stopAutoScroll();
  });

  if (thumbs.length > 0) setMainByIndex(0);
  startAutoScroll();
}

/* === МОДАЛЬНОЕ ОКНО === */
function openModalForIndex(idx) {
  currentIndex = idx;
  const src = thumbs[idx].getAttribute('src');
  const link = thumbs[idx].dataset.link || '#';
  modalImage.src = src;
  modalLink.href = link;
  modal.classList.add('visible');
}

function closeModal() {
  modal.classList.remove('visible');
  modalImage.src = '';
  modalLink.href = '#';
}

/* === СОБЫТИЯ МОДАЛКИ === */
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (ev) => {
  if (ev.target === modal) closeModal();
});
document.addEventListener('keydown', (ev) => {
  if (!modal.classList.contains('visible')) return;

  if (ev.key === 'Escape') closeModal();
  else if (ev.key === 'ArrowRight') {
    currentIndex = (currentIndex + 1) % thumbs.length;
    openModalForIndex(currentIndex);
  } else if (ev.key === 'ArrowLeft') {
    currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
    openModalForIndex(currentIndex);
  }
});

/* === СТРЕЛКИ ВНУТРИ МОДАЛКИ (если добавишь кнопки .modal-nav.prev/.next) === */
const modalPrev = document.querySelector('.modal-nav.prev');
const modalNext = document.querySelector('.modal-nav.next');
if (modalPrev && modalNext) {
  modalPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
    openModalForIndex(currentIndex);
  });
  modalNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % thumbs.length;
    openModalForIndex(currentIndex);
  });
}

/* === СТАРТ === */
document.addEventListener('DOMContentLoaded', initGallery);
