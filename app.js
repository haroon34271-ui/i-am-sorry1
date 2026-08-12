/* =========================================================
   BUBU & DUDU SORRY WEBSITE — app.js
   ========================================================= */

// ── Typewriter Letter ──────────────────────────────────────
const apologyText = `My dearest Bubu, I am so deeply sorry for what I did. You are my favourite person, my warm home, my everything. I was wrong. You were right. And I would do anything to see you smile again. I promise to be better, to love you harder, and to always choose us. Please forgive your Dudu? 🌸`;

let typingIndex = 0;
let typingStarted = false;

function startTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el || typingStarted) return;
  typingStarted = true;
  typingIndex = 0;
  el.textContent = '';
  function type() {
    if (typingIndex < apologyText.length) {
      el.textContent += apologyText[typingIndex];
      typingIndex++;
      setTimeout(type, 38);
    }
  }
  type();
}

// ── Scroll Reveal ──────────────────────────────────────────
function setupScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Start typewriter when apology section is visible
        if (entry.target.closest('#scene-beg')) startTypewriter();
        // Trigger heart burst when hug section is visible
        if (entry.target.closest('#scene-hug') && !heartBurstDone) {
          setTimeout(spawnHugHearts, 400);
        }
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));
}

// ── Particles Background ───────────────────────────────────
function spawnParticles() {
  const container = document.getElementById('particles-container');
  const colors = ['#e879a0', '#c084fc', '#f9a8d4', '#fbbf24', '#fbcfe8', '#ddd6fe'];
  const emojis = ['💕', '🌸', '✨', '💗', '🌷', '⭐', '💫'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    const isEmoji = Math.random() < 0.3;
    if (isEmoji) {
      p.classList.add('particle');
      p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      p.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;
      p.style.background = 'none';
    } else {
      p.classList.add('particle');
      const size = 3 + Math.random() * 6;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.boxShadow = `0 0 ${size * 2}px ${colors[Math.floor(Math.random() * colors.length)]}`;
    }
    p.style.left = Math.random() * 100 + 'vw';
    p.style.setProperty('--drift', `${(Math.random() - 0.5) * 200}px`);
    const dur = 8 + Math.random() * 15;
    const delay = Math.random() * 15;
    p.style.animation = `particleDrift ${dur}s ${delay}s linear infinite`;
    container.appendChild(p);
  }
}

// ── Hug Hearts Burst ───────────────────────────────────────
let heartBurstDone = false;
function spawnHugHearts() {
  if (heartBurstDone) return;
  heartBurstDone = true;
  const container = document.getElementById('hug-hearts');
  const heartEmojis = ['💕', '💗', '💖', '💝', '❤️', '🩷', '💓', '💞'];
  for (let i = 0; i < 16; i++) {
    const h = document.createElement('span');
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.cssText = `
      position: absolute;
      font-size: ${1 + Math.random() * 1.5}rem;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: heartPop ${2 + Math.random() * 2}s ${Math.random() * 1.5}s ease-out forwards;
      opacity: 0;
    `;
    container.appendChild(h);
  }
}

// ── Promise Voucher Redeem ─────────────────────────────────
function redeemVoucher(card) {
  if (card.classList.contains('redeemed')) return;
  card.classList.add('redeemed');
  spawnMiniConfetti(card);
}

