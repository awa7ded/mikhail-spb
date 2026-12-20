const casesData = {
  twins: {
    title: 'Двойняшки, 4 года',
    image: 'images/case-twins.jpg',
    text: 'Работал с двумя детьми одновременно, выстраивал режим, помогал в адаптации и социализации. Есть положительные отзывы и рекомендации от родителей.',
    tags: ['Двойняшки', 'Социализация', 'Режим', 'Досуг'],
    review: 'Однажды мы нашли для нашей семьи отличного человека, которому доверили наших двойняшек... Михаил строит свои взаимоотношения с детьми не на подходе "как пойдет", а на основе обширного общения с родителями...',
    reviewAuthor: 'Анастасия'
  },
  babies: {
    title: 'Малыши, 8–13 месяцев',
    text: 'Кормление, гигиена, режим, прогулки, развитие по возрасту. Работал с двумя малышами одновременно.',
    tags: ['Малыши', 'Двое одновременно', 'Полный уход', 'Прогулки']
  },
  boy26: {
    title: 'Мальчик, 2,6 года',
    text: 'Адаптация к новым людям и ситуациям прошла мягко и быстро. Есть отличный отзыв от семьи.',
    tags: ['Малыши', 'Социализация', 'Адаптация'],
    review: 'Хорошая няня, приезжает вовремя, с ребенком контакт был хороший.',
    reviewAuthor: 'Зарифа'
  },
  girl6: {
    title: 'Девочка, 6 лет',
    image: 'images/case-chess.jpg',
    text: 'Завоевал доверие и теплоту с первого дня. Гибко адаптировался под её интересы (куклы, творчество) и мягко вводил новые активности. Работаю более 1,5 лет и по настоящее время.',
    tags: ['Дошкольники', 'Творчество', 'Доверие', 'Шахматы'],
    review: 'Отзыв от мамы девочки, 6 лет (по запросу).',
    reviewAuthor: 'Мама девочки'
  },
  adhd9: {
    title: 'Мальчик, 9 лет — СДВГ',
    image: 'images/case-lego.jpg',
    text: 'Проработал 1 год. Несмотря на предыдущие конфликты с другими нянями, смог выстроить доверие. Ребёнок с удовольствием делает уроки вечером после второй смены. Помогаю осваивать программирование.',
    tags: ['СДВГ', 'Программирование', 'Доверие', 'Уроки'],
    review: 'Михаил помогает с ребенком 9 лет 2–3 раза в неделю. Сын быстро проявил расположение к Михаилу... Михаил уравновешенный, спокойно реагирует на капризы...',
    reviewAuthor: 'Ольга'
  },
  blind7: {
    title: 'Мальчик, 7 лет — полная слепота',
    text: 'Выстраивал взаимодействие через тактильные, звуковые и вербальные методы, создавая комфортную среду для развития.',
    tags: ['Слепота', 'Тактильные методы', 'Особенные дети']
  },
  zprr7: {
    title: 'Мальчик, 7 лет — ЗПРР',
    text: 'Подбирал методы под особенности ребёнка, поддерживал интерес и помогал в развитии.',
    tags: ['ЗПРР', 'Особенные дети', 'Индивидуальный подход']
  },
  dcp14: {
    title: 'Подросток, 14 лет — ДЦП',
    text: 'Полный уход, утренняя зарядка, организация досуга, прогулки, сопровождение в школу.',
    tags: ['ДЦП', 'Особенные дети', 'Сопровождение', 'Досуг']
  },
  boy4: {
    title: 'Мальчик, 4 года',
    text: 'Работаю 2 субботы в месяц: сопровождаю на тренировки, играем с машинками, лепим из пластилина. Выезжали на день рождения.',
    tags: ['Дошкольники', 'Сопровождение', 'Досуг', 'Лепка'],
    review: 'Отзыв от мамы мальчика 4 лет.',
    reviewAuthor: 'Мама'
  },
  baby15: {
    title: 'Малыш, 1,5 года',
    text: 'Месяц присмотра: режим, игры по возрасту, прогулки. Мама довольна работой, отзыв есть.',
    tags: ['Малыши', 'Присмотр', 'Режим'],
    review: 'Отзыв от мамы малыша 1,5 лет.',
    reviewAuthor: 'Мама'
  }
};

/* ТОГГЛ — СТРОГО ВНУТРИ СВОЕЙ КАРТОЧКИ */
function initToggle(buttonSelector, contentSelector, openText, closeText) {
  document.querySelectorAll(buttonSelector).forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.case-card, .review-card');
      if (!card) return;
      const content = card.querySelector(contentSelector);
      if (!content) return;

      if (content.classList.contains('open')) {
        content.style.maxHeight = content.scrollHeight + 'px';
        requestAnimationFrame(() => { content.style.maxHeight = '0px'; });
        content.classList.remove('open');
        button.textContent = openText;
      } else {
        content.classList.add('open');
        content.style.maxHeight = content.scrollHeight + 'px';
        button.textContent = closeText;
      }
    });
  });
}

initToggle('.case-more', '.case-full-text', 'Читать полностью', 'Свернуть');
initToggle('.review-more', '.review-text', 'Читать полностью', 'Свернуть');

