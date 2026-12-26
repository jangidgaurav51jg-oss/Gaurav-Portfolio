// =========================================================================
// EDIT YOUR LINKS & EMAIL HERE — updates automatically across the portfolio
// =========================================================================
const PROFILE = {
  email: 'jangidgaurav51jg@gmail.com',  // Replace with your real email
  github: 'https://github.com/jangidgaurav51jg-oss', // Replace with your GitHub URL
  linkedin: 'https://www.linkedin.com/in/gaurav-jangid-604320353', // Replace with your LinkedIn URL
  leetcode: 'https://leetcode.com/',    // Replace with your LeetCode / GFG URL
};

document.addEventListener('DOMContentLoaded', () => {
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // Apply profile info
  const emailText = document.getElementById('emailText');
  const configNote = document.getElementById('configNote');
  if (emailText) emailText.textContent = PROFILE.email;
  if (configNote && PROFILE.email !== 'your.email@example.com') {
    configNote.hidden = true;
  }
  document.querySelectorAll('[data-profile-link]').forEach((el) => {
    const key = el.getAttribute('data-profile-link');
    if (PROFILE[key]) el.setAttribute('href', PROFILE[key]);
  });

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Theme toggle
  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('gj-theme', next); } catch (e) {}
    showToast(`Theme switched to ${next}`);
  }
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);

  // Copy email helper
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch (e) {
      const tmp = document.createElement('textarea');
      tmp.value = PROFILE.email;
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
    showToast(`Copied ${PROFILE.email}`);
  }
  document.getElementById('copyEmailBtn')?.addEventListener('click', copyEmail);
  document.getElementById('heroCopyEmail')?.addEventListener('click', copyEmail);

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive workbench tabs
  const wbTabs = document.querySelectorAll('.wb-tab');
  const wbPanels = document.querySelectorAll('.wb-panel');
  wbTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      wbTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      wbPanels.forEach((p) => {
        const match = p.getAttribute('data-panel') === target;
        p.classList.toggle('active', match);
        p.hidden = !match;
      });
    });
  });

  // Project filter tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      projectCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        card.hidden = !(filter === 'all' || cats.includes(filter));
      });
    });
  });

  // Cursor spotlight hover effect
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Scroll reveal animation
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));

  // Contact form (mailto handoff — no fake backend)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get('name') || '').trim();
      const sender = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      if (!name || !sender || !message) {
        formStatus.textContent = 'Please complete all fields first.';
        return;
      }
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Gaurav,\n\n${message}\n\n— ${name} (${sender})`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      formStatus.textContent = 'Opening your email app with message ready.';
      contactForm.reset();
    });
  }

  // Command Palette (Ctrl+K / Cmd+K)
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdItems = Array.from(document.querySelectorAll('#cmdList li'));
  let selectedIndex = 0;

  function visibleItems() {
    return cmdItems.filter((li) => !li.hidden);
  }

  function updateSelection() {
    const items = visibleItems();
    cmdItems.forEach((li) => li.classList.remove('selected'));
    if (items.length) {
      selectedIndex = (selectedIndex + items.length) % items.length;
      items[selectedIndex].classList.add('selected');
      items[selectedIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  function openCmd() {
    if (!cmdBackdrop || !cmdInput) return;
    cmdBackdrop.hidden = false;
    cmdInput.value = '';
    cmdItems.forEach((li) => (li.hidden = false));
    selectedIndex = 0;
    updateSelection();
    setTimeout(() => cmdInput.focus(), 10);
  }

  function closeCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.hidden = true;
  }

  function runCmd(li) {
    if (!li) return;
    const action = li.getAttribute('data-action');
    const target = li.getAttribute('data-target');
    closeCmd();
    if (action === 'scroll' && target) {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'copy-email') {
      copyEmail();
    } else if (action === 'toggle-theme') {
      toggleTheme();
    } else if (action === 'external' && target) {
      window.open(target, '_blank', 'noopener');
    }
  }

  document.getElementById('cmdOpenBtn')?.addEventListener('click', openCmd);
  document.getElementById('footerCmdBtn')?.addEventListener('click', openCmd);
  document.getElementById('cmdCloseBtn')?.addEventListener('click', closeCmd);
  cmdBackdrop?.addEventListener('click', (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  cmdItems.forEach((li) => {
    li.addEventListener('click', () => runCmd(li));
  });

  cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    cmdItems.forEach((li) => {
      li.hidden = !li.textContent.toLowerCase().includes(q);
    });
    selectedIndex = 0;
    updateSelection();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop?.hidden) openCmd();
      else closeCmd();
      return;
    }
    if (cmdBackdrop && !cmdBackdrop.hidden) {
      if (e.key === 'Escape') closeCmd();
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex += 1;
        updateSelection();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex -= 1;
        updateSelection();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runCmd(visibleItems()[selectedIndex]);
      }
    }
  });
});
