// ---------- menu button (phones) ----------
const menuBtn = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', function () {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () { nav.classList.remove('open'); });
});

// ---------- dark mode (saved in the browser) ----------
const themeBtn = document.getElementById('theme-toggle');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}
let theme = 'light';
try { theme = localStorage.getItem('theme') || 'light'; } catch (e) {}
applyTheme(theme);
themeBtn.addEventListener('click', function () {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('theme', theme); } catch (e) {}
});

// ---------- switching between the two pages ----------
// Each nav link points to a section. We show the page that holds that section.
const pages = document.querySelectorAll('.page');
const links = document.querySelectorAll('nav a[href^="#"]');
function showPage() {
  const hash = location.hash || '#home';
  const target = document.querySelector(hash);
  if (!target) return;
  const page = target.closest('.page');
  pages.forEach(function (p) { p.hidden = (p !== page); });
  links.forEach(function (l) {
    l.classList.toggle('active', l.getAttribute('href') === hash);
  });
  target.scrollIntoView();
}
window.addEventListener('hashchange', showPage);
showPage();

// ---------- likes and dislikes filter ----------
const filters = document.getElementById('filters');
if (filters) {
  const buttons = filters.querySelectorAll('.chip');
  const items = document.querySelectorAll('#list li');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      items.forEach(function (item) {
        item.hidden = !(btn.dataset.filter === 'all' || item.dataset.type === btn.dataset.filter);
      });
    });
  });
}

// ---------- contact form check  ----------
const form = document.getElementById('contact-form');
if (form) {
  const rules = {
    name: function (v) { return v.trim().length >= 2 || 'Please enter your name.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.'; },
    message: function (v) { return v.trim().length >= 10 || 'Write at least 10 characters.'; }
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let ok = true;
    for (const id in rules) {
      const input = document.getElementById(id);
      const result = rules[id](input.value);
      document.getElementById(id + '-error').textContent = result === true ? '' : result;
      input.classList.toggle('invalid', result !== true);
      if (result !== true) ok = false;
    }
    document.getElementById('form-status').textContent = ok ? 'Thank you for your message!' : '';
    if (ok) form.reset();
  });
}