/* МОДАЛКА КЕЙСА */
const modal = document.getElementById('case-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.querySelector('.modal-close');

/* МОДАЛКА ОТЗЫВА */
const reviewModal = document.getElementById('review-modal');
const reviewModalBody = document.getElementById('review-modal-body');
const reviewModalClose = reviewModal ? reviewModal.querySelector('.modal-close') : null;

function openCase(caseId) {
  const data = casesData[caseId];
  if (!data) return;
  let html = '';
  if (data.image) html += `<img class="modal-image" src="${data.image}" alt="${data.title}">`;
  html += `<div class="review-rating"><span class="rating-num">5</span><span class="rating-star">★</span></div>`;
  html += `<h3>${data.title}</h3>`;
  html += `<p>${data.text}</p>`;
  html += `<ul class="tags">${data.tags.map(t => `<li class="tag tag-green">${t}</li>`).join('')}</ul>`;
  if (data.review) {
    html += `<div class="modal-review">`;
    html += `<div class="review-top"><div class="review-name">${data.reviewAuthor || 'Отзыв'}</div><div class="review-rating"><span class="rating-num">5</span><span class="rating-star">★</span></div></div>`;
    html += `<div class="modal-review-text"><p>«${data.review}»</p></div>`;
    html += `<button class="modal-review-more">Читать полностью</button>`;
    html += `</div>`;
  }
  modalBody.innerHTML = html;
  modal.classList.add('active');

  const modalReviewMore = modalBody.querySelector('.modal-review-more');
  if (modalReviewMore) {
    const textBlock = modalBody.querySelector('.modal-review-text');
    if (textBlock) {
      textBlock.style.maxHeight = '0px';
    }
    modalReviewMore.addEventListener('click', () => {
      if (!textBlock) return;
      if (textBlock.classList.contains('open')) {
        textBlock.style.maxHeight = textBlock.scrollHeight + 'px';
        requestAnimationFrame(() => { textBlock.style.maxHeight = '0px'; });
        textBlock.classList.remove('open');
        modalReviewMore.textContent = 'Читать полностью';
      } else {
        textBlock.classList.add('open');
        textBlock.style.maxHeight = textBlock.scrollHeight + 'px';
        modalReviewMore.textContent = 'Свернуть';
      }
    });
  }
}

function openReview(caseId) {
  const data = casesData[caseId];
  if (!data || !data.review) return;
  let html = '';
  html += `<div class="review-top"><div class="review-name">${data.reviewAuthor || 'Отзыв'}</div><div class="review-rating"><span class="rating-num">5</span><span class="rating-star">★</span></div></div>`;
  html += `<div class="modal-review-text open"><p>«${data.review}»</p></div>`;
  reviewModalBody.innerHTML = html;
  reviewModal.classList.add('active');
}

document.querySelectorAll('.case-open').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openCase(btn.dataset.case);
  });
});

document.querySelectorAll('.case-review-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openReview(btn.dataset.case);
  });
});

document.querySelectorAll('.review-open').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openCase(btn.dataset.case);
  });
});

modalClose.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('active'); });

if (reviewModalClose) {
  reviewModalClose.addEventListener('click', () => reviewModal.classList.remove('active'));
  reviewModal.addEventListener('click', (e) => { if (e.target === reviewModal) reviewModal.classList.remove('active'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') reviewModal.classList.remove('active'); });
}

/* ПЛАВНОЕ ПОЯВЛЕНИЕ */
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
sections.forEach(section => {
  section.classList.add('fade-in');
  observer.observe(section);
});

/* ЛАЙТБОКС */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

document.querySelectorAll('.portfolio-item img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
  });
});
lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('active'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('active'); });

/* ПЕЧАТАЮЩИЙСЯ ТЕКСТ — ЗАПУСКАЕТСЯ ПРИ ПОЯВЛЕНИИ СЕКЦИИ */
document.querySelectorAll('.typewriter').forEach(typeEl => {
  const fullText = typeEl.dataset.text || '';
  typeEl.textContent = '';
  let started = false;

  const startTyping = () => {
    if (started) return;
    started = true;
    let i = 0;
    const speed = 24;
    function type() {
      if (i < fullText.length) {
        typeEl.textContent += fullText.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  };

  const section = typeEl.closest('section');
  if (!section) { startTyping(); return; }

  const typeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startTyping();
        typeObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });
  typeObserver.observe(section);
});

/* КНОПКА НАВЕРХ */
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) toTop.classList.add('show');
  else toTop.classList.remove('show');
});
toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* КАРУСЕЛЬ */
const track = document.getElementById('casesTrack');
const prevBtn = document.getElementById('casesPrev');
const nextBtn = document.getElementById('casesNext');

if (track && prevBtn && nextBtn) {
  const scrollAmount = () => {
    const card = track.querySelector('.case-card');
    if (!card) return 300;
    const style = window.getComputedStyle(card);
    const width = card.offsetWidth;
    const gap = parseInt(style.marginRight) || 16;
    return width + gap;
  };
  prevBtn.addEventListener('click', () => track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => track.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));
  const updateButtons = () => {
    const maxScroll = track.scrollWidth - track.clientWidth - 2;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= maxScroll;
  };
  track.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);
  updateButtons();
}