function spawnMiniConfetti(target) {
  const rect = target.getBoundingClientRect();
  const emojis = ['💕', '✨', '🌸', '🎉', '💗'];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.cssText = `
      position: fixed;
      z-index: 9998;
      font-size: 1.5rem;
      left: ${rect.left + rect.width / 2}px;
      top: ${rect.top + rect.height / 2}px;
      pointer-events: none;
      animation: miniPop 1.2s ${i * 0.08}s ease-out forwards;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }
}

// ── Runaway "No" Button ────────────────────────────────────
let noClickCount = 0;
const noMessages = [
  "Nope! 😤",
  "Still no... 🙅",
  "Catch me first! 😆",
  "Dudu is too cute to say no to... 🥺",
  "Hmm... maybe? 🤔",
  "Getting warmer... 🌸",
  "Okay fine... 💕",
];
const noCounterMessages = [
  "Bubu can't resist forever... 🥺",
  "Dudu's puppy eyes intensify... 👀",
  "The hug is getting closer! 🤗",
  "Bubu's heart is melting... 💗",
  "Resistance is futile against Dudu! 🐻",
  "Bubu secretly wants to say yes... 💕",
  "Ok ok ok click YES now! 🌸",
];

function runAwayNo(e) {
  const btn = document.getElementById('btn-no');
  const forgiveSection = document.getElementById('forgive');
  const sectionRect = forgiveSection.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();

  // Calculate new position that avoids mouse
  const mx = e.clientX - sectionRect.left;
  const my = e.clientY - sectionRect.top;
  const bx = btnRect.left - sectionRect.left + btnRect.width / 2;
  const by = btnRect.top - sectionRect.top + btnRect.height / 2;

  const dx = bx - mx;
  const dy = by - my;
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;

  const flyDist = 180 + Math.random() * 80;
  let nx = bx + (dx / dist) * flyDist;
  let ny = by + (dy / dist) * flyDist;

  // Clamp within forgive section
  const maxX = forgiveSection.offsetWidth - btnRect.width;
  const maxY = forgiveSection.offsetHeight - btnRect.height;
  nx = Math.max(0, Math.min(nx, maxX));
  ny = Math.max(0, Math.min(ny, maxY));

  btn.style.position = 'absolute';
  btn.style.left = nx + 'px';
  btn.style.top = ny + 'px';
  btn.style.transform = `rotate(${(Math.random() - 0.5) * 30}deg)`;

  noClickCount++;
  const noText = document.getElementById('no-text');
  noText.textContent = noMessages[Math.min(noClickCount, noMessages.length - 1)];

  const counter = document.getElementById('no-counter');
  counter.textContent = noCounterMessages[Math.min(noClickCount - 1, noCounterMessages.length - 1)];

  // After many tries, morph to yes
  if (noClickCount >= 6) {
    setTimeout(() => {
      btn.style.display = 'none';
      handleYes();
    }, 300);
  }
}

// ── Handle Yes ─────────────────────────────────────────────
function handleYes() {
  const modal = document.getElementById('forgiven-modal');
  modal.classList.add('active');
  launchConfetti();
  playSuccessChime();
}

function closeModal() {
  document.getElementById('forgiven-modal').classList.remove('active');
}

// ── Confetti Explosion ─────────────────────────────────────
function launchConfetti() {
  const container = document.getElementById('modal-confetti');
  const items = ['💕', '🎉', '✨', '🌸', '💗', '🎊', '💖', '🌷', '⭐', '🩷'];
  for (let i = 0; i < 40; i++) {
    const el = document.createElement('span');
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.cssText = `
      position: absolute;
      font-size: ${1 + Math.random() * 1.5}rem;
      left: ${Math.random() * 100}%;
      top: -2rem;
      animation: confettiFall ${2 + Math.random() * 3}s ${Math.random() * 2}s linear forwards;
      opacity: 0;
    `;
    container.appendChild(el);
  }
}

// ── Web Audio — Gentle Melody ──────────────────────────────
let audioCtx = null;
let audioPlaying = false;
let audioNodes = [];
const audioBtn = document.getElementById('audio-toggle');

const melody = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25]; // C4-C5 scale
let melodyInterval = null;
let melodyIndex = 0;

function toggleAudio() {
  if (!audioPlaying) {
    startAudio();
  } else {
    stopAudio();
  }
}

function startAudio() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  audioPlaying = true;
  audioBtn.classList.add('playing');
  audioBtn.textContent = '🎵';

  // Play gentle piano-like notes
  const seq = [0, 4, 7, 4, 2, 5, 9, 5, 0, 4, 7, 11, 9, 5, 4, 0]; // chord notes (semitones from C)
  let step = 0;
  const baseFreq = 220; // A3

  function playNote() {
    if (!audioPlaying || !audioCtx) return;
    const note = baseFreq * Math.pow(2, seq[step] / 12);
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.value = 1200;

    osc.type = 'triangle';
    osc.frequency.value = note;
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    osc.start(now);
    osc.stop(now + 1.5);
    audioNodes.push({ osc, gain: gainNode });

    step = (step + 1) % seq.length;
    melodyInterval = setTimeout(playNote, 600);
  }

  playNote();
}

function stopAudio() {
  audioPlaying = false;
  audioBtn.classList.remove('playing');
  audioBtn.textContent = '🎵';
  if (melodyInterval) clearTimeout(melodyInterval);
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
  audioNodes = [];
}

function playSuccessChime() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const notes = [523.25, 659.25, 783.99, 1046.50];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(ctx.destination);
    const t = ctx.currentTime + i * 0.15;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
    osc.start(t);
    osc.stop(t + 0.8);
  });
}

audioBtn.addEventListener('click', toggleAudio);

// ── Keyframe injection ─────────────────────────────────────
function injectKeyframes() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes heartPop {
      0%   { transform: translateY(0) scale(0); opacity: 0; }
      20%  { opacity: 1; }
      100% { transform: translateY(-80px) scale(1.5); opacity: 0; }
    }
    @keyframes miniPop {
      0%   { transform: translate(0,0) scale(0) rotate(0deg); opacity: 1; }
      100% { transform: translate(${() => (Math.random()-0.5)*200}px, -120px) scale(1) rotate(${() => Math.random()*360}deg); opacity: 0; }
    }
    @keyframes confettiFall {
      0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(400px) rotate(720deg); opacity: 0; }
    }
  `;
  // Override miniPop with proper random values per element
  document.head.appendChild(style);
}

// ── Hero character swap on scroll ─────────────────────────
function setupHeroSwap() {
  const heroImg = document.getElementById('hero-char-img');
  let swapped = false;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100 && !swapped) {
      // just a subtle parallax effect
      heroImg.style.transform = `translateY(${window.scrollY * 0.1}px)`;
    }
  });
}

// ── Running animation sync ─────────────────────────────────
function setupRunAnimation() {
  const runSection = document.getElementById('scene-run');
  const runDudu = document.querySelector('.run-dudu');
  const runBubu = document.querySelector('.run-bubu');
  if (!runDudu || !runBubu) return;
}

// ── Init ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  injectKeyframes();
  spawnParticles();
  setupScrollReveal();
  setupHeroSwap();
  setupRunAnimation();

  // Close modal on overlay click
  document.getElementById('forgiven-modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
});
