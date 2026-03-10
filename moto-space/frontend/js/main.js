// ============================================
// MOTO SPACE — Main JavaScript
// ============================================

// ---- Custom Cursor ----
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animCursor() {
  cursor.style.left = mx - 6 + 'px';
  cursor.style.top = my - 6 + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx - 18 + 'px';
  ring.style.top = ry - 18 + 'px';
  requestAnimationFrame(animCursor);
})();

// ---- Scroll Reveal ----
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(r => obs.observe(r));

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '70px';
    navLinks.style.right = '2rem';
    navLinks.style.background = 'rgba(10,10,10,0.97)';
    navLinks.style.padding = '1.5rem';
    navLinks.style.gap = '1.5rem';
    navLinks.style.borderLeft = '2px solid #E81F1F';
  });
}

// ---- Email Subscribe ----
const subscribeBtn = document.getElementById('subscribeBtn');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

if (subscribeBtn) {
  subscribeBtn.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    if (!email || !email.includes('@')) {
      formMessage.textContent = '⚠️ Please enter a valid email.';
      formMessage.style.color = '#E81F1F';
      return;
    }
    subscribeBtn.textContent = 'Sending...';
    subscribeBtn.disabled = true;

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        formMessage.textContent = '🏍️ Welcome to the tribe! Check your inbox.';
        formMessage.style.color = '#FF6B00';
        emailInput.value = '';
      } else {
        formMessage.textContent = data.message || 'Something went wrong. Try again.';
        formMessage.style.color = '#E81F1F';
      }
    } catch (err) {
      formMessage.textContent = '❌ Server error. Try again later.';
      formMessage.style.color = '#E81F1F';
    }

    subscribeBtn.textContent = 'Subscribe';
    subscribeBtn.disabled = false;
  });
}
