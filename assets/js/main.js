(function () {
  // Theme toggle
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // Copy email button
  document.querySelectorAll('.copy-email-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const value = btn.getAttribute('data-copy');
      if (!value || !navigator.clipboard) return;
      navigator.clipboard.writeText(value).then(function () {
        const original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      });
    });
  });

  // Publication category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pubEntries = document.querySelectorAll('.pub-entry');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      pubEntries.forEach(function (entry) {
        const cat = entry.getAttribute('data-category');
        entry.hidden = filter !== 'all' && cat !== filter;
      });
    });
  });

  // Abstract & BibTeX drawers
  document.querySelectorAll('.drawer-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-target');
      const drawer = targetId ? document.getElementById(targetId) : null;
      if (!drawer) return;
      const willOpen = drawer.hidden;

      // Close sibling drawer inside the same publication entry
      const parent = btn.closest('.pub-body');
      if (parent) {
        parent.querySelectorAll('.drawer').forEach(function (d) {
          if (d !== drawer) d.hidden = true;
        });
        parent.querySelectorAll('.drawer-toggle').forEach(function (b) {
          if (b !== btn) b.setAttribute('aria-expanded', 'false');
        });
      }

      drawer.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Copy BibTeX
  document.querySelectorAll('.copy-bib-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-bib-id');
      const el = id ? document.getElementById(id) : null;
      if (!el || !navigator.clipboard) return;
      navigator.clipboard.writeText(el.textContent.trim()).then(function () {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(function () {
          btn.textContent = original;
        }, 1600);
      });
    });
  });

  // Show/hide extra awards
  const toggleAwards = document.getElementById('toggle-awards');
  const extraAwards = document.querySelectorAll('.award-extra');
  if (toggleAwards && extraAwards.length > 0) {
    toggleAwards.addEventListener('click', function () {
      const expanded = toggleAwards.getAttribute('aria-expanded') === 'true';
      extraAwards.forEach(function (row) {
        row.hidden = expanded;
      });
      toggleAwards.setAttribute('aria-expanded', String(!expanded));
      toggleAwards.textContent = expanded ? 'Show all 12 awards' : 'Show fewer awards';
    });
  }

  // Hidden Fun Factor video modal
  const funTrigger = document.getElementById('fun-trigger');
  const funModal = document.getElementById('fun-modal');
  const funVideo = document.getElementById('fun-video');

  function openFunModal() {
    if (!funModal) return;
    funModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (funVideo) {
      funVideo.currentTime = 0;
      funVideo.play().catch(function () {});
    }
  }

  function closeFunModal() {
    if (!funModal) return;
    funModal.hidden = true;
    document.body.style.overflow = '';
    if (funVideo) {
      funVideo.pause();
    }
  }

  if (funTrigger && funModal) {
    funTrigger.addEventListener('click', openFunModal);
    funModal.querySelectorAll('[data-close-fun]').forEach(function (el) {
      el.addEventListener('click', closeFunModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !funModal.hidden) {
        closeFunModal();
      }
    });
  }
})();
