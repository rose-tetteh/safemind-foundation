/* ============================================================
   SafeMind Foundation — main.js
   Events, scroll animations, sticky nav, mobile menu, dynamic year
   ============================================================ */

// ─── Dynamic Footer Year ──────────────────────────────────
document.getElementById('footer-year').textContent = new Date().getFullYear();

// ─── Events (data in events.js) ───────────────────────────
// Rendered before the scroll-reveal observer below so new cards fade in too.
const WHATSAPP_URL = 'https://whatsapp.com/channel/0029Vb6fRbMLtOj4JRlnNE2s';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function parseDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`;
}

function formatWhen(ev, opts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) {
  const date = ev.dateLabel || parseDate(ev.date).toLocaleDateString('en-GB', opts);
  return ev.time ? `${date} · ${formatTime(ev.time)}` : date;
}

function countdown(days) {
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
}

// Ghana is on GMT all year, so local event times are written as UTC
function downloadIcs(ev) {
  const [y, mo, d] = ev.date.split('-');
  const [h, mi] = ev.time.split(':').map(Number);
  const pad = (n) => String(n).padStart(2, '0');
  const end = h * 60 + mi + 90;
  const esc = (s) => String(s || '').replace(/[\\,;]/g, (c) => '\\' + c);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SafeMind Foundation//Events//EN',
    'BEGIN:VEVENT',
    `UID:${ev.date}-${ev.title.replace(/\W+/g, '-').toLowerCase()}@safemindfoundation.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${y}${mo}${d}T${pad(h)}${pad(mi)}00Z`,
    `DTEND:${y}${mo}${d}T${pad(Math.floor(end / 60))}${pad(end % 60)}00Z`,
    `SUMMARY:${esc(ev.title)}`,
    `DESCRIPTION:${esc(ev.summary)}`,
    `LOCATION:${esc(ev.place)}`,
    ev.link ? `URL:${ev.link}` : '',
    'END:VEVENT', 'END:VCALENDAR',
  ].filter(Boolean).join('\r\n');
  const a = el('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `${ev.title.split(':')[0].trim()}.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
}

// Flyer / excerpt viewer
const viewer = document.getElementById('event-viewer');
const viewerImg = document.getElementById('event-viewer-img');
let viewing = { ev: null, index: 0 };

function showImage(index) {
  const { ev } = viewing;
  viewing.index = (index + ev.images.length) % ev.images.length;
  const image = ev.images[viewing.index];
  viewerImg.src = image.src;
  viewerImg.alt = image.alt;
  document.getElementById('event-viewer-title').textContent = `${ev.title} — ${image.label}`;
  document.getElementById('event-viewer-count').textContent = `${viewing.index + 1} / ${ev.images.length}`;
  viewer.querySelector('.event-viewer-nav').hidden = ev.images.length < 2;
}

function openViewer(ev, index = 0) {
  viewing = { ev, index };
  showImage(index);
  viewer.showModal();
}

// Only pages that show events include the viewer
if (viewer) {
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer || e.target.closest('[data-close]')) viewer.close();
    const step = e.target.closest('[data-step]');
    if (step) showImage(viewing.index + Number(step.dataset.step));
  });

  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') showImage(viewing.index + 1);
    if (e.key === 'ArrowLeft') showImage(viewing.index - 1);
  });
}

function coverButton(ev, className) {
  const btn = el('button', className);
  btn.type = 'button';
  btn.setAttribute('aria-label', `View ${ev.images.map((i) => i.label.toLowerCase()).join(' and ')} for ${ev.title}`);
  const img = el('img');
  img.src = ev.images[0].src;
  img.alt = ev.images[0].alt;
  img.loading = 'lazy';
  btn.append(img, el('span', 'event-cover-tag', ev.images.map((i) => i.label).join(' + ')));
  btn.addEventListener('click', () => openViewer(ev));
  return btn;
}

