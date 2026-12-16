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
    const probe = window.scrollY + window.innerHeight * 0.32;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.offsetTop <= probe) current = section;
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

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$('.reveal');
  if (!('IntersectionObserver' in window) || !motionOK()) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Feature filters ---------- */
  const featureButtons = $$('[data-feature-filter]');
  const featureCards = $$('#features-grid .feature-card');
  const featureCount = $('#feature-count');

  const setFeatureFilter = (filter) => {
    let count = 0;
    featureButtons.forEach((btn) => {
      const active = btn.dataset.featureFilter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    featureCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        count += 1;
        card.classList.add('is-visible');
      }
    });
    if (featureCount) {
      featureCount.textContent = `${count} ${count === 1 ? 'recurso exibido' : 'recursos exibidos'}.`;
    }
  };
  featureButtons.forEach((btn) => {
    btn.addEventListener('click', () => setFeatureFilter(btn.dataset.featureFilter));
  });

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
  $$('[data-filter-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const filter = link.dataset.filterLink;
      event.preventDefault();
      setFeatureFilter(filter);
      const target = document.getElementById('features');
      if (target) target.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto', block: 'start' });
    });
  });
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

  /* ---------- Hero spotlight ---------- */
  const hero = $('#home');
  if (hero && motionOK() && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let spotTicking = false;
    hero.addEventListener('pointermove', (event) => {
      if (spotTicking) return;
      spotTicking = true;
      requestAnimationFrame(() => {
        spotTicking = false;
        const rect = hero.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        hero.style.setProperty('--mx', x.toFixed(3));
      });
    }, { passive: true });
  }
})();
