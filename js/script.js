/* ============================================
   Yeqeen Academy — AI Kids Masterclass
   Main JavaScript — Navigation, Dark Mode,
   Progress, Quiz, Search, Animations
   ============================================ */

(function () {
  'use strict';

  /* ---------- Constants ---------- */
  const STORAGE_KEY = 'yeqeen_academy_progress';
  const THEME_KEY = 'yeqeen_theme';
  const TOTAL_SESSIONS = 12;
  const AVAILABLE_SESSIONS = TOTAL_SESSIONS;

  /* ---------- Lesson Search Index ---------- */
  const LESSON_INDEX = [
    { title: 'مقدمة في الذكاء الاصطناعي', desc: 'Session 1 — Introduction to AI', url: 'sessions/session-1.html', tags: 'ai مقدمة ذكاء اصطناعي' },
    { title: 'ChatGPT Masterclass', desc: 'Session 2 — احتراف ChatGPT', url: 'sessions/session-2.html', tags: 'chatgpt prompt projects' },
    { title: 'اختيار أداة الذكاء الاصطناعي', desc: 'Session 3 — Gemini Claude Perplexity', url: 'sessions/session-3.html', tags: 'gemini claude perplexity copilot grok' },
    { title: 'توليد الصور بالذكاء الاصطناعي', desc: 'Session 4 — AI Image Generation', url: 'sessions/session-4.html', tags: 'midjourney ideogram leonardo صور' },
    { title: 'توليد الفيديو بالذكاء الاصطناعي', desc: 'Session 5 — AI Video Generation', url: 'sessions/session-5.html', tags: 'runway pika kling فيديو' },
    { title: 'التصميم بالذكاء الاصطناعي', desc: 'Session 6 — AI Design', url: 'sessions/session-6.html', tags: 'canva adobe express figma تصميم' },
    { title: 'البرمجة بالذكاء الاصطناعي', desc: 'Session 7 — AI Coding', url: 'sessions/session-7.html', tags: 'cursor copilot replit برمجة كود' },
    { title: 'الصوت والموسيقى بالذكاء الاصطناعي', desc: 'Session 8 — AI Audio and Music', url: 'sessions/session-8.html', tags: 'suno elevenlabs udio صوت موسيقى' },
    { title: 'الإنتاجية بالذكاء الاصطناعي', desc: 'Session 9 — AI Productivity', url: 'sessions/session-9.html', tags: 'notion otter grammarly إنتاجية' },
    { title: 'الذكاء الاصطناعي في المدرسة', desc: 'Session 10 — AI at School', url: 'sessions/session-10.html', tags: 'مدرسة مذاكرة تعلم أخلاقيات' },
    { title: 'الأتمتة بالذكاء الاصطناعي', desc: 'Session 11 — AI Automation', url: 'sessions/session-11.html', tags: 'zapier make n8n أتمتة' },
    { title: 'مشروع التخرج', desc: 'Session 12 — Capstone Project', url: 'sessions/session-12.html', tags: 'مشروع تخرج portfolio شهادة' },
    { title: 'الصفحة الرئيسية', desc: 'Yeqeen Academy Home', url: 'index.html', tags: 'home رئيسية' },
    { title: 'عن الدورة', desc: 'About the Course', url: 'pages/about.html', tags: 'about دورة' },
    { title: 'المدرّس', desc: 'Instructor', url: 'pages/instructor.html', tags: 'instructor مدرس' },
    { title: 'الجلسات', desc: 'All 12 Sessions', url: 'pages/sessions.html', tags: 'sessions جلسات' },
    { title: 'المشاريع', desc: 'Projects', url: 'pages/projects.html', tags: 'projects مشاريع' },
    { title: 'المصادر', desc: 'Resources', url: 'pages/resources.html', tags: 'resources مصادر' },
    { title: 'الأسئلة الشائعة', desc: 'FAQ', url: 'pages/faq.html', tags: 'faq أسئلة' },
    { title: 'تواصل معنا', desc: 'Contact', url: 'pages/contact.html', tags: 'contact تواصل' }
  ];

  /* ---------- Helpers: Path Prefix ---------- */
  function getBasePath() {
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/sessions/')) return '../';
    if (path.includes('/pages/')) return '../';
    return '';
  }

  function resolveUrl(url) {
    return getBasePath() + url;
  }

  /* ---------- Progress Storage ---------- */
  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completed: [], quizScores: {} };
    } catch {
      return { completed: [], quizScores: {} };
    }
  }

  function saveProgress(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function markSessionComplete(sessionId) {
    const progress = getProgress();
    if (!progress.completed.includes(sessionId)) {
      progress.completed.push(sessionId);
      saveProgress(progress);
    }
    updateProgressUI();
    return progress;
  }

  function isSessionComplete(sessionId) {
    return getProgress().completed.includes(sessionId);
  }

  function getCompletionPercent() {
    const done = getProgress().completed.filter((id) => id <= AVAILABLE_SESSIONS).length;
    return Math.round((done / AVAILABLE_SESSIONS) * 100);
  }

  /* ---------- Theme / Dark Mode ---------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    updateThemeIcon();
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(THEME_KEY, 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(THEME_KEY, 'dark');
    }
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const btns = document.querySelectorAll('[data-action="toggle-theme"]');
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btns.forEach((btn) => {
      btn.setAttribute('aria-label', isDark ? 'الوضع الفاتح' : 'الوضع الداكن');
      btn.innerHTML = isDark
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    });
  }

  /* ---------- Loading Screen ---------- */
  function hideLoader() {
    const loader = document.getElementById('loading-screen');
    if (!loader) return;
    setTimeout(() => {
      loader.classList.add('hide');
      setTimeout(() => loader.remove(), 600);
    }, 900);
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    const toggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
      });
      mobileNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => mobileNav.classList.remove('open'));
      });
    }

    // Sticky shadow
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
      }, { passive: true });
    }

    // Active link
    const path = window.location.pathname.replace(/\\/g, '/');
    document.querySelectorAll('.nav-links a, .mobile-nav a').forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (href && path.endsWith(href.replace('../', '').replace('./', ''))) {
        a.classList.add('active');
      }
    });
  }

  /* ---------- Search ---------- */
  function initSearch() {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-input');
    const results = document.getElementById('search-results');
    if (!overlay || !input) return;

    document.querySelectorAll('[data-action="open-search"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        overlay.classList.add('open');
        setTimeout(() => input.focus(), 100);
      });
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') overlay.classList.remove('open');
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        overlay.classList.add('open');
        input.focus();
      }
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        results.innerHTML = '';
        return;
      }
      const matches = LESSON_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.tags.toLowerCase().includes(q)
      );
      results.innerHTML = matches.length
        ? matches
            .map(
              (m) =>
                `<a class="search-result-item" href="${resolveUrl(m.url)}">${m.title}<small>${m.desc}</small></a>`
            )
            .join('')
        : '<p style="color:var(--text-muted);padding:12px;text-align:center;">مفيش نتائج — جرّب كلمة تانية</p>';
    });
  }

  /* ---------- Accordion ---------- */
  function initAccordion() {
    document.querySelectorAll('.accordion-header').forEach((header) => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const wasOpen = item.classList.contains('open');
        const parent = item.closest('.accordion');
        if (parent && parent.dataset.single !== 'false') {
          parent.querySelectorAll('.accordion-item').forEach((i) => i.classList.remove('open'));
        }
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll('.tabs').forEach((tabs) => {
      const buttons = tabs.querySelectorAll('.tab-btn');
      const panels = tabs.querySelectorAll('.tab-panel');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.tab;
          buttons.forEach((b) => b.classList.remove('active'));
          panels.forEach((p) => p.classList.remove('active'));
          btn.classList.add('active');
          const panel = tabs.querySelector(`[data-panel="${target}"]`);
          if (panel) panel.classList.add('active');
        });
      });
    });
  }

  /* ---------- Quiz System ---------- */
  function initQuiz() {
    document.querySelectorAll('.quiz-box').forEach((box) => {
      const options = box.querySelectorAll('.quiz-option');
      const feedback = box.querySelector('.quiz-feedback');
      const correct = box.dataset.correct;

      options.forEach((opt) => {
        opt.addEventListener('click', () => {
          if (box.dataset.answered) return;
          box.dataset.answered = 'true';
          options.forEach((o) => o.classList.add('disabled'));

          if (opt.dataset.value === correct) {
            opt.classList.add('correct');
            if (feedback) {
              feedback.textContent = 'إجابة صحيحة! أحسنت';
              feedback.className = 'quiz-feedback show ok';
            }
          } else {
            opt.classList.add('wrong');
            options.forEach((o) => {
              if (o.dataset.value === correct) o.classList.add('correct');
            });
            if (feedback) {
              feedback.textContent = box.dataset.explain || 'إجابة غلط — راجع الشرح تاني';
              feedback.className = 'quiz-feedback show no';
            }
          }
        });
      });
    });

    // True / False
    document.querySelectorAll('.tf-box').forEach((box) => {
      const correct = box.dataset.correct;
      const feedback = box.querySelector('.quiz-feedback');
      box.querySelectorAll('.tf-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (box.dataset.answered) return;
          box.dataset.answered = 'true';
          box.querySelectorAll('.tf-btn').forEach((b) => {
            b.style.pointerEvents = 'none';
            if (b.dataset.value === correct) b.classList.add('correct');
            else if (b === btn) b.classList.add('wrong');
          });
          if (feedback) {
            const ok = btn.dataset.value === correct;
            feedback.textContent = ok ? 'صح!' : box.dataset.explain || 'غلط — راجع الدرس';
            feedback.className = 'quiz-feedback show ' + (ok ? 'ok' : 'no');
          }
        });
      });
    });
  }

  /* ---------- Reveal Answers ---------- */
  function initRevealAnswers() {
    document.querySelectorAll('[data-action="reveal-answers"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = btn.closest('.content-block')?.querySelector('.qa-list');
        if (!list) return;
        const items = list.querySelectorAll('.qa-item');
        const allRevealed = [...items].every((i) => i.classList.contains('revealed'));
        items.forEach((i) => i.classList.toggle('revealed', !allRevealed));
        btn.textContent = allRevealed ? 'أظهر الإجابات' : 'إخفاء الإجابات';
      });
    });
  }

  /* ---------- Complete Lesson ---------- */
  function initCompleteLesson() {
    const btn = document.querySelector('[data-action="complete-lesson"]');
    if (!btn) return;
    const sessionId = parseInt(btn.dataset.session, 10);
    if (isSessionComplete(sessionId)) {
      btn.textContent = 'الجلسة مكتملة';
      btn.classList.add('btn-success');
      btn.disabled = true;
    }
    btn.addEventListener('click', () => {
      markSessionComplete(sessionId);
      btn.textContent = 'الجلسة مكتملة';
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-success');
      btn.disabled = true;
      showToast('تم حفظ تقدمك! أحسنت');
    });
  }

  /* ---------- Progress UI ---------- */
  function updateProgressUI() {
    const percent = getCompletionPercent();
    document.querySelectorAll('.progress-fill').forEach((el) => {
      el.style.width = percent + '%';
    });
    document.querySelectorAll('[data-progress-text]').forEach((el) => {
      el.textContent = percent + '%';
    });
    document.querySelectorAll('[data-progress-count]').forEach((el) => {
      const done = getProgress().completed.filter((id) => id <= AVAILABLE_SESSIONS).length;
      el.textContent = done + ' / ' + AVAILABLE_SESSIONS;
    });

    // Mark session cards
    document.querySelectorAll('[data-session-card]').forEach((card) => {
      const id = parseInt(card.dataset.sessionCard, 10);
      if (isSessionComplete(id)) {
        card.classList.add('completed');
        const badge = card.querySelector('.session-complete-badge');
        if (badge) badge.style.display = 'inline-flex';
      }
    });

    // Certificate ring
    document.querySelectorAll('.cert-ring').forEach((svg) => {
      const circle = svg.querySelector('.cert-ring-fill');
      if (circle) {
        const r = circle.getAttribute('r');
        const circ = 2 * Math.PI * r;
        circle.style.strokeDasharray = circ;
        circle.style.strokeDashoffset = circ - (percent / 100) * circ;
      }
    });
  }

  /* ---------- Scroll Reveal ---------- */
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Back to Top ---------- */
  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;
    window.addEventListener(
      'scroll',
      () => {
        btn.classList.toggle('show', window.scrollY > 400);
      },
      { passive: true }
    );
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Smooth Sidebar Nav ---------- */
  function initSidebarNav() {
    const links = document.querySelectorAll('.sidebar-nav a[href^="#"]');
    if (!links.length) return;

    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    const sections = [...links]
      .map((l) => document.querySelector(l.getAttribute('href')))
      .filter(Boolean);

    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((l) => l.classList.remove('active'));
            const active = document.querySelector(`.sidebar-nav a[href="#${e.target.id}"]`);
            if (active) active.classList.add('active');
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Testimonials Slider ---------- */
  function initSlider() {
    const track = document.querySelector('.testimonials-track');
    const dots = document.querySelectorAll('.slider-dot');
    if (!track || !dots.length) return;
    let idx = 0;
    const total = dots.length;

    function goTo(i) {
      idx = i;
      track.style.transform = `translateX(${idx * 100}%)`;
      dots.forEach((d, n) => d.classList.toggle('active', n === idx));
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => goTo(i));
    });

    setInterval(() => goTo((idx + 1) % total), 5000);
  }

  /* ---------- Counter Animation ---------- */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current + suffix;
          }, 30);
          io.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => io.observe(c));
  }

  /* ---------- Typing Animation ---------- */
  function initTyping() {
    const el = document.querySelector('[data-typing]');
    if (!el) return;
    const texts = JSON.parse(el.dataset.typing);
    let textIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = texts[textIdx];
      if (!deleting) {
        el.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        el.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          textIdx = (textIdx + 1) % texts.length;
        }
      }
      setTimeout(tick, deleting ? 40 : 70);
    }
    tick();
  }

  /* ---------- Copy Prompt ---------- */
  function initCopyPrompts() {
    document.querySelectorAll('.copy-prompt').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.prompt-box');
        const text = box?.dataset.prompt || box?.textContent?.replace('نسخ', '').trim();
        if (text && navigator.clipboard) {
          navigator.clipboard.writeText(text).then(() => {
            btn.textContent = 'تم النسخ!';
            setTimeout(() => (btn.textContent = 'نسخ'), 2000);
          });
        }
      });
    });
  }

  /* ---------- Contact Form ---------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('تم إرسال رسالتك بنجاح! هنرد عليك قريبًا.');
      form.reset();
    });
  }

  /* ---------- Toast ---------- */
  function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.style.cssText =
        'position:fixed;bottom:90px;left:50%;transform:translateX(-50%) translateY(20px);background:linear-gradient(135deg,#D60000,#B00020);color:#fff;padding:14px 28px;border-radius:12px;font-weight:700;z-index:99999;opacity:0;transition:all .3s ease;box-shadow:0 8px 28px rgba(214,0,0,.3);font-family:Cairo,sans-serif;';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 3000);
  }

  /* ---------- Video Placeholder Click ---------- */
  function initVideoPlaceholders() {
    document.querySelectorAll('.media-placeholder.video').forEach((el) => {
      el.addEventListener('click', () => {
        showToast('مشغّل الفيديو — ضيف رابط الفيديو التعليمي هنا');
      });
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
    });
  }

  /* ---------- Global Click Bindings ---------- */
  function initGlobalActions() {
    document.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    hideLoader();
    initNav();
    initSearch();
    initAccordion();
    initTabs();
    initQuiz();
    initRevealAnswers();
    initCompleteLesson();
    updateProgressUI();
    initScrollReveal();
    initBackToTop();
    initSidebarNav();
    initSlider();
    initCounters();
    initTyping();
    initCopyPrompts();
    initContactForm();
    initVideoPlaceholders();
    initGlobalActions();
  });

  // Expose for debugging
  window.YeqeenAcademy = {
    getProgress,
    markSessionComplete,
    getCompletionPercent,
    TOTAL_SESSIONS,
    AVAILABLE_SESSIONS
  };
})();