function renderUpcoming(ev, today) {
  const days = Math.round((parseDate(ev.date) - today) / 86400000);
  const card = el('article', 'event-feature fade-in');
  const body = el('div', 'event-feature-body');

  const meta = el('p', 'event-meta');
  meta.append(el('span', 'event-badge', countdown(days)), document.createTextNode(`Upcoming · ${ev.type}`));
  body.append(meta, el('h3', 'event-feature-title', ev.title));

  const facts = el('ul', 'event-facts');
  [formatWhen(ev), ev.place, ev.people].filter(Boolean).forEach((f) => facts.append(el('li', '', f)));
  body.append(facts, el('p', 'event-summary', ev.summary));

  const actions = el('div', 'event-actions');
  if (ev.link) {
    const join = el('a', 'btn btn-primary', 'Register to join');
    join.href = ev.link;
    join.target = '_blank';
    join.rel = 'noopener noreferrer';
    actions.append(join);
  } else {
    const wa = el('a', 'btn btn-primary', 'Get the joining link');
    wa.href = WHATSAPP_URL;
    wa.target = '_blank';
    wa.rel = 'noopener noreferrer';
    actions.append(wa, el('p', 'event-pending', 'The link will be shared on our WhatsApp channel and LinkedIn closer to the day.'));
  }
  if (ev.time) {
    const cal = el('button', 'link-arrow', 'Add to calendar');
    cal.type = 'button';
    cal.addEventListener('click', () => downloadIcs(ev));
    actions.append(cal);
  }
  body.append(actions);

  card.append(coverButton(ev, 'event-cover'), body);
  return card;
}

function renderPast(ev) {
  const card = el('li', 'event-card fade-in');
  const body = el('div', 'event-card-body');
  body.append(
    el('p', 'event-meta', `${formatWhen(ev, { day: 'numeric', month: 'long', year: 'numeric' })} · ${ev.type}`),
    el('h3', 'event-card-title', ev.title),
    el('p', 'event-summary', ev.summary),
  );
  if (ev.post) {
    const more = el('a', 'link-arrow', 'Read on LinkedIn ');
    more.href = ev.post;
    more.target = '_blank';
    more.rel = 'noopener noreferrer';
    more.append(el('span', '', '→'));
    more.lastChild.setAttribute('aria-hidden', 'true');
    body.append(more);
  }
  card.append(coverButton(ev, 'event-thumb'), body);
  return card;
}

function renderEvents(events) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = events.filter((e) => parseDate(e.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => parseDate(e.date) < today).sort((a, b) => b.date.localeCompare(a.date));

  // Each page includes only the event slots it shows; data-limit caps the upcoming list (home shows one)
  const upcomingWrap = document.getElementById('events-upcoming');
  if (upcomingWrap) {
    const limit = Number(upcomingWrap.dataset.limit) || upcoming.length;
    if (upcoming.length) {
      upcoming.slice(0, limit).forEach((ev) => upcomingWrap.append(renderUpcoming(ev, today)));
    } else {
      const none = el('div', 'event-none fade-in');
      none.append(el('p', '', 'No upcoming events right now. Follow us on WhatsApp or LinkedIn to hear about the next one first.'));
      upcomingWrap.append(none);
    }
  }

  const heroNext = document.getElementById('hero-next');
  if (heroNext && upcoming.length) {
    const next = upcoming[0];
    heroNext.append(
      el('span', 'hero-next-label', 'Next session'),
      el('span', '', `${next.title.split(':')[0].trim()} · ${formatWhen(next, { weekday: 'short', day: 'numeric', month: 'short' })}`),
      el('span', 'hero-next-arrow', '→'),
    );
    heroNext.lastChild.setAttribute('aria-hidden', 'true');
    heroNext.hidden = false;
  }

  const list = document.getElementById('events-past');
  if (list && past.length) {
    past.forEach((ev) => list.append(renderPast(ev)));
    document.getElementById('events-past-title').hidden = false;
  }
}

renderEvents(window.SAFEMIND_EVENTS || []);

// ─── Sticky Navbar on Scroll ──────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ─── Mobile Nav Toggle ────────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen.toString());
});

// Close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Close mobile nav when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// ─── Scroll-Reveal Animations ─────────────────────────────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for grouped elements
        const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
        let delay = 0;
        siblings.forEach((el, idx) => {
          if (el === entry.target) delay = idx * 50;
        });

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.04,
    rootMargin: '0px 0px 0px 0px'
  }
);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ─── Current Page in Nav ─────────────────────────────────
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href').split('#')[0] === currentPage) link.setAttribute('aria-current', 'page');
});

// ─── Volunteer form: opens an email with the answers filled in ──
// TODO(founder): replace with a Google Form or form service once SafeMind picks where applications go
document.querySelectorAll('form[data-mailto]').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const lines = [...new FormData(form).entries()].map(([k, v]) => `${k}: ${v}`);
    const subject = encodeURIComponent(form.dataset.subject || 'Website form');
    location.href = `mailto:${form.dataset.mailto}?subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`;
  });
});

// ─── Smooth-scroll for anchor links (fallback) ───────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 8;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});
