// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Кнопки в каталоге подставляют тип бассейна в форму
const typeSelect = document.getElementById('type');
function goToForm(type) {
  if (type) typeSelect.value = type;
  document.getElementById('order').scrollIntoView({behavior: 'smooth'});
}
document.querySelectorAll('[data-type]').forEach(b =>
  b.addEventListener('click', () => goToForm(b.dataset.type)));

// Калькулятор объёма
const cl = document.getElementById('cl'), cw = document.getElementById('cw'), cd = document.getElementById('cd');
const cv = document.getElementById('cv'), cn = document.getElementById('cn');
function calc() {
  const v = (parseFloat(cl.value) || 0) * (parseFloat(cw.value) || 0) * (parseFloat(cd.value) || 0);
  cv.textContent = v.toFixed(1).replace('.0', '');
  if (v < 8) cn.textContent = 'Компактная чаша — хватит для отдыха всей семьёй.';
  else if (v < 40) cn.textContent = 'Хороший размер для дачи и загородного дома.';
  else cn.textContent = 'Большой бассейн — стоит обсудить фильтрацию и подогрев.';
}
[cl, cw, cd].forEach(i => i.addEventListener('input', calc));
calc();
document.getElementById('calcBtn').addEventListener('click', () => {
  const size = `${cl.value}×${cw.value}×${cd.value} м`;
  document.querySelector('#form textarea').value = `Размер чаши: ${size}`;
  goToForm();
});

// Форма. Пока без сервера: показывает благодарность.
// Чтобы заявки приходили вам, подключите отправку (например, на почту или в Telegram-бота).
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('ok').hidden = false;
  e.target.reset();
});
