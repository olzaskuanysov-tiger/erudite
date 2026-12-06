const subjects = [
  { id: 'history', name: 'Қазақстан тарихы', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true, lab: 'Ұлы Дала өркениетінің 3D-реконструкциясы.', tools: [{ title: 'Нейро-Телепортация (Хроно-Портал)', fx: 'Керей мен Жәнібек ордасы 360° ашылды' }, { title: 'Рухани Компас — Ар-Ұят Лабиринті', fx: 'Көшбасшылық матрицасы іске қосылды' }] },
  { id: 'kazakh', name: 'Қазақ тілі мен шешендік', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true, lab: 'Билер сөзі мен дауыстық резонанс талдауы.', tools: [{ title: 'Дауыстық Синтезатор', fx: '4 әлемдік тілге өз дауысыңмен синхронды аударма' }, { title: 'Күй мен Ғарыш Резонансы', fx: 'Голографиялық домбыра жарық фракталдарына айналды' }] },
  { id: 'religion', name: 'Дінтану және руханият', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true, lab: 'Рухани-адамгершілік құндылықтар алаңы.', tools: [{ title: 'Рухани Компас — Ар-Ұят Лабиринті', fx: 'Рухани тепе-теңдік өрісі белсендірілді' }] },
  { id: 'family', name: 'Отбасы және Жеті ата', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true, lab: '3D-Шежіре ағашын құрастыру.', tools: [{ title: 'Жеті Ата 3D Шежіресі', fx: '7 атадан болашақ 7 ұрпаққа дейінгі жарық ағашы тұрғызылды' }] },
  { id: 'eco', name: 'Табиғат пен Эко-қорғау', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true, lab: 'Қордай табиғатының био-мониторингі.', tools: [{ title: 'Жер-Ана Био-Сенсоры', fx: 'Қордай ауданының өзендері мен ауа тазалығы сканерленуде' }, { title: 'Автономды Дрондар мен Спутниктік Сканер', fx: 'Эко-дрон маршруты іске қосылды' }] },
  { id: 'robotics', name: 'Инженерия және Робот', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Болашақ роботтарын 3D-кеңістікте құрастыру.', tools: [{ title: 'Физикалық Әлемге Шығу (Arduino / ESP32)', fx: 'Нақты робот датчиктерімен байланыс орнатылды' }, { title: 'Уақыт Сәулеті — 2100 Жылғы Эко-Қала', fx: 'Ұлы Дала үстіндегі ұшатын қала жобаланды' }] },
  { id: 'ai', name: 'ЖИ және Нейрожелі', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Жеке ЖИ-агентіңді оқыту зертханасы.', tools: [{ title: 'Жасанды Интеллект Ұстаханасы', fx: 'Жеке ЖИ-агентіңнің нейро-ядросы құрастырылуда' }, { title: 'Кванттық Код-Генератор', fx: 'Қазақ тіліндегі дауыстан тірі код синтезделді' }, { title: 'Нейро-Қорған — Киберқауіпсіздік', fx: 'Дипфейктерге қарсы қалқан қосылды' }] },
  { id: 'space', name: 'Ғарыш және Астро', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Байқоңырдан зымыран ұшыру симуляторы.', tools: [{ title: 'Ғарыштық Байланыс — Жұлдыздарға Сигнал', fx: 'Радиотелескоп пульсар сигналын ұстады' }, { title: 'Ғаламшарлық Экспедиция — Марсты Игеру', fx: 'Марс күмбезі мен оттегі генераторы іске қосылды' }] },
  { id: 'energy', name: 'Жасыл энергетика', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Термоядролық синтез және сутегі станциясы.', tools: [{ title: 'Ғылыми Тұжырымдама Реакторы', fx: 'Сутегі энергиясының жаңа формуласы дәлелденді' }] },
  { id: 'biotech', name: 'Биотех және Медицина', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Молекулалық құрылымдар симуляторы.', tools: [{ title: 'Био-Синтез — Молекулярлық 3D-Принтер', fx: 'Нано-робот молекуласы құрастырылды' }] },
  { id: 'business', name: 'Бизнес және Экономика', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Жамбыл облысының стартапын басқару.', tools: [{ title: 'Адал Биржа', fx: 'Этикалық стартап нарыққа шықты' }, { title: 'Көпөлшемді Парламент', fx: 'Цифрлық Қазақстан моделі теңестірілді' }] },
  { id: 'math', name: 'Математика және Логика', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Көпөлшемді геометрия алаңы.', tools: [{ title: 'Кванттық Код-Генератор', fx: 'Алгоритм 3D-логика текшесіне айналды' }] },
  { id: 'physics', name: 'Физика және Химия', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Жаңа материалдар синтезі.', tools: [{ title: 'Нано-Чип Архитекторы', fx: 'Атомдық тор қосылды • Асқын өткізгіш ток жүріп өтті' }, { title: 'Ғылыми Тұжырымдама Реакторы', fx: 'Олимпиадалық гипотеза модельденді' }] },
  { id: 'english', name: 'Ағылшын тілі', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Әлемдік ғылыми жобаларды қорғау.', tools: [{ title: 'Дауыстық Синтезатор — Жаһандық Саммит', fx: 'Халықаралық конференция режимі іске қосылды' }] },
  { id: 'sport', name: 'Ұлттық спорт', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false, lab: 'Дене қуаты және биомеханика.', tools: [{ title: 'Био-Резонанс', fx: 'Тыныс алу мен альфа-толқындар синхрондалды' }] }
];

const globalModules = [
  { title: 'Клон-Зертхана (Цифрлық Егіз)', fx: 'Болашақтағы Бас Архитектор бейнесімен байланыс орнатылды' },
  { title: 'Ой Күшімен Басқару — Био-Резонанс', fx: 'Альфа-толқындар мен домбыра резонансы • Зейін 3 есе артты' },
  { title: 'Нейро-Қолғап (Ауада Қимылмен Басқару)', fx: 'Қол қимылын оқу сенсоры белсенді' },
  { title: 'Кванттық Телепортация — Голо-Көпір', fx: 'Қордай мектебі мен Астана/Токио сыныптары арасында голо-көпір ашылды' },
  { title: 'Болашақ Патенті — Тірі Идеялар Банкі', fx: 'Өнертабысыңыз крипто-қолтаңбамен тіркелді' }
];

let passportId = localStorage.getItem('erudite_id');
if (!passportId) {
  passportId = 'BO-' + Math.floor(1000 + Math.random() * 9000) + '-' + Math.floor(1000 + Math.random() * 9000);
  localStorage.setItem('erudite_id', passportId);
}
document.getElementById('user-passport-badge').textContent = passportId;
document.getElementById('crystal-id-text').textContent = passportId;

let totalEnergy = parseInt(localStorage.getItem('erudite_energy') || '100', 10);
document.getElementById('energy-counter').textContent = totalEnergy;
let currentSubject = null;

const webContainer = document.getElementById('quantum-web');
const facetNodes = [];
subjects.forEach((sub, idx) => {
  const isInner = idx < 5;
  const radius = isInner ? 0.27 : 0.45;
  const count = isInner ? 5 : 10;
  const localIdx = isInner ? idx : idx - 5;
  const angle = (localIdx / count) * Math.PI * 2;
  const speed = isInner ? 0.0028 : -0.0016;
  const el = document.createElement('div');
  el.className = 'hex-facet ' + (sub.goldTint ? 'soft-gold-tint' : '');
  el.innerHTML = '<div class="facet-label">' + sub.name + '</div>';
  el.onclick = () => openSubject(sub);
  webContainer.appendChild(el);
  facetNodes.push({ el, radius, angle, speed });
});

function animateQuantumWeb() {
  const size = webContainer.offsetWidth;
  const center = size / 2;
  for (let i = 0; i < facetNodes.length; i++) {
    const node = facetNodes[i];
    node.angle += node.speed;
    node.el.style.left = (center + Math.cos(node.angle) * (size * node.radius)) + 'px';
    node.el.style.top = (center + Math.sin(node.angle) * (size * node.radius)) + 'px';
  }
  requestAnimationFrame(animateQuantumWeb);
}
animateQuantumWeb();

function enterUniverse() {
  if (navigator.vibrate) navigator.vibrate([35, 25, 60]);
  document.getElementById('portal-screen').classList.remove('active');
  document.getElementById('universe-screen').classList.add('active');
  const audio = document.getElementById('space-audio');
  if (audio) { audio.play().catch(() => {}); document.getElementById('audio-btn').textContent = '8D ДЫБЫС • ҚОСУЛЫ'; }
}

function toggleAudio() {
  const audio = document.getElementById('space-audio');
  const btn = document.getElementById('audio-btn');
  if (audio.paused) { audio.play().catch(() => {}); btn.textContent = '8D ДЫБЫС • ҚОСУЛЫ'; }
  else { audio.pause(); btn.textContent = '8D ДЫБЫС • ӨШІРУЛІ'; }
}

function openSubject(sub) {
  currentSubject = sub;
  document.getElementById('sub-category').textContent = sub.cat;
  document.getElementById('sub-title').textContent = sub.name;
  document.getElementById('lab-preview').textContent = sub.lab;
  document.getElementById('vr-mentor-text').textContent = 'Сәлем! «' + sub.name + '» әлеміне қош келдің. Сабақты аш немесе фото жүкте!';
  const drawer = document.getElementById('lessons-container');
  drawer.innerHTML = '<div class="fx-stage"><div class="fx-wave"></div><div class="fx-status-label" id="subject-fx-text">КВАНТТЫҚ ӨРІС ДАЙЫН</div></div>' +
    sub.tools.map((t, idx) => '<div class="cyan-glass-card" onclick="activateSpecialTool(' + idx + ')"><div class="card-head">⚡ ' + t.title + '</div><div class="card-desc">Іске қосу (+25 Энергия)</div></div>').join('');
  switchView('subject-view');
}

function activateSpecialTool(idx) {
  const tool = currentSubject.tools[idx];
  if (!tool) return;
  document.getElementById('subject-fx-text').textContent = tool.fx;
  document.getElementById('vr-mentor-text').textContent = '«' + tool.title + '» іске қосылды! ' + tool.fx;
  addEnergy(25, null);
}

function scanHomeworkPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  document.getElementById('vr-mentor-text').textContent = 'Фото қабылданды («' + file.name + '»). VR-сканер талдау жүргізуде...';
  setTimeout(() => {
    document.getElementById('vr-mentor-text').textContent = 'Талдау аяқталды! «' + currentSubject.name + '» бойынша шешу жолы дайын (+15 Энергия).';
    addEnergy(15, null);
  }, 1000);
}

const adminSelect = document.getElementById('admin-subject-select');
subjects.forEach(s => { const opt = document.createElement('option'); opt.value = s.id; opt.textContent = s.name; adminSelect.appendChild(opt); });

let tapCount = 0;
document.getElementById('secret-admin-trigger').onclick = () => {
  tapCount++;
  if (tapCount >= 3) { tapCount = 0; switchView('admin-view'); }
  setTimeout(() => { tapCount = 0; }, 1500);
};

function publishLesson() {
  const subId = adminSelect.value;
  const title = document.getElementById('admin-lesson-title').value.trim();
  const body = document.getElementById('admin-lesson-body').value.trim();
  if (!title || !body) return;
  const saved = JSON.parse(localStorage.getItem('erudite_lessons') || '{}');
  if (!saved[subId]) saved[subId] = [];
  saved[subId].push({ title, body });
  localStorage.setItem('erudite_lessons', JSON.stringify(saved));
  document.getElementById('admin-lesson-title').value = '';
  document.getElementById('admin-lesson-body').value = '';
  alert('Авторлық сабақ сәтті жарияланды!');
// 15 ПӘН ЖӘНЕ ОЛАРДЫҢ ІШІНДЕГІ АРНАЙЫ ФУНКЦИЯЛАР (18 МОДУЛЬ)
const subjects = [
  {
    id: 'history', name: 'Қазақстан тарихы', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true,
    lab: 'Ұлы Дала өркениеті мен тарихи оқиғалардың 3D-реконструкциясы.',
    tools: [
      { title: 'Нейро-Телепортация (Хроно-Портал)', fx: 'Уақыт кеңістігі ашылды • Керей мен Жәнібек ордасы 360°' },
      { title: 'Рухани Компас — Ар-Ұят Лабиринті', fx: 'Көшбасшылық пен әділдік матрицасы іске қосылды' }
    ]
  },
  {
    id: 'kazakh', name: 'Қазақ тілі мен шешендік', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true,
    lab: 'Билер сөзі мен шешендік өнердің дауыстық резонанс талдауы.',
    tools: [
      { title: 'Дауыстық Синтезатор — Әлем Тілдерінің Кванты', fx: 'Қазақ тілінен 4 әлемдік тілге өз дауысыңмен синхронды аударма' },
      { title: 'Күй мен Ғарыш Резонансы', fx: 'Голографиялық домбыра жиілігі жарық фракталдарына айналды' }
    ]
  },
  {
    id: 'religion', name: 'Дінтану және руханият', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true,
    lab: 'Рухани-адамгершілік құндылықтар мен мәдениеттер тарихы.',
    tools: [
      { title: 'Рухани Компас — Ар-Ұят Лабиринті', fx: 'Ішкі қуат пен рухани тепе-теңдік өрісі белсендірілді' }
    ]
  },
  {
    id: 'family', name: 'Отбасы және Жеті ата', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true,
    lab: 'Ұрпақтар сабақтастығы мен 3D-Шежіре ағашын құрастыру.',
    tools: [
      { title: 'Рухани Резонанс — Жеті Ата 3D Шежіресі', fx: '7 атадан болашақ 7 ұрпаққа дейінгі жарық ағашы тұрғызылды' }
    ]
  },
  {
    id: 'eco', name: 'Табиғат пен Эко-қорғау', cat: 'ҰЛТТЫҚ ТАМЫР', goldTint: true,
    lab: 'Қордай табиғаты мен Қазақстан экожүйесінің био-мониторингі.',
    tools: [
      { title: 'Жер-Ана Био-Сенсоры (Спутниктік бақылау)', fx: 'Қордай ауданының өзендері мен ауа тазалығы сканерленуде' },
      { title: 'Автономды Дрондар мен Спутниктік Сканер', fx: 'Эко-дрон маршруты мен лидар-карта іске қосылды' }
    ]
  },
  {
    id: 'robotics', name: 'Инженерия және Робот', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Болашақ роботтарының кинематикасын 3D-кеңістікте құрастыру.',
    tools: [
      { title: 'Физикалық Әлемге Шығу (Arduino / ESP32 Көпірі)', fx: 'Сонар толқыны • Нақты робот датчиктерімен байланыс орнатылды' },
      { title: 'Уақыт Сәулеті — 2100 Жылғы Эко-Қала', fx: 'Ұлы Дала үстіндегі ұшатын қала аэродинамикасы есептелді' }
    ]
  },
  {
    id: 'ai', name: 'ЖИ және Нейрожелі', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Нөлден өз жасанды интеллект агентіңді оқыту зертханасы.',
    tools: [
      { title: 'Жасанды Интеллект Ұстаханасы', fx: 'Жеке ЖИ-агентіңнің нейро-ядросы құрастырылуда' },
      { title: 'Кванттық Код-Генератор — Тірі Алгоритм', fx: 'Қазақ тіліндегі дауыстан тірі бағдарламалық код синтезделді' },
      { title: 'Нейро-Қорған — Киберқауіпсіздік Аренасы', fx: 'Дипфейк пен кибершабуылдарға қарсы қалқан қосылды' }
    ]
  },
  {
    id: 'space', name: 'Ғарыш және Астро', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Байқоңыр ғарыш айлағынан зымыран ұшыру және орбита есептеу.',
    tools: [
      { title: 'Ғарыштық Байланыс — Жұлдыздарға Сигнал', fx: 'Радиотелескоп пульсар сигналын ұстады • Ғарышқа сәлем жолданды' },
      { title: 'Ғаламшарлық Экспедиция — Марсты Игеру', fx: 'Марс күмбезі мен оттегі генераторы іске қосылды' }
    ]
  },
  {
    id: 'energy', name: 'Жасыл энергетика', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Термоядролық синтез және сутегі станциясын жобалау.',
    tools: [
      { title: 'Ғылыми Тұжырымдама Реакторы (Ашылулар Зертханасы)', fx: 'Сутегі энергиясының жаңа формуласы дәлелденді' }
    ]
  },
  {
    id: 'biotech', name: 'Биотех және Медицина', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Молекулалық құрылымдар мен болашақ медицинасы симуляторы.',
    tools: [
      { title: 'Био-Синтез — Молекулярлық 3D-Принтер', fx: 'Жасуша емдейтін нано-робот молекуласы құрастырылды' }
    ]
  },
  {
    id: 'business', name: 'Бизнес және Экономика', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Жамбыл облысының технологиялық стартапын басқару.',
    tools: [
      { title: 'Адал Биржа — Болашақ Экономикасы', fx: 'Этикалық стартап нарыққа шықты • Сенім индексі 100%' },
      { title: 'Көпөлшемді Парламент — Болашақ Үкіметі', fx: 'Цифрлық Қазақстанның экономикалық моделі теңестірілді' }
    ]
  },
  {
    id: 'math', name: 'Математика және Логика', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Көпөлшемді геометрия мен логикалық алгоритмдер алаңы.',
    tools: [
      { title: 'Кванттық Код-Генератор — Тірі Алгоритм', fx: 'Математикалық алгоритм 3D-логика текшесіне айналды' }
    ]
  },
  {
    id: 'physics', name: 'Физика және Химия', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Жаңа материалдар синтезі мен кванттық физика тәжірибелері.',
    tools: [
      { title: 'Нано-Чип және Жаңа Материалдар Архитекторы', fx: 'Атомдық тор қосылды • Асқын өткізгіш ток жүріп өтті' },
      { title: 'Ғылыми Тұжырымдама Реакторы', fx: 'Олимпиадалық ғылыми гипотеза сәтті модельденді' }
    ]
  },
  {
    id: 'english', name: 'Ағылшын тілі', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Әлемдік ғылыми жобаларды халықаралық деңгейде қорғау.',
    tools: [
      { title: 'Дауыстық Синтезатор — Жаһандық Саммит', fx: 'Халықаралық ғылыми конференция режимі іске қосылды' }
    ]
  },
  {
    id: 'sport', name: 'Ұлттық спорт', cat: 'БОЛАШАҚ ТЕХНОЛОГИЯСЫ', goldTint: false,
    lab: 'Дене қуаты, биомеханика және ұлттық ойындар стратегиясы.',
    tools: [
      { title: 'Био-Резонанс — Ақыл мен Дене Қуаты', fx: 'Тыныс алу мен альфа-толқындар синхрондалды' }
    ]
  }
];

// ПӘННЕН ТЫС 12 ЖАҺАНДЫҚ ФУНКЦИЯ (САНА КРИСТАЛЫ МЕН АРЕНАДА АШЫЛАДЫ)
const globalModules = [
  { title: 'Клон-Зертхана (Цифрлық Егіз)', fx: 'Болашақтағы Бас Архитектор бейнесімен байланыс орнатылды' },
  { title: 'Ой Күшімен Басқару — Био-Резонанс', fx: 'Альфа-толқындар мен домбыра резонансы • Зейін 3 есе артты' },
  { title: 'Нейро-Қолғап (Ауада Қимылмен Басқару)', fx: 'Камера арқылы қол қимылын оқу сенсоры белсенді' },
  { title: 'Кванттық Телепортация — Голо-Көпір', fx: 'Қордай мектебі мен Астана/Токио сыныптары арасында голо-көпір ашылды' },
  { title: 'Болашақ Патенті — Тірі Идеялар Банкі', fx: 'Өнертабысыңыз крипто-қолтаңбамен Ұлттық ғылыми қорға тіркелді' }
];

// КРИПТО-ПАСПОРТ BO-XXXX-XXXX
let passportId = localStorage.getItem('erudite_id');
if (!passportId) {
  passportId = `BO-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
  localStorage.setItem('erudite_id', passportId);
}
document.getElementById('user-passport-badge').textContent = passportId;
document.getElementById('crystal-id-text').textContent = passportId;

let totalEnergy = parseInt(localStorage.getItem('erudite_energy') || '100', 10);
document.getElementById('energy-counter').textContent = totalEnergy;

let currentSubject = null;

// ПОСТРОЕНИЕ КВАНТОВОЙ ПАУТИНЫ И 15 ГРАНЕЙ
const webContainer = document.getElementById('quantum-web');
const facetNodes = [];

subjects.forEach((sub, idx) => {
  const isInner = idx < 5;
  const radius = isInner ? 0.27 : 0.45;
  const count = isInner ? 5 : 10;
  const localIdx = isInner ? idx : idx - 5;
  const angle = (localIdx / count) * Math.PI * 2;
  const speed = isInner ? 0.0028 : -0.0016;

  const el = document.createElement('div');
  el.className = `hex-facet ${sub.goldTint ? 'soft-gold-tint' : ''}`;
  el.innerHTML = `<div class="facet-label">${sub.name}</div>`;
  el.onclick = () => openSubject(sub);
  webContainer.appendChild(el);

  facetNodes.push({ el, radius, angle, speed });
});

function animateQuantumWeb() {
  const size = webContainer.offsetWidth;
  const center = size / 2;
  for (let i = 0; i < facetNodes.length; i++) {
    const node = facetNodes[i];
    node.angle += node.speed;
    node.el.style.left = `${center + Math.cos(node.angle) * (size * node.radius)}px`;
    node.el.style.top = `${center + Math.sin(node.angle) * (size * node.radius)}px`;
  }
  requestAnimationFrame(animateQuantumWeb);
}
animateQuantumWeb();

// ПАРАЛЛАКС ОТ ГИРОСКОПА
window.addEventListener('deviceorientation', (e) => {
  if (e.beta && e.gamma) {
    const rx = Math.max(-16, Math.min(16, (e.beta - 45) * 0.3));
    const ry = Math.max(-16, Math.min(16, e.gamma * 0.3));
    webContainer.style.transform = `rotateX(${-rx}deg) rotateY(${ry}deg)`;
  }
});

// 8D АУДИО ПРОЦЕССОР В РЕАЛЬНОМ ВРЕМЕНИ
let audioCtx8D = null;
let panner8D = null;
let panAngle = 0;

function init8DEngine() {
  if (audioCtx8D) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  audioCtx8D = new AudioContext();
  const audioEl = document.getElementById('space-audio');
  if (audioEl) {
    try {
      const track = audioCtx8D.createMediaElementSource(audioEl);
      panner8D = audioCtx8D.createStereoPanner();
      track.connect(panner8D);
      panner8D.connect(audioCtx8D.destination);
      animate8DPan();
    } catch (e) {}
  }
}

function animate8DPan() {
  if (panner8D) {
    panAngle += 0.015;
    panner8D.pan.value = Math.sin(panAngle);
  }
  requestAnimationFrame(animate8DPan);
}

function playHoloVoicePulse() {
  init8DEngine();
  if (!audioCtx8D) return;
  if (audioCtx8D.state === 'suspended') audioCtx8D.resume();

  const osc = audioCtx8D.createOscillator();
  const gain = audioCtx8D.createGain();
  const pulsePan = audioCtx8D.createStereoPanner();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, audioCtx8D.currentTime);
  osc.frequency.exponentialRampToValueAtTime(680, audioCtx8D.currentTime + 0.35);
  pulsePan.pan.value = Math.sin(Date.now() * 0.005);

  gain.gain.setValueAtTime(0.08, audioCtx8D.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx8D.currentTime + 0.45);

  osc.connect(pulsePan);
  pulsePan.connect(gain);
  gain.connect(audioCtx8D.destination);

  osc.start();
  osc.stop(audioCtx8D.currentTime + 0.45);
}

function enterUniverse() {

