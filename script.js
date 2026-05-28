// ===== ДАНІ АВТОМОБІЛІВ =====
const cars = [
  {
    brand: "BMW",
    model: "5 Series",
    year: 2023,
    price: 62000,
    mileage: "12 000",
    fuel: "Бензин",
    engine: "3.0 л / 333 к.с.",
    trans: "Автомат",
    color: "Чорний металік",
    img: "BMW 5 Series 2023.jpg",
    badge: "hot",
    desc: "Флагманський бізнес-седан з повним приводом xDrive, панорамним дахом та преміальною аудіосистемою Harman Kardon. Ідеальний стан, один власник."
  },
  {
    brand: "Mercedes-Benz",
    model: "E-Class",
    year: 2023,
    price: 71000,
    mileage: "8 500",
    fuel: "Дизель",
    engine: "2.0 л / 220 к.с.",
    trans: "Автомат",
    color: "Сріблястий",
    img: "mercedes-benz e-class 2023.jpg",
    badge: "new",
    desc: "Позашосяний варіант культового E-Class із пакетом AMG Line. Максимальна комплектація, підігрів всіх сидінь, камери 360°."
  },
  {
    brand: "Toyota",
    model: "Camry",
    year: 2024,
    price: 48000,
    mileage: "3 200",
    fuel: "Гібрид",
    engine: "2.5 л / 215 к.с.",
    trans: "Варіатор",
    color: "Білий перламутр",
    img: "Toyota Camry 2024.jpg",
    badge: "new",
    desc: "Новий Camry з гібридною системою 5-го покоління. Надзвичайно економічний — 4.5 л/100 км. Перший власник, заводська гарантія до 2027 року."
  },
  {
    brand: "Volkswagen",
    model: "Passat",
    year: 2022,
    price: 31000,
    mileage: "38 000",
    fuel: "Дизель",
    engine: "2.0 TDI / 150 к.с.",
    trans: "DSG",
    color: "Темно-синій",
    img: "Volkswagen Passat 2022.jpg",
    badge: "used",
    desc: "Надійний бізнес-седан у чудовому стані. Повне сервісне обслуговування у дилера VW, два комплекти коліс, парктронік."
  },
  {
    brand: "Audi",
    model: "A6",
    year: 2023,
    price: 67000,
    mileage: "15 000",
    fuel: "Бензин",
    engine: "2.0 TFSI / 245 к.с.",
    trans: "S-Tronic",
    color: "Сірий металік",
    img: "Audi A6 2023.jpg",
    badge: "hot",
    desc: "Спортивна версія A6 S-Line з динамічним шасі. Матриксові фари, цифрова панель Virtual Cockpit, підключення Apple CarPlay / Android Auto."
  },
  {
    brand: "Skoda",
    model: "Octavia",
    year: 2022,
    price: 24000,
    mileage: "42 000",
    fuel: "Бензин",
    engine: "1.5 TSI / 150 к.с.",
    trans: "DSG",
    color: "Зелений",
    img: "Skoda Octavia 2022.jpg",
    badge: "used",
    desc: "Найпрактичніший автомобіль у своєму класі. Великий багажник 640 л, відмінна прохідність, повна сервісна книжка."
  },
  {
    brand: "BMW",
    model: "3 Series",
    year: 2022,
    price: 44000,
    mileage: "28 000",
    fuel: "Бензин",
    engine: "2.0 л / 184 к.с.",
    trans: "Автомат",
    color: "Білий",
    img: "BMW 3 Series 2022.jpg",
    badge: "used",
    desc: "Спортивний седан з ідеальним балансом між комфортом і динамікою. Пакет Sport Line, підігрів керма та сидінь."
  },
  {
    brand: "Mercedes-Benz",
    model: "C-Class",
    year: 2024,
    price: 58000,
    mileage: "1 200",
    fuel: "Гібрид",
    engine: "1.5 л plug-in / 313 к.с.",
    trans: "Автомат",
    color: "Червоний",
    img: "Mercedes-Benz C-Class 2024.png",
    badge: "new",
    desc: "Новинка 2024 року — C-Class у версії плагін-гібрид. Запас ходу на електриці 80 км. Ексклюзивна комплектація AMG Line Plus."
  },
  {
    brand: "Toyota",
    model: "RAV4",
    year: 2023,
    price: 39000,
    mileage: "22 000",
    fuel: "Гібрид",
    engine: "2.5 л / 222 к.с.",
    trans: "CVT",
    color: "Чорний",
    img: "Toyota RAV4 2023.JPG",
    badge: "used",
    desc: "Позашляховик з повним приводом та гібридним двигуном. Ідеальний для міста та бездоріжжя. Комплектація Luxury з шкіряним салоном."
  },
  {
    brand: "Volkswagen",
    model: "Arteon",
    year: 2023,
    price: 49000,
    mileage: "11 000",
    fuel: "Бензин",
    engine: "2.0 TSI / 272 к.с.",
    trans: "DSG",
    color: "Темно-зелений",
    img: "Volkswagen Arteon 2023.jpeg",
    badge: "hot",
    desc: "Флагманська модель VW — ліфтбек з неймовірним дизайном та характеристиками спорткару. IQ.Light LED матрикс, панорамний дах."
  },
  {
    brand: "Audi",
    model: "Q5",
    year: 2022,
    price: 53000,
    mileage: "31 000",
    fuel: "Дизель",
    engine: "2.0 TDI / 204 к.с.",
    trans: "Quattro",
    color: "Бронзовий",
    img: "Audi Q5 2022.jpg",
    badge: "used",
    desc: "Найпозня версія SUV Audi з повним приводом quattro. Комплектація S-Line, пневмопідвіска, масажні сидіння."
  },
  {
    brand: "Skoda",
    model: "Superb",
    year: 2023,
    price: 36000,
    mileage: "19 000",
    fuel: "Дизель",
    engine: "2.0 TDI / 190 к.с.",
    trans: "DSG",
    color: "Сірий",
    img: "Skoda Superb 2023.jpg",
    badge: "used",
    desc: "Найпросторіший седан у своєму класі — багажник 625 л, простір для ніг ззаду як в представницькому авто. Комплектація Laurin & Klement."
  }
];

