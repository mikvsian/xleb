// 1. Принудительный запуск видео hero.mp4 во всех браузерах
document.addEventListener('DOMContentLoaded', () => {
  const heroVideo = document.getElementById('hero-video');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.playsInline = true;
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Если браузер заблокировал автоплей — запустим при первом касании/клике
        const unlockVideo = () => {
          heroVideo.play();
          document.removeEventListener('touchstart', unlockVideo);
          document.removeEventListener('click', unlockVideo);
        };
        document.addEventListener('touchstart', unlockVideo, { once: true });
        document.addEventListener('click', unlockVideo, { once: true });
      });
    }
  }
});

// 2. Плавное появление и исчезновение ВСЕХ элементов при скролле (кроме огня)
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -30px 0px',
  threshold: 0.06
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    } else {
      entry.target.classList.remove('is-visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal-el').forEach(el => {
  revealObserver.observe(el);
});

// 3. Переход ко второму экрану по клику на любую кнопку категории
function goToSecondScreen(categoryName) {
  const titleEl = document.getElementById('second-screen-title');
  const targetEl = document.getElementById('second-screen');
  titleEl.textContent = categoryName;
  targetEl.scrollIntoView({ behavior: 'smooth' });
}

// 4. Демо-добавление в корзину
let totalSum = 0;
let totalCount = 0;

function addDemoItem(name, price) {
  totalSum += price;
  totalCount += 1;
  document.getElementById('cart-status').textContent = `В заказе: ${totalCount} поз.`;
  document.getElementById('cart-total').textContent = `${totalSum} ₽ →`;
  if (navigator.vibrate) {
    navigator.vibrate(15);
  }
}

// 5. Управление модальным окном
function openDemoModal(title, text) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-text').innerText = text;
  document.getElementById('demo-modal').classList.add('open');
}

function closeDemoModal() {
  document.getElementById('demo-modal').classList.remove('open');
}
