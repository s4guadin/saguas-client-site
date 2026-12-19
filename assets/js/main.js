/* SAGUAS Client — site interactions (vanilla JS, no dependencies). */
(() => {
  'use strict';

  const config = Object.assign(
    { download: {}, links: {} },
    window.SAGUAS_CONFIG || {},
    { links: Object.assign({}, (window.SAGUAS_CONFIG || {}).links) }
  );
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motionOK = () => !reducedMotion.matches;

  /* ---------- Configurable download data ---------- */
  if (config.download.href) {
    $$('[data-download-link]').forEach((link) => {
      link.setAttribute('href', config.download.href);
      if (config.download.fileName) link.setAttribute('download', config.download.fileName);
    });
  }
  if (config.download.sha256) {
    $$('[data-sha256]').forEach((el) => { el.textContent = config.download.sha256; });
  }
  if (config.download.size) {
    $$('[data-download-size]').forEach((el) => { el.textContent = config.download.size; });
  }

  /* ---------- Configurable channels ---------- */
  const CHANNEL_META = {
    discord: { label: 'Discord', icon: '#i-chat' },
    support: { label: 'Suporte', icon: '#i-tool' },
    youtube: { label: 'YouTube', icon: '#i-film' },
    x: { label: 'X / Twitter', icon: '#i-globe' },
    instagram: { label: 'Instagram', icon: '#i-globe' },
  };
  const activeChannels = Object.entries(config.links || {}).filter(
    ([, url]) => typeof url === 'string' && url.trim() !== ''
  );
  const channelsList = $('#channels-list');
  if (activeChannels.length && channelsList) {
    channelsList.innerHTML = '';
    activeChannels.forEach(([key, url]) => {
      const meta = CHANNEL_META[key] || { label: key, icon: '#i-external' };
      const link = document.createElement('a');
      link.className = 'channel-link';
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'icon');
      svg.setAttribute('aria-hidden', 'true');
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', meta.icon);
      svg.appendChild(use);
      link.appendChild(svg);
      link.appendChild(document.createTextNode(meta.label));
      channelsList.appendChild(link);
    });
    const status = $('#channels-status');
    if (status) {
      status.textContent = 'Canais oficiais do SAGUAS Client. Os links abrem em uma nova aba.';
    }
  }
  $$('[data-site-link]').forEach((el) => {
    const key = el.dataset.siteLink;
    const url = (config.links || {})[key];
    if (typeof url === 'string' && url.trim() !== '') {
      el.setAttribute('href', url);
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  /* ---------- Configurable video slots ---------- */
  const videoList = Array.isArray(config.videos)
    ? config.videos.filter((video) => video && typeof video.src === 'string' && video.src.trim() !== '')
    : [];
  const videoGrid = $('#video-grid');
  const videoEmpty = $('#video-empty');
  const videosStatus = $('#videos-status');
  if (videoList.length && videoGrid) {
    videoGrid.innerHTML = '';
    videoList.forEach((video) => {
      const card = document.createElement('figure');
      card.className = 'video-card';
      const player = document.createElement('video');
      player.controls = true;
      player.preload = 'metadata';
      player.playsInline = true;
      if (video.poster) player.poster = video.poster;
      if (video.title) player.setAttribute('aria-label', video.title);
      const source = document.createElement('source');
      source.src = video.src;
      source.type = video.type || 'video/mp4';
      player.appendChild(source);
      card.appendChild(player);
      const caption = document.createElement('figcaption');
      const title = document.createElement('strong');
      title.textContent = video.title || 'Vídeo do SAGUAS Client';
      caption.appendChild(title);
      if (video.desc) {
        const desc = document.createElement('span');
        desc.textContent = video.desc;
        caption.appendChild(desc);
      }
      card.appendChild(caption);
      videoGrid.appendChild(card);
    });
    videoGrid.hidden = false;
    const videosBlock = $('#videos');
    if (videosBlock) videosBlock.hidden = false;
    if (videoEmpty) videoEmpty.hidden = true;
    if (videosStatus) {
      videosStatus.classList.remove('status-pill--muted');
      videosStatus.textContent = `${videoList.length} ${videoList.length === 1 ? 'vídeo' : 'vídeos'}`;
    }
  }

  /* ---------- Header scroll state + progress + active nav ---------- */
  const header = $('#site-header');
  const progress = $('#scroll-progress');
  const navLinks = $$('.nav-link');
  const sectionIds = ['home', 'features', 'news', 'showcase', 'download', 'faq', 'community'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const updateActiveNav = () => {
    const probe = window.innerHeight * 0.32;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= probe) current = section;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute('href');
      link.classList.toggle('is-active', target === `#${current.id}`);
    });
  };

  let scrollTicking = false;
  const onScroll = () => {
    scrollTicking = false;
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : '0%';
    }
    updateActiveNav();
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  window.addEventListener('resize', updateActiveNav, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const mobileMenu = $('#mobile-menu');
  const menuToggle = $('#menu-toggle');
  if (mobileMenu && menuToggle) {
    const openMenu = () => {
      if (typeof mobileMenu.showModal === 'function') mobileMenu.showModal();
      else mobileMenu.setAttribute('open', '');
      document.documentElement.classList.add('menu-open');
      menuToggle.setAttribute('aria-expanded', 'true');
    };
    const closeMenu = () => {
      if (mobileMenu.open && typeof mobileMenu.close === 'function') mobileMenu.close();
      else mobileMenu.removeAttribute('open');
    };
    menuToggle.addEventListener('click', openMenu);
    const menuClose = $('#menu-close');
    if (menuClose) menuClose.addEventListener('click', closeMenu);
    $$('[data-menu-link]', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => closeMenu());
    });
    mobileMenu.addEventListener('close', () => {
      document.documentElement.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
    mobileMenu.addEventListener('click', (event) => {
      if (event.target === mobileMenu) closeMenu();
    });
  }

  /* ---------- Gallery filters + lightbox ---------- */
  const galleryButtons = $$('[data-gallery-filter]');
  const shots = $$('#gallery .shot');
  const galleryCount = $('#gallery-count');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxTitle = $('#lightbox-title');
  const lightboxDesc = $('#lightbox-desc');
  const lightboxCounter = $('#lightbox-counter');
  const lightboxPrev = $('#lightbox-prev');
  const lightboxNext = $('#lightbox-next');
  const lightboxClose = $('#lightbox-close');
  let visibleShots = shots.slice();
  let lightboxIndex = 0;
  let lastLightboxFocus = null;

  const applyGalleryFilter = (filter) => {
    galleryButtons.forEach((btn) => {
      const active = btn.dataset.galleryFilter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    visibleShots = [];
    shots.forEach((shot) => {
      const show = filter === 'all' || shot.dataset.category === filter;
      shot.classList.toggle('is-hidden', !show);
      if (show) visibleShots.push(shot);
    });
    if (galleryCount) {
      galleryCount.textContent = `${visibleShots.length} ${visibleShots.length === 1 ? 'captura exibida' : 'capturas exibidas'}.`;
    }
  };
  galleryButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyGalleryFilter(btn.dataset.galleryFilter));
  });

  const renderLightbox = () => {
    const shot = visibleShots[lightboxIndex];
    if (!shot || !lightboxImg) return;
    const num = shot.dataset.shot;
    const title = shot.dataset.title || '';
    const desc = shot.dataset.desc || '';
    lightboxImg.src = `assets/img/shots/shot-${num}.jpg`;
    lightboxImg.alt = desc ? `${title}: ${desc}` : title;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${String(lightboxIndex + 1).padStart(2, '0')} / ${String(visibleShots.length).padStart(2, '0')}`;
    }
  };

  const openLightbox = (shotEl) => {
    if (!lightbox || !shotEl) return;
    lastLightboxFocus = shotEl;
    lightboxIndex = Math.max(0, visibleShots.indexOf(shotEl));
    renderLightbox();
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open', '');
  };

  const stepLightbox = (direction) => {
    if (!visibleShots.length) return;
    lightboxIndex = (lightboxIndex + direction + visibleShots.length) % visibleShots.length;
    renderLightbox();
  };

  shots.forEach((shot) => {
    shot.addEventListener('click', () => openLightbox(shot));
  });
  if (lightbox) {
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));
    if (lightboxClose) lightboxClose.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      }
    });
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('close', () => {
      if (lastLightboxFocus && typeof lastLightboxFocus.focus === 'function') {
        lastLightboxFocus.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- Language change ---------- */
  document.addEventListener('saguas:langchange', () => {
    if (lightbox && lightbox.open && visibleShots.length) renderLightbox();
  });

  /* ---------- Changelog dialog ---------- */  const changelogDialog = $('#changelog-dialog');
  const openChangelog = () => {
    if (!changelogDialog) return;
    if (typeof changelogDialog.showModal === 'function') changelogDialog.showModal();
    else changelogDialog.setAttribute('open', '');
  };
  $$('#open-changelog, [data-open-changelog]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openChangelog();
    });
  });
  if (changelogDialog) {
    const closeBtn = $('#changelog-close');
    if (closeBtn) closeBtn.addEventListener('click', () => changelogDialog.close());
    changelogDialog.addEventListener('click', (event) => {
      if (event.target === changelogDialog) changelogDialog.close();
    });
  }

  /* ---------- Footer shortcuts to filters ---------- */
  $$('[data-filter-link-gallery]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const filter = link.dataset.filterLinkGallery;
      event.preventDefault();
      applyGalleryFilter(filter);
      const target = document.getElementById('showcase');
      if (target) target.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto', block: 'start' });
    });
  });

  /* ---------- FAQ accordion ---------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- Copy SHA-256 ---------- */
  const copyBtn = $('#copy-sha');
  const copyStatus = $('#copy-status');
  if (copyBtn) {
    let copyTimer = null;
    const shaEl = $('[data-sha256]');
    copyBtn.addEventListener('click', async () => {
      const value = shaEl ? shaEl.textContent.trim() : '';
      if (!value) return;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const area = document.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand('copy');
          area.remove();
          if (!ok) throw new Error('copy failed');
        }
        copyBtn.classList.add('is-copied');
        copyBtn.setAttribute('aria-label', 'SHA-256 copiado');
        if (copyStatus) copyStatus.textContent = 'SHA-256 copiado.';
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          copyBtn.setAttribute('aria-label', 'Copiar SHA-256');
          if (copyStatus) copyStatus.textContent = '';
        }, 2400);
      } catch (error) {
        if (copyStatus) copyStatus.textContent = 'Não foi possível copiar. Selecione o hash manualmente.';
      }
    });
  }

  /* ---------- Emblem: travels from the hero logo to the footer logo ---------- */
  const emblem = $('#emblem');
  const slot = $('#emblem-slot');
  const heroLogo = $('.hero__logo');
  const colors = $('#emblem-colors');
  if (emblem && colors) {
    const paint = () => {
      const picked = $('input:checked', colors);
      if (picked) emblem.dataset.color = picked.value;
    };
    colors.addEventListener('change', paint);
    paint(); // browsers may restore the last choice on reload
  }
  const footerLogo = $('.footer__brand .brand__logo');
  if (emblem && slot && heroLogo && footerLogo && motionOK()) {
    const flight = document.createElement('div');
    flight.className = 'emblem-flight';
    flight.appendChild(emblem);
    document.body.appendChild(flight);
    // The emblem stands in for the S of both logos, so hide the printed ones
    document.documentElement.classList.add('has-flying-s');

    const clamp01 = (n) => Math.max(0, Math.min(1, n));
    const smooth = (n) => { const t = clamp01(n); return t * t * (3 - 2 * t); };
    const mix = (a, b, t) => a + (b - a) * t;

    let route = null;
    let scrolled = null; // eased scroll position
    let emblemFrame = 0;
    let pointer = null; // last mouse position, or null when there is none to follow
    const look = { x: 0, y: 0 }; // eased direction toward the mouse, -1 to 1
    const centre = { x: 0, y: 0 };
    const chase = { x: 0, y: 0, pull: 0 }; // eased mouse position and how strongly it attracts

    const measure = () => {
      const top = window.scrollY;
      const wide = document.documentElement.clientWidth;
      const tall = window.innerHeight;
      const box = slot.getBoundingClientRect();
      // Where the S sits inside a logo image, given its bounds as fractions of the image
      const dock = (image, [x0, y0, x1, y1]) => {
        const logo = image.getBoundingClientRect();
        return {
          x: logo.left + logo.width * (x0 + x1) / 2,
          y: logo.top + top + logo.height * (y0 + y1) / 2,
          scale: logo.height * (y1 - y0) / (box.height * 0.9715) // the mask has a small margin
        };
      };
      const start = dock(heroLogo, [1 / 755, 1 / 244, 157 / 755, 243 / 244]);
      const end = dock(footerLogo, [153 / 512, 65 / 512, 381 / 512, 418 / 512]);
      const featureAt = box.top + top + box.height / 2 - tall / 2;
      const last = document.documentElement.scrollHeight - tall;
      route = {
        start,
        end,
        wide,
        middle: tall / 2,
        slotX: box.left + box.width / 2,
        // Stacked layout: settle in the slot as soon as it shows, clear of the colour buttons
        arrive: Math.max(1, featureAt - (wide > 820 ? 70 : tall * 0.3)),
        slotY: wide > 820 ? 0 : box.top + top + box.height / 2,
        leave: featureAt + 70,
        // On short screens the footer logo scrolls on: land while it is still in view
        finish: Math.max(featureAt + 400, Math.min(last, end.y - 150)),
        width: box.width,
        height: box.height
      };
      emblem.style.width = `${box.width}px`;
    };

    const place = (at) => {
      const r = route;
      let x;
      let y;
      let scale;
      let opacity;
      let follow; // 0 stays on its route, 1 goes all the way to the mouse
      if (at <= r.leave) {
        // Hero logo straight to the feature section
        const t = clamp01(at / r.arrive);
        const e = smooth(t);
        x = mix(r.start.x, r.slotX, e);
        y = mix(r.start.y, Math.max(r.middle, Math.min(r.slotY - window.scrollY, r.middle * 1.7)), e);
        follow = Math.sin(t * Math.PI) * 0.5;
        scale = mix(r.start.scale, 1, e);
        opacity = 1 - Math.sin(t * Math.PI) * 0.45;
      } else {
        // Down the page as a backdrop, then small again beside the footer logo
        const length = r.finish - r.leave;
        const gone = at - r.leave;
        const landing = Math.min(900, length * 0.4);
        const land = smooth((gone - (length - landing)) / landing);
        const roam = smooth(gone / Math.min(500, length * 0.3));
        x = mix(mix(r.slotX, r.wide / 2, roam), r.end.x, land);
        y = mix(r.middle, r.end.y - Math.max(r.finish, window.scrollY), land);
        scale = mix(mix(1, 0.8, roam), r.end.scale, land);
        opacity = mix(mix(1, 0.3, roam), 1, smooth((land - 0.86) / 0.14));
        follow = roam * (1 - land) * 0.9;
      }
      x = mix(x, chase.x, follow * chase.pull);
      y = mix(y, chase.y, follow * chase.pull);
      centre.x = x;
      centre.y = y;
      // Lean toward the mouse as well as facing it
      x += look.x * 46 * scale * Math.min(1, scale);
      y += look.y * 34 * scale * Math.min(1, scale);
      emblem.style.transform = `translate(${(x - r.width / 2).toFixed(2)}px, ${(y - r.height / 2).toFixed(2)}px) scale(${scale.toFixed(4)})`;
      emblem.style.opacity = opacity.toFixed(3);
      emblem.style.setProperty('--tilt-x', `${(look.y * -30).toFixed(2)}deg`);
      emblem.style.setProperty('--tilt-y', `${(look.x * 42).toFixed(2)}deg`);
    };

    let lastFrame = 0;
    const step = (now) => {
      const goal = window.scrollY;
      // Same speed at any frame rate; the factors below are per 60 Hz frame
      const frames = lastFrame ? Math.min(60, (now - lastFrame) / 16.7) : 1;
      lastFrame = now;
      const ease = (factor) => 1 - Math.pow(1 - factor, frames);
      // Ease toward the goal so wheel steps are not jerky
      scrolled = scrolled === null ? goal : mix(scrolled, goal, ease(0.14));
      if (Math.abs(goal - scrolled) < 0.5) scrolled = goal;
      const aim = (from, to, reach) => Math.max(-1, Math.min(1, (to - from) / reach));
      const lookX = pointer ? aim(centre.x, pointer.x, route.wide * 0.45) : 0;
      const lookY = pointer ? aim(centre.y, pointer.y, route.middle) : 0;
      look.x = mix(look.x, lookX, ease(0.1));
      look.y = mix(look.y, lookY, ease(0.1));
      if (pointer) {
        if (chase.pull < 0.01) { chase.x = centre.x; chase.y = centre.y; }
        chase.x = mix(chase.x, pointer.x, ease(0.07));
        chase.y = mix(chase.y, pointer.y, ease(0.07));
      }
      chase.pull = mix(chase.pull, pointer ? 1 : 0, ease(0.06));
      place(scrolled);
      const chasing = pointer
        ? Math.abs(pointer.x - chase.x) + Math.abs(pointer.y - chase.y) > 0.5 || chase.pull < 0.995
        : chase.pull > 0.005;
      const settled = !chasing && scrolled === goal && Math.abs(lookX - look.x) + Math.abs(lookY - look.y) < 0.002;
      emblemFrame = settled ? 0 : requestAnimationFrame(step);
      if (settled) lastFrame = 0;
    };
    const requestStep = () => {
      if (!emblemFrame) emblemFrame = requestAnimationFrame(step);
    };
    const refresh = () => { measure(); requestStep(); };
    window.addEventListener('scroll', requestStep, { passive: true });
    window.addEventListener('resize', refresh, { passive: true });
    document.addEventListener('saguas:langchange', refresh);
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      requestStep();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      pointer = null;
      requestStep();
    });
    if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(document.body);
    refresh();
  }
})();