// ===== СТАН =====
let filteredCars = [...cars];
let currentModalCar = null;

// ===== ДОПОМІЖНІ ФУНКЦІЇ =====
function formatPrice(price) {
  return '$' + price.toLocaleString('en-US');
}

function getBadgeLabel(badge) {
  const labels = { new: 'Новий', hot: 'Хіт', used: 'Б/У' };
  return labels[badge] || badge;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ===== РЕНДЕР КАРТОК =====
function renderCards(list) {
  const grid = document.getElementById('cars-grid');
  const countEl = document.getElementById('count');

  countEl.textContent = list.length;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p>Нічого не знайдено</p>
        <small>Спробуйте змінити параметри пошуку</small>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((car, index) => {
    const originalIndex = cars.indexOf(car);
    return `
      <article
        class="car-card"
        onclick="openModal(${originalIndex})"
        style="animation-delay: ${index * 0.06}s"
        role="button"
        tabindex="0"
        aria-label="${car.brand} ${car.model} ${car.year}, ${formatPrice(car.price)}"
        onkeydown="if(event.key==='Enter') openModal(${originalIndex})"
      >
        <div class="card-img">
          <img src="${car.img}" alt="${car.brand} ${car.model}" style="width: 100%; height: 100%; object-fit: cover;">
          <div class="card-overlay">
            <button class="card-overlay-btn">Детальніше</button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-brand">${car.brand}</div>
          <div class="card-name">${car.model} ${car.year}</div>
          <div class="card-specs">
            <span class="spec-item">${car.engine}</span>
            <span class="spec-dot" aria-hidden="true"></span>
            <span class="spec-item">${car.fuel}</span>
            <span class="spec-dot" aria-hidden="true"></span>
            <span class="spec-item">${car.mileage} км</span>
          </div>
          <div class="card-footer">
            <div class="card-price">${formatPrice(car.price)}</div>
            <div class="card-badge badge-${car.badge}">${getBadgeLabel(car.badge)}</div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ===== ФІЛЬТРАЦІЯ =====
function applyFilters() {
  const brand = document.getElementById('f-brand').value;
  const year  = parseInt(document.getElementById('f-year').value)  || 0;
  const price = parseInt(document.getElementById('f-price').value) || Infinity;
  const fuel  = document.getElementById('f-fuel').value;

  filteredCars = cars.filter(car =>
    (!brand || car.brand === brand) &&
    (car.year >= year) &&
    (car.price <= price) &&
    (!fuel || car.fuel === fuel)
  );

  renderCards(filteredCars);
}

function resetFilters() {
  ['f-brand', 'f-year', 'f-price', 'f-fuel'].forEach(id => {
    document.getElementById(id).value = '';
  });
  filteredCars = [...cars];
  renderCards(filteredCars);
}

// ===== МОДАЛЬНЕ ВІКНО =====
function openModal(index) {
  const car = cars[index];
  currentModalCar = car;

  document.getElementById('m-img').innerHTML = `<img src="${car.img}" alt="${car.brand} ${car.model}" style="width: 100%; height: 100%; object-fit: cover;">`;
  document.getElementById('m-brand').textContent = car.brand;
  document.getElementById('modal-title-el').textContent = `${car.model} ${car.year}`;
  document.getElementById('m-desc').textContent = car.desc;
  document.getElementById('m-price').textContent = formatPrice(car.price);
  document.getElementById('m-credit').textContent = formatPrice(Math.round(car.price / 60)) + '/міс';

  const specs = [
    ['Рік',     car.year],
    ['Пробіг',  car.mileage + ' км'],
    ['Двигун',  car.engine],
    ['КПП',     car.trans],
    ['Паливо',  car.fuel],
    ['Колір',   car.color],
  ];

  document.getElementById('m-specs').innerHTML = specs.map(([key, val]) => `
    <div class="modal-spec">
      <div class="spec-k">${key}</div>
      <div class="spec-v">${val}</div>
    </div>
  `).join('');

  const modal = document.getElementById('modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    document.querySelector('.modal-close').focus();
  }, 100);
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

// Закрити при кліку на фон
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Закрити при натисканні Escape
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// ===== ЗАПИС НА ТЕСТ-ДРАЙВ З МОДАЛЬНОГО ВІКНА =====
function bookFromModal() {
  closeModal();

  if (currentModalCar) {
    const select = document.getElementById('td-car');
    const targetText = `${currentModalCar.brand} ${currentModalCar.model}`;
    
    for (const option of select.options) {
      if (option.text.toLowerCase().includes(currentModalCar.model.toLowerCase())) {
        select.value = option.value || option.text;
        break;
      }
    }
  }

  setTimeout(() => {
    scrollToSection('testdrive');
  }, 300);
}

// ===== ФОРМА ТЕСТ-ДРАЙВУ =====
function submitForm() {
  const name  = document.getElementById('td-name').value.trim();
  const phone = document.getElementById('td-phone').value.trim();
  const car   = document.getElementById('td-car').value;
  const date  = document.getElementById('td-date').value;
  const time  = document.getElementById('td-time').value;

  if (!name) {
    alert("Будь ласка, введіть ваше ім'я");
    document.getElementById('td-name').focus();
    return;
  }
  if (!phone) {
    alert('Будь ласка, введіть номер телефону');
    document.getElementById('td-phone').focus();
    return;
  }
  if (!car) {
    alert('Будь ласка, оберіть автомобіль');
    document.getElementById('td-car').focus();
    return;
  }
  if (!date) {
    alert('Будь ласка, оберіть дату');
    document.getElementById('td-date').focus();
    return;
  }
  if (!time) {
    alert('Будь ласка, оберіть час');
    document.getElementById('td-time').focus();
    return;
  }

  const submitBtn = document.getElementById('td-submit');
  const successMsg = document.getElementById('success-msg');

  submitBtn.textContent = 'Заявку надіслано ✓';
  submitBtn.style.background = '#1a4a1a';
  submitBtn.style.color = '#6dcc6d';
  submitBtn.disabled = true;
  successMsg.style.display = 'block';

  successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===== МОБІЛЬНЕ МЕНЮ =====
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('open');
}

document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobile-menu');
  const burger = document.getElementById('burger');
  if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// ===== STICKY NAV ЕФЕКТ =====
window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ===== ІНІЦІАЛІЗАЦІЯ =====
document.addEventListener('DOMContentLoaded', function() {
  // Спочатку рендеримо повний список без фільтрації
  renderCards(cars);

  const today = new Date().toISOString().split('T')[0];
  document.getElementById('td-date').min = today;
});