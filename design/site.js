(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 1200px)');
  const carouselLayout = window.matchMedia('(min-width: 810px)');
  const phone = window.matchMedia('(max-width: 809px)');
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const items = [...document.querySelectorAll('.reveal, .text-reveal')];
  const onMount = items.filter(el => el.matches('.reveal--mount, .text-reveal'));
  const entered = new WeakSet();
  let heroHasAppeared = false;
  let observer;
  let trustObserver;
  let trustCardObserver;
  let resetObserver;
  let counterFrame;
  let counterDigits;
  let destroyCarousel;
  let destroyHeader;

  function mobileMenu() {
    const button = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!button || !nav) return;
    const header = button.closest('.site-header');
    function open(value) {
      button.setAttribute('aria-expanded', value);
      button.setAttribute('aria-label', value ? 'Fermer le menu' : 'Ouvrir le menu');
      nav.inert = phone.matches && !value;
    }
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    button.addEventListener('click', () => open(!isOpen()));
    phone.addEventListener('change', () => open(false));
    document.addEventListener('pointerdown', event => {
      if (isOpen() && header && !header.contains(event.target)) open(false);
    });
    if (header) {
      header.addEventListener('keydown', event => {
        if (event.key === 'Escape' && isOpen()) {
          open(false);
          button.focus();
        }
      });
      open(false);
      header.classList.add('nav-ready');
      requestAnimationFrame(() => header.classList.add('nav-anim'));
    }
  }

  function pagesDropdown() {
    const dropdown = document.querySelector('.nav-dropdown');
    const toggle = dropdown?.querySelector('.pages-link');
    const menu = dropdown?.querySelector('.pages-menu');
    if (!dropdown || !toggle || !menu) return;
    let closeTimer;
    function setOpen(value) {
      window.clearTimeout(closeTimer);
      dropdown.classList.toggle('is-open', value);
      toggle.setAttribute('aria-expanded', String(value));
    }
    toggle.addEventListener('click', event => {
      event.preventDefault();
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    dropdown.addEventListener('pointerenter', event => {
      if (phone.matches || event.pointerType !== 'mouse') return;
      setOpen(true);
    });
    dropdown.addEventListener('pointerleave', event => {
      if (phone.matches || event.pointerType !== 'mouse') return;
      closeTimer = window.setTimeout(() => setOpen(false), 180);
    });
    document.addEventListener('pointerdown', event => {
      if (dropdown.classList.contains('is-open') && !dropdown.contains(event.target)) setOpen(false);
    });
    dropdown.addEventListener('keydown', event => {
      if (event.key === 'Escape' && dropdown.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    phone.addEventListener('change', () => setOpen(false));
  }

  function contactForm() {
    const form = document.querySelector('.contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const company = String(data.get('company') || '').trim();
      const expertise = String(data.get('expertise') || '').trim();
      const details = String(data.get('details') || '').trim();
      const subject = encodeURIComponent(`Nouveau projet NOMA — ${company || name}`);
      const bodyLines = [
        `Nom : ${name}`,
        `E-mail : ${email}`,
        company ? `Marque / Entreprise : ${company}` : null,
        expertise ? `Expertise souhaitée : ${expertise}` : null,
        '',
        'Détails du projet :',
        details
      ].filter(line => line !== null);
      const mailto = `mailto:noma.agencybj@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      status.innerHTML = `Votre message est prêt pour l’envoi vers <a href="${mailto}">noma.agencybj@gmail.com</a>. Si votre messagerie ne s’est pas ouverte automatiquement, cliquez sur le lien ci-contre ou écrivez-nous sur <a href="https://www.instagram.com/noma_agencybj/" target="_blank" rel="noopener noreferrer">@noma_agencybj</a>.`;
      status.hidden = false;
      window.location.href = mailto;
    });
  }

  function syncFooterYear() {
    const year = String(Math.max(2026, new Date().getFullYear()));
    document.querySelectorAll('.js-year').forEach(el => {
      el.textContent = year;
    });
  }

  mobileMenu();
  pagesDropdown();
  contactForm();
  syncFooterYear();

  if (!reduced.matches && 'IntersectionObserver' in window) {
    const videos = [...document.querySelectorAll('.hero-video, .project-video')];
    if (videos.length) {
      const tryPlay = video => {
        video.muted = true;
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      };
      const playbackObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const video = entry.target;
          const minRatio = video.classList.contains('hero-video') ? 0.5 : 0.25;
          if (entry.isIntersecting && entry.intersectionRatio >= minRatio) {
            video.dataset.inView = '1';
            if (video.readyState >= 2) {
              tryPlay(video);
            } else {
              if (!video.dataset.awaitingCanPlay) {
                video.dataset.awaitingCanPlay = '1';
                video.addEventListener('canplay', () => {
                  delete video.dataset.awaitingCanPlay;
                  if (video.dataset.inView === '1' && !reduced.matches) tryPlay(video);
                }, { once: true });
              }
              if (video.networkState === 0) video.load();
              tryPlay(video);
            }
          } else if (!entry.isIntersecting) {
            video.dataset.inView = '0';
            video.pause();
          }
        });
      }, { threshold: [0, 0.25, 0.5] });
      videos.forEach(video => playbackObserver.observe(video));
      reduced.addEventListener('change', event => {
        if (!event.matches) return;
        playbackObserver.disconnect();
        videos.forEach(video => {
          video.dataset.inView = '0';
          video.pause();
        });
      });
    }
  }

  function finish() {
    observer?.disconnect();
    trustObserver?.disconnect();
    trustCardObserver?.disconnect();
    resetObserver?.disconnect();
    window.cancelAnimationFrame(counterFrame);
    destroyCarousel?.();
    destroyCarousel = undefined;
    destroyHeader?.();
    destroyHeader = undefined;
    root.classList.remove('motion-ready');
    if (counterDigits) counterDigits.textContent = '06';
  }

  if (reduced.matches || !('IntersectionObserver' in window)) return;

  function arrow() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#arrow-diagonal');
    svg.append(use);
    return svg;
  }

  function splitTitle(el) {
    el.setAttribute('aria-label', el.innerText.replace(/\s+/g, ' ').trim());
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let index = 0;
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(word => {
        if (/^\s+$/.test(word)) { fragment.append(document.createTextNode(word)); return; }
        if (!word) return;
        const wrap = document.createElement('span');
        wrap.className = 'motion-word';
        wrap.setAttribute('aria-hidden', 'true');
        for (const character of word) {
          const span = document.createElement('span');
          span.className = 'motion-char';
          span.textContent = character;
          span.style.setProperty('--char-delay', (index++ * 50) + 'ms');
          wrap.append(span);
        }
        fragment.append(wrap);
      });
      node.replaceWith(fragment);
    });
  }

  function count() {
    const total = Number(counterDigits.parentElement.dataset.counter);
    const duration = 1500;
    const timing = new KeyframeEffect(null, [], { duration, easing: 'ease-in-out', fill: 'both' });
    const clock = new Animation(timing);
    const start = performance.now();
    function tick(now) {
      clock.currentTime = Math.max(0, now - start);
      const { progress } = timing.getComputedTiming();
      counterDigits.textContent = String(Math.round(progress * total)).padStart(2, '0');
      if (clock.currentTime < duration) counterFrame = window.requestAnimationFrame(tick);
    }
    counterFrame = window.requestAnimationFrame(tick);
  }

  function show(el, instant = false) {
    if (instant) el.classList.add('reveal--instant');
    if (el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    if (el.classList.contains('expertise-count') && counterDigits) count();
  }

  function reset(el) {
    if (!el.classList.contains('is-visible') || el.matches(':focus-within')) return;
    el.classList.remove('is-visible', 'reveal--instant');
    if (el.classList.contains('expertise-count') && counterDigits) {
      window.cancelAnimationFrame(counterFrame);
      counterDigits.textContent = '00';
    }
  }

  function springEasing(stiffness, duration) {
    const damping = 20;
    const frequency = Math.sqrt(damping ** 2 - stiffness);
    const samples = [0];
    for (let elapsed = 10; elapsed < duration; elapsed += 10) {
      const t = elapsed / 1000;
      const remaining = Math.exp(-damping * t) *
        (Math.cosh(frequency * t) + damping / frequency * Math.sinh(frequency * t));
      samples.push((1 - remaining).toFixed(6));
    }
    samples.push(1);
    const easing = 'linear(' + samples.join(', ') + ')';
    return CSS.supports('transition-timing-function', easing) ? easing : 'cubic-bezier(0.22, 0.61, 0.36, 1)';
  }

  function headerMotion() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    let previousY = Math.max(0, window.scrollY);
    header.style.setProperty('--header-spring', springEasing(300, 700));
    function update() {
      const y = Math.max(0, window.scrollY);
      if (y === previousY) return;
      header.classList.toggle('header--hidden', y > 0 && y > previousY);
      header.classList.toggle('header--scrolled', y > 60);
      previousY = y;
    }
    window.addEventListener('scroll', update, { passive: true });
    destroyHeader = () => {
      window.removeEventListener('scroll', update);
      header.classList.remove('header--hidden', 'header--scrolled');
    };
  }

  function carousel() {
    const list = document.querySelector('.approach-grid');
    const controls = document.querySelector('.direction-motif');
    if (!list || !controls || !carouselLayout.matches || reduced.matches) return;
    const originals = [...list.children];
    const visibleCount = desktop.matches ? 3 : 2;
    const gap = desktop.matches ? 19 : 24;
    const duration = 1300;
    const easing = springEasing(200, duration);
    const viewport = document.createElement('div');
    viewport.className = 'motion-carousel-viewport';
    viewport.style.setProperty('--carousel-gap', gap + 'px');
    list.before(viewport);
    viewport.append(list);
    list.classList.add('motion-carousel-track');
    const clone = el => {
      const copy = el.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      return copy;
    };
    originals.slice().reverse().forEach(el => list.prepend(clone(el)));
    originals.forEach(el => list.append(clone(el)));
    const clones = [...list.children].filter(el => !originals.includes(el));
    const buttons = [];
    controls.removeAttribute('aria-hidden');
    [...controls.children].forEach((control, index) => {
      let button = control;
      if (control.tagName !== 'BUTTON') {
        button = document.createElement('button');
        button.type = 'button';
        button.append(...control.childNodes);
        control.replaceWith(button);
      }
      button.disabled = false;
      button.setAttribute('aria-label', index === 0 ? 'Cartes précédentes' : 'Cartes suivantes');
      buttons.push(button);
    });
    let index = originals.length;
    let step = 0;
    let animation;
    let nextDirection;
    let autoplay;
    let inView = false;
    let interacting = false;
    let disposed = false;
    function position() {
      animation?.cancel();
      animation = undefined;
      nextDirection = undefined;
      index = originals.length + (index % originals.length);
      const width = (viewport.clientWidth - (visibleCount - 1) * gap) / visibleCount;
      list.style.setProperty('--slide-width', width + 'px');
      step = width + gap;
      list.style.transform = 'translateX(' + (-index * step) + 'px)';
    }
    function schedule() {
      window.clearTimeout(autoplay);
      if (visibleCount === 2 && inView && !interacting && !disposed) {
        autoplay = window.setTimeout(() => move(1), 1500);
      }
    }
    function move(direction) {
      if (disposed) return;
      if (animation) {
        nextDirection = direction;
        return;
      }
      schedule();
      const from = -index * step;
      index += direction;
      const to = -index * step;
      if (typeof list.animate !== 'function') {
        index = originals.length + (index % originals.length);
        list.style.transform = 'translateX(' + (-index * step) + 'px)';
        return;
      }
      animation = list.animate(
        [{ transform: 'translateX(' + from + 'px)' }, { transform: 'translateX(' + to + 'px)' }],
        { duration, easing, fill: 'forwards' }
      );
      const current = animation;
      current.finished.then(() => {
        if (disposed || animation !== current) return;
        index = originals.length + (index % originals.length);
        list.style.transform = 'translateX(' + (-index * step) + 'px)';
        current.cancel();
        animation = undefined;
        if (nextDirection) {
          const dir = nextDirection;
          nextDirection = undefined;
          move(dir);
        }
      }).catch(() => {});
    }
    const previous = () => move(-1);
    const next = () => move(1);
    buttons[0]?.addEventListener('click', previous);
    buttons[1]?.addEventListener('click', next);
    const resize = new ResizeObserver(position);
    resize.observe(viewport);
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    visibility.observe(viewport);
    const approach = controls.closest('.approach-section');
    function pause() {
      interacting = approach.matches(':hover, :focus-within');
      schedule();
    }
    approach.addEventListener('pointerenter', pause);
    approach.addEventListener('pointerleave', pause);
    approach.addEventListener('focusin', pause);
    function blur() { queueMicrotask(pause); }
    approach.addEventListener('focusout', blur);
    position();
    destroyCarousel = () => {
      disposed = true;
      window.clearTimeout(autoplay);
      animation?.cancel();
      resize.disconnect();
      visibility.disconnect();
      approach.removeEventListener('pointerenter', pause);
      approach.removeEventListener('pointerleave', pause);
      approach.removeEventListener('focusin', pause);
      approach.removeEventListener('focusout', blur);
      buttons[0]?.removeEventListener('click', previous);
      buttons[1]?.removeEventListener('click', next);
      buttons.forEach(button => { button.disabled = true; });
      clones.forEach(el => el.remove());
      list.classList.remove('motion-carousel-track');
      list.style.removeProperty('--slide-width');
      list.style.removeProperty('transform');
      viewport.before(list);
      viewport.remove();
    };
  }

  try {
    document.querySelectorAll('.text-reveal').forEach(splitTitle);
    document.querySelectorAll('.cta-icon, .service-arrow, .trust-arrow').forEach(el => {
      const frame = document.createElement('span');
      frame.className = 'motion-arrows';
      frame.setAttribute('aria-hidden', 'true');
      const copy = arrow();
      copy.classList.add('arrow-copy');
      frame.append(el.firstElementChild, copy);
      el.append(frame);
    });
    document.querySelectorAll('.project-media').forEach(el => {
      const indicator = document.createElement('span');
      indicator.className = 'project-hover-arrow';
      indicator.setAttribute('aria-hidden', 'true');
      indicator.append(arrow());
      el.append(indicator);
    });
    document.querySelectorAll('.service-row[data-preview]').forEach(el => {
      const image = document.createElement('img');
      image.className = 'service-preview';
      image.src = el.dataset.preview;
      image.alt = '';
      image.setAttribute('aria-hidden', 'true');
      el.append(image);
    });
    const value = document.querySelector('[data-counter]');
    if (value) {
      value.setAttribute('aria-label', value.textContent.trim());
      counterDigits = document.createElement('span');
      counterDigits.className = 'count-digits';
      counterDigits.textContent = '00';
      counterDigits.setAttribute('aria-hidden', 'true');
      value.firstChild.replaceWith(counterDigits);
    }
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (hero && el === hero) {
        if (!heroHasAppeared) onMount.forEach(item => show(item));
        heroHasAppeared = true;
      } else {
        entered.add(el);
        show(el);
      }
    }), { rootMargin: '0px 0px -12% 0px' });
    trustObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (phone.matches) return;
      if (!entry.isIntersecting || entry.intersectionRatio < 0.15) return;
      entered.add(entry.target);
      show(entry.target);
    }), { threshold: 0.15, rootMargin: '0px 0px -22% 0px' });
    const trustCards = [...document.querySelectorAll('.trust-card')];
    trustCardObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!phone.matches || !entry.isIntersecting) return;
      entry.target.classList.add('is-card-visible');
    }), { threshold: 0.2, rootMargin: '0px 0px -14% 0px' });
    resetObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) return;
      if (hero && entry.target === hero) onMount.forEach(reset);
      else if (entry.target.classList && entry.target.classList.contains('trust-card')) {
        entry.target.classList.remove('is-card-visible');
      } else if (entered.has(entry.target)) reset(entry.target);
    }), { rootMargin: '72px 0px' });
    root.classList.add('motion-ready');
    const observed = hero ? [hero, ...items] : items;
    observed.forEach(el => {
      if (el.classList && el.classList.contains('trust-grid')) {
        trustObserver.observe(el);
      } else {
        observer.observe(el);
      }
      resetObserver.observe(el);
    });
    trustCards.forEach(card => {
      trustCardObserver.observe(card);
      resetObserver.observe(card);
    });
    if (!hero) onMount.forEach(item => show(item));
    carousel();
    headerMotion();
    document.addEventListener('focusin', event => {
      if (!root.classList.contains('motion-ready')) return;
      const card = event.target.closest('.trust-card');
      if (card) card.classList.add('is-card-visible');
      let el = event.target.closest('.reveal');
      while (el) {
        show(el, true);
        el = el.parentElement.closest('.reveal');
      }
    });
    function updateCarousel() {
      destroyCarousel?.();
      destroyCarousel = undefined;
      if (root.classList.contains('motion-ready')) carousel();
    }
    desktop.addEventListener('change', updateCarousel);
    carouselLayout.addEventListener('change', updateCarousel);
    reduced.addEventListener('change', event => { if (event.matches) finish(); });
  } catch (error) { finish(); }
})();

