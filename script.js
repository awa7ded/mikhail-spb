const casesData = {
  twins: {
    title: 'Двойняшки, 4 года',
    image: 'images/case-twins.jpg',
    text: 'Работал с двумя детьми одновременно, выстраивал режим, помогал в адаптации и социализации. Есть положительные отзывы и рекомендации от родителей.',
    tags: ['4 года', 'двойняшки', 'социализация', 'режим', 'досуг'],
    review: 'Анастасия, мама двойняшек, 4 года: «Однажды мы нашли для нашей семьи отличного человека, которому доверили наших двойняшек... Михаил строит свои взаимоотношения с детьми не на подходе "как пойдет", а на основе обширного общения с родителями...»'
  },
  babies: {
    title: 'Малыши, 8–13 месяцев',
    text: 'Кормление, гигиена, режим, прогулки, развитие по возрасту. Работал с двумя малышами одновременно.',
    tags: ['малыши', 'двое одновременно', 'полный уход', 'режим', 'прогулки']
  },
  boy26: {
    title: 'Мальчик, 2,6 года',
    text: 'Адаптация к новым людям и ситуациям прошла мягко и быстро. Есть отличный отзыв от семьи.',
    tags: ['2,6 года', 'социализация', 'адаптация', 'отзыв'],
    review: 'Зарифа И., мама мальчика, 2,6 года: «Хорошая няня, приезжает вовремя, с ребенком контакт был хороший.»'
  },
  girl6: {
    title: 'Девочка, 6 лет',
    image: 'images/case-chess.jpg',
    text: 'Завоевал доверие и теплоту с первого дня. Гибко адаптировался под её интересы (куклы, творчество) и мягко вводил новые активности. Работаю более 1,5 лет и по настоящее время.',
    tags: ['6 лет', 'творчество', 'доверие', 'адаптация', 'шахматы'],
    review: 'Отзыв от мамы девочки, 6 лет (по запросу).'
  },
  adhd9: {
    title: 'Мальчик, 9 лет — СДВГ',
    image: 'images/case-lego.jpg',
    text: 'Проработал 1 год. Несмотря на предыдущие конфликты с другими нянями, смог выстроить доверие. Ребёнок с удовольствием делает уроки вечером после второй смены. Помогаю осваивать программирование.',
    tags: ['9 лет', 'СДВГ', 'программирование', 'уроки', 'доверие', 'вечерние занятия'],
    review: 'Ольга К., мама мальчика, 9 лет (СДВГ): «Михаил помогает с ребенком 9 лет 2–3 раза в неделю. Сын быстро проявил расположение к Михаилу... Михаил уравновешенный, спокойно реагирует на капризы...»'
  },
  blind7: {
    title: 'Мальчик, 7 лет — полная слепота',
    text: 'Выстраивал взаимодействие через тактильные, звуковые и вербальные методы, создавая комфортную среду для развития.',
    tags: ['7 лет', 'слепота', 'особенные дети', 'тактильные методы']
  },
  zprr7: {
    title: 'Мальчик, 7 лет — ЗПРР',
    text: 'Подбирал методы под особенности ребёнка, поддерживал интерес и помогал в развитии.',
    tags: ['7 лет', 'ЗПРР', 'особенные дети', 'индивидуальный подход']
  },
  dcp14: {
    title: 'Подросток, 14 лет — ДЦП',
    text: 'Полный уход, утренняя зарядка, организация досуга, прогулки, сопровождение в школу.',
    tags: ['14 лет', 'ДЦП', 'сопровождение', '8 месяцев', 'досуг']
  },
  boy4: {
    title: 'Мальчик, 4 года',
    text: 'Работаю 2 субботы в месяц: сопровождаю на тренировки, играем с машинками, лепим из пластилина. Выезжали на день рождения.',
    tags: ['4 года', 'сопровождение', 'досуг', 'лепка', 'поездки'],
    review: 'Мама мальчика, 4 года: «...»'
  },
  baby15: {
    title: 'Малыш, 1,5 года',
    text: 'Месяц присмотра: режим, игры по возрасту, прогулки. Мама довольна работой, отзыв есть.',
    tags: ['1,5 года', 'малыши', 'присмотр', 'режим', 'отзыв'],
    review: 'Мама малыша, 1,5 года: «...»'
  }
};

// Универсальное плавное сворачивание/разворачивание
function initToggle(buttonSelector, contentSelector, openText, closeText) {
  document.querySelectorAll(buttonSelector).forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.case-card, .review-card');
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

// Модалка кейса
const modal = document.getElementById('case-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.querySelector('.modal-close');

function openCase(caseId) {
  const data = casesData[caseId];
  if (!data) return;
  let html = '';
  if (data.image) html += `<img class="modal-image" src="${data.image}" alt="${data.title}">`;
  html += `<div class="review-stars">★★★★★</div>`;
  html += `<h3>${data.title}</h3>`;
  html += `<p>${data.text}</p>`;
  html += `<ul class="tags">${data.tags.map(t => `<li>${t}</li>`).join('')}</ul>`;
  if (data.review) html += `<p style="margin-top:16px;font-style:italic;">${data.review}</p>`;
  modalBody.innerHTML = html;
  modal.classList.add('active');
}

document.querySelectorAll('.case-open, .review-open').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openCase(btn.dataset.case);
  });
});

modalClose.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('active'); });

// Плавное появление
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

// Лайтбокс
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