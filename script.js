// 1. Ambil Nama Tamu Otomatis dari URL (?to=Nama+Tamu)
const urlParams = new URLSearchParams(window.location.search);
const guestParam = urlParams.get('to');
if (guestParam) {
  document.getElementById('guest-name').textContent = guestParam;
  document.getElementById('sender-name').value = guestParam;
}

// 2. Buka Undangan & Autoplay Musik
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
    musicStatus.textContent = 'Our Vibe: On';
  }).catch(() => {
    musicIcon.classList.add('paused');
  });
});

// Toggle Play/Pause Musik
document.getElementById('music-toggle').addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicIcon.classList.add('paused');
    musicStatus.textContent = 'Our Vibe: Off';
  } else {
    bgMusic.play();
    musicIcon.classList.remove('paused');
    musicStatus.textContent = 'Our Vibe: On';
  }
  isPlaying = !isPlaying;
});

// 3. Countdown Timer menuju Minggu, 13 Desember 2026 (08:00 WIB)
const targetDate = new Date('December 13, 2026 08:00:00').getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById('countdown').innerHTML = "<h4>Hari Bahagia Telah Tiba! 🥂</h4>";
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

// 4. Fitur Copy Nomor Rekening
function copyText(elementId, btnElement) {
  const textToCopy = document.getElementById(elementId).innerText;
  navigator.clipboard.writeText(textToCopy).then(() => {
    const originalText = btnElement.innerHTML;
    btnElement.innerHTML = '<i class="ri-check-line"></i> Copied!';
    setTimeout(() => {
      btnElement.innerHTML = originalText;
    }, 2000);
  });
}

// 5. Handle Form RSVP & Tambah Ucapan ke Wishes Wall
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