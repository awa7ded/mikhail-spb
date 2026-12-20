const casesData = {
  twins: {
    title: 'Двойняшки, 4 года',
    image: 'images/case-twins.jpg',
    text: 'Работал в период ветрянки. Задача — присмотр и насыщенный досуг без экрана. Выстроил и удержал режим: дневной сон, прогулки в любую погоду, гигиена, питание, укладывание. Прогулки превращал в исследование среды: лужи и дождь, наблюдение за рыбаками и чайками, местная фауна и растения, букашки. Дома — лего, музыка, развивающие задания. Результат: дети сами выбирали игры и прогулки вместо мультиков и телефона, режим стабилен, отношения с семьёй — тёплые и доверительные.',
    tags: ['Двойняшки', 'Социализация', 'Режим', 'Досуг', 'Доверие'],
    review: 'Однажды мы нашли для нашей семьи отличного человека, которому доверили наших двойняшек, а также очень хорошего собеседника и просто товарища. Михаил строит свои взаимоотношения с детьми не на подходе "как пойдет", а на основе обширного общения с родителями, чтобы заранее понять привычки ребенка, способности, возможные сложности и атмосферу семьи. Михаил очень классно планирует день с детьми, чтобы своевременно были приемы пищи, прогулки и интеллектуальные активности. Просмотр мультфильмов Михаил сводит к минимуму, что на мой взгляд очень позитивный факт и крайне редкий. Одним словом дети были всегда рады очень ему, и мы рады, что у нас появился такой классный человек, с которым ещё и пообщаться очень интересно! Честно говоря даже не знаю какие бы рекомендации или замечания я бы внесла)',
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
        text: 'Быстро нашёл общий язык, адаптировался под её интересы (куклы, ролевые игры) и добавил своё: активные игры в спортзале, на улице и дома. Забирал из школы, кормил, следил за безопасностью, оставался с ней в период болезни. Результат: пространство, где можно выдохнуть от учёбы и просто побегать.',
    tags: ['Дошкольники', 'Творчество', 'Доверие', 'Шахматы'],
    review: 'Отзыв от мамы девочки, 6 лет (по запросу).',
    reviewAuthor: 'Мама девочки'
  },
  adhd9: {
    title: 'Мальчик, 9 лет — СДВГ',
    image: 'images/case-lego.jpg',
    text: 'Провёл с ним весь учебный год — от начала и до конца. За это время мы подружились и узнали много нового.\n\nЯ помогал ему в старых и новых увлечениях. Забирал из школы два раза в неделю, и каждая встреча была насыщенной: успевали поужинать, сделать уроки, разобраться с заданиями по кружкам (английский, программирование) — и оставалось время на отдых и прогулку.\n\nМы много общались. Я помогал ему с личными вопросами — бытовыми и учебными, — поддерживал интерес к новому.',
    tags: ['СДВГ', 'Программирование', 'Доверие', 'Уроки'],
    review: 'Михаил помогает с ребенком 9 лет 2–3 раза в неделю. Сын быстро проявил расположение к Михаилу, сейчас ждет дни, когда будет оставаться с Михаилом, любит проводить с ним время. Михаил всегда находит, как заинтересовать ребенка по его увлечениям, придумывает активности по интересам ребенка. Михаил уравновешенный, спокойно реагирует на капризы, проявления раздражения ребенка, помогает справится с конфликтными ситуациями, возникающими у ребенка при взаимодействии с другими детьми. Выполняет все бытовые поручения: покормить, помочь переодеться. Оставался с ребенком в период болезни: давал все необходимые лекарства и помогал в уходе.',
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
    text: 'Работаю 2 субботы в месяц: сопровождаю на тренировки, мероприятия, играем с машинками, лепим из пластилина, активный отдых, прогулки.',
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
// Логика для .review-more (line-clamp, как в модалке)
document.querySelectorAll('.review-more').forEach(btn => {
  const card = btn.closest('.review-card');
  if (!card) return;
  const textBlock = card.querySelector('.review-text');
  if (!textBlock) return;

  const isClamped = textBlock.scrollHeight > textBlock.clientHeight + 2;
  if (!isClamped) btn.style.display = 'none';

  btn.addEventListener('click', () => {
    if (textBlock.classList.contains('open')) {
      textBlock.classList.remove('open');
      btn.textContent = 'Читать полностью';
    } else {
      textBlock.classList.add('open');
      btn.textContent = 'Свернуть';
    }
  });
});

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
  const tagColors = ['tag-orange','tag-green','tag-cyan','tag-purple','tag-pink','tag-gold','tag-yellow','tag-blue','tag-teal','tag-access'];
  const tagIcons = {
    'Двойняшки': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>',
    'Социализация': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>',
    'Режим': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    'Досуг': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>',
    'Малыши': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/></svg>',
    'Двое одновременно': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg>',
    'Полный уход': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    'Прогулки': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
    'Адаптация': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    'Дошкольники': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>',
    'Творчество': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>',
    'Доверие': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>',
    'Шахматы': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>',
    'СДВГ': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
    'Программирование': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19h8"/><path d="m4 17 6-6-6-6"/></svg>',
    'Уроки': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v16"/><path d="m16 12 2 2 4-4"/><path d="M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344"/></svg>',
    'Слепота': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>',
    'Тактильные методы': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/><path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5"/><circle cx="16" cy="4" r="1" fill="currentColor"/></svg>',
    'Особенные дети': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>',
    'ЗПРР': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>',
    'Индивидуальный подход': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>',
    'ДЦП': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.76 17.5a5 5 0 0 0-6.88-6"/><path d="M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13"/><path d="M4.24 14.5a5 5 0 0 0 6.88 6"/><path d="m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5"/><circle cx="16" cy="4" r="1" fill="currentColor"/></svg>',
    'Сопровождение': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
    'Лепка': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>',
    'Присмотр': '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
  };
  html += `<ul class="tags">${data.tags.map((t, i) => `<li class="tag ${tagColors[i % tagColors.length]}"><span class="icon">${tagIcons[t] || '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>'}</span>${t}</li>`).join('')}</ul>`;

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
      // Скрываем кнопку, если текст НЕ обрезан (короткий)
      const isClamped = textBlock.scrollHeight > textBlock.clientHeight + 2;
      if (!isClamped) {
        modalReviewMore.style.display = 'none';
      }
    }
    modalReviewMore.addEventListener('click', () => {
      if (!textBlock) return;
      if (textBlock.classList.contains('open')) {
        textBlock.classList.remove('open');
        modalReviewMore.textContent = 'Читать полностью';
      } else {
        textBlock.classList.add('open');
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