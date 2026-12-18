// 1. Nama Tamu Otomatis dari URL (?to=Nama+Tamu)
const urlParams = new URLSearchParams(window.location.search);
const guestParam = urlParams.get('to');
if (guestParam) {
  document.getElementById('guest-name').textContent = guestParam;
  document.getElementById('sender-name').value = guestParam;
}

// 2. Buka Undangan & Play Musik
const openBtn = document.getElementById('open-invite-btn');
const coverOverlay = document.getElementById('cover-overlay');
const mainContent = document.getElementById('main-content');
const bgMusic = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
const musicStatus = document.getElementById('music-status');
let isPlaying = false;

openBtn.addEventListener('click', () => {
  coverOverlay.classList.add('slide-up');
  mainContent.classList.remove('hidden');

  bgMusic.play().then(() => {
    isPlaying = true;
    musicIcon.classList.remove('paused');
    musicStatus.textContent = 'Music: On';
  }).catch(() => {
    musicIcon.classList.add('paused');
  });
});

document.getElementById('music-toggle').addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicIcon.classList.add('paused');
    musicStatus.textContent = 'Music: Off';
  } else {
    bgMusic.play().then(() => {
      musicIcon.classList.remove('paused');
      musicStatus.textContent = 'Music: On';
    }).catch(() => {});
  }
  isPlaying = !isPlaying;
});

// 3. Countdown ke Minggu, 20 Desember 2026 pukul 10:00 WIB
const targetDate = new Date('December 20, 2026 10:00:00').getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById('countdown').innerHTML = "<h4>Hari Bahagia Telah Tiba!</h4>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}, 1000);

// 4. Form RSVP & Ucapan
const rsvpForm = document.getElementById('rsvp-form');
const wishesList = document.getElementById('wishes-list');

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('sender-name').value;
  const attendance = document.getElementById('attendance').value;
  const wish = document.getElementById('wish-text').value;

  const newWish = document.createElement('div');
  newWish.classList.add('wish-item');
  newWish.innerHTML = `
    <div class="wish-header">
      <strong>${escapeHTML(name)}</strong>
      <span class="status-pill">${escapeHTML(attendance)}</span>
    </div>
    <p>${escapeHTML(wish)}</p>
  `;

  wishesList.prepend(newWish);
  rsvpForm.reset();
});

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag]));
}

// 5. Scroll Reveal Effect & Progress Bar
const progressWrap = document.createElement('div');
progressWrap.className = 'scroll-progress';
progressWrap.innerHTML = '<div class="scroll-progress-bar" id="scroll-bar"></div>';
document.body.appendChild(progressWrap);

const scrollBar = document.getElementById('scroll-bar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollBar.style.width = `${scrollPercent}%`;
});

const revealTargets = document.querySelectorAll('.bento-card, .gold-divider, .gallery-item');
revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.14,
  rootMargin: '0px 0px -30px 0px'
});

// Jalankan observer setelah tombol "Buka Undangan" diklik
openBtn.addEventListener('click', () => {
  setTimeout(() => {
    revealTargets.forEach((el) => revealObserver.observe(el));
  }, 150);
});

// 6. Efek Kelopak Mawar & Sparkle Emas Berjatuhan
const fallingLayer = document.createElement('div');
fallingLayer.className = 'falling-layer';
fallingLayer.setAttribute('aria-hidden', 'true');
document.body.appendChild(fallingLayer);

function spawnFallingEffects() {
  const colors = ['maroon', 'crimson', 'blush'];

  // 14 kelopak mawar
  for (let i = 0; i < 14; i++) {
    const petal = document.createElement('span');
    const size = 9 + Math.random() * 9;
    const sway = (Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 35);

    petal.className = `falling-petal ${colors[i % colors.length]}`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.25}px`;
    petal.style.setProperty('--sway', `${sway}px`);
    petal.style.animationDuration = `${8 + Math.random() * 7}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;

    fallingLayer.appendChild(petal);
  }

  // 10 kilauan emas (✦)
  for (let i = 0; i < 10; i++) {
    const sparkle = document.createElement('span');
    const sway = (Math.random() > 0.5 ? 1 : -1) * (15 + Math.random() * 25);

    sparkle.className = 'falling-sparkle';
    sparkle.textContent = i % 2 === 0 ? '✦' : '•';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.fontSize = `${7 + Math.random() * 6}px`;
    sparkle.style.setProperty('--sway', `${sway}px`);
    sparkle.style.animationDuration = `${9 + Math.random() * 8}s`;
    sparkle.style.animationDelay = `${Math.random() * 10}s`;

    fallingLayer.appendChild(sparkle);
  }
}

spawnFallingEffects();