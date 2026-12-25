/* ==========================================================================
   main.js — perender halaman statis
   Membaca window.SITE_DATA dari site-data.js, lalu membangun header, isi
   halaman, dan footer. Tidak ada dependensi eksternal dan tidak ada backend.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'pramudito-site-overrides-v1';
  const data = window.SITE_DATA;
  if (!data) {
    console.error(
      'SITE_DATA tidak ditemukan. Pastikan site-data.js dimuat sebelum main.js.'
    );
    return;
  }

  function mergeOverrides(target, source) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) return target;
    Object.keys(source).forEach((key) => {
      const incoming = source[key];
      if (
        incoming &&
        typeof incoming === 'object' &&
        !Array.isArray(incoming) &&
        target[key] &&
        typeof target[key] === 'object' &&
        !Array.isArray(target[key])
      ) {
        mergeOverrides(target[key], incoming);
      } else {
        target[key] = incoming;
      }
    });
    return target;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) mergeOverrides(data, JSON.parse(saved));
  } catch (error) {
    console.warn('Perubahan lokal tidak dapat dibaca. Memakai konten awal.');
  }

  const pageKey = document.body.dataset.page || 'index';
  const page = data.pages ? data.pages[pageKey] : null;
  if (!page) {
    console.error('Halaman tidak ditemukan di site-data.js:', pageKey);
    return;
  }

  const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  function esc(value) {
    return String(value == null ? '' : value).replace(
      /[&<>"']/g,
      (character) => HTML_ESCAPES[character]
    );
  }

  function tag(text, variant) {
    const modifier = variant ? ' tag--' + variant : '';
    return `<span class="tag${modifier}">${esc(text)}</span>`;
  }

  function previewTag() {
    return tag(data.preview.short, 'preview');
  }

  const arrow = '<span class="icon-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12h14m-7-7 7 7-7 7"></path></svg></span>';
  const externalArrow = '<span class="icon-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M7 17 17 7M7 7h10v10"></path></svg></span>';

  function btn(label, href, variant, withArrow) {
    const variantClass = variant ? ' btn--' + variant : '';
    return `<a class="btn${variantClass}" href="${esc(href)}">${esc(label)}${
      withArrow === false ? '' : arrow
    }</a>`;
  }

  function safeHttpsUrl(value) {
    if (typeof value !== 'string' || value.trim() === '') return '';
    try {
      const url = new URL(value.trim());
      return url.protocol === 'https:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }

  function safeImageSource(value) {
    if (typeof value !== 'string') return '';
    const source = value.trim();
    if (/^assets\/[a-z0-9_./-]+$/i.test(source)) return source;
    if (/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/]+={0,2}$/i.test(source)) {
      return source;
    }
    return '';
  }

  function whatsappText() {
    return safeHttpsUrl(data.contact.whatsappUrl)
      ? data.ui.channelAvailable
      : data.ui.channelUnconfigured;
  }

  function projectMeta(project) {
    const labels = data.ui.projectMeta;
    const empty = data.pages.proyek.grid.empty;
    const resultEmpty = data.pages.proyek.grid.resultEmpty;
    return `<dl class="project-meta">
      <div><dt>${esc(labels.location)}</dt><dd>${
        project.location ? esc(project.location) : esc(empty)
      }</dd></div>
      <div><dt>${esc(labels.year)}</dt><dd>${
        project.year ? esc(project.year) : esc(empty)
      }</dd></div>
      <div><dt>${esc(labels.result)}</dt><dd>${
        project.result ? esc(project.result) : esc(resultEmpty)
      }</dd></div>
    </dl>`;
  }

  function renderProjectArt(label, index, featured) {
    const images = (data.assets && data.assets.projectImages) || [];
    const source = safeImageSource(images[index]);
    const style = featured ? 'project-art--feature' : `project-art--${(index % 3) + 1}`;
    const imageClass = source ? ' project-art--has-image' : '';
    const featureClass = featured ? 'feature__art ' : '';
    const image = source
      ? `<img class="project-art__image" src="${esc(source)}" alt="" loading="lazy" decoding="async">`
      : '';
    const floatingTag = featured ? '' : tag(data.preview.short, 'floating');
    return `<div class="${featureClass}project-art ${style}${imageClass}">
      ${image}
      ${floatingTag}
      <span class="project-art__label">${esc(label)}</span>
    </div>`;
  }

  function brandMarkup() {
    const logo = safeImageSource(data.assets && data.assets.logoImage);
    const mark = logo
      ? `<span class="brand__mark brand__mark--image" aria-hidden="true"><img src="${esc(
          logo
        )}" alt="" width="40" height="40"></span>`
      : `<span class="brand__mark" aria-hidden="true">${esc(
          data.brand.initial
        )}</span>`;

    return `<a class="brand" href="index.html" aria-label="${esc(
      data.brand.name
    )} — Beranda">
      ${mark}
      <span class="brand__text">
        <strong>${esc(data.brand.name)}</strong>
        <span>${esc(data.brand.role)}</span>
      </span>
    </a>`;
  }

  function renderPreviewBar() {
    return `<div class="preview-bar">
      <div class="shell preview-bar__inner">
        <span class="tag tag--invert">${esc(data.preview.label)}</span>
        <p>${esc(data.preview.banner)}</p>
      </div>
    </div>`;
  }

  function renderHeader() {
    const items = data.nav
      .map((item) => {
        const isActive = item.id === pageKey;
        const classes =
          'site-nav__link' + (isActive ? ' is-active' : '');
        const current = isActive ? ' aria-current="page"' : '';
        return `<li><a class="${classes}" href="${esc(item.href)}"${current}>${esc(
          item.label
        )}</a></li>`;
      })
      .join('');

    return `<div class="shell header__inner">
      ${brandMarkup()}
      <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <span class="nav-toggle__lines" aria-hidden="true"></span>
        <span class="sr-only">${esc(data.ui.menuOpen)}</span>
      </button>
      <nav class="site-nav" id="site-nav" aria-label="${esc(
        data.ui.mainNav
      )}" data-open="false">
        <ul class="site-nav__list">
          ${items}
          <li class="site-nav__cta">${btn(
            data.navCta.label,
            data.navCta.href,
            'dark btn--sm',
            false
          )}</li>
        </ul>
      </nav>
    </div>`;
  }

  function renderFooter() {
    const navItems = data.nav
      .map(
        (item) =>
          `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`
      )
      .join('');
    const year = new Date().getFullYear();
    const email = data.contact.email
      ? esc(data.contact.email)
      : esc(data.ui.channelMissing);
    const location = data.contact.location
      ? esc(data.contact.location)
      : esc(data.ui.channelMissing);

    return `<div class="shell">
      <div class="footer__grid">
        <div class="footer__brand">
          ${brandMarkup()}
          <p>${esc(data.brand.tagline)}</p>
          ${previewTag()}
        </div>
        <nav class="footer__nav" aria-label="${esc(data.ui.footerNav)}">
          <h2 class="footer__title">${esc(data.ui.footerPages)}</h2>
          <ul>${navItems}</ul>
        </nav>
        <div>
          <h2 class="footer__title">${esc(data.ui.footerContact)}</h2>
          <ul class="footer__contact">
            <li><span>${esc(data.ui.channels.whatsapp)}</span><strong>${esc(
              whatsappText()
            )}</strong></li>
            <li><span>${esc(data.ui.channels.email)}</span><strong>${email}</strong></li>
            <li><span>${esc(data.ui.channels.location)}</span><strong>${location}</strong></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© ${year} ${esc(data.brand.name)}. ${esc(data.footer.note)}</p>
        <p>${esc(data.footer.disclaimer)}</p>
      </div>
    </div>`;
  }

  function sectionHead(block, metaMarkup, titleId) {
    const id = titleId ? ` id="${esc(titleId)}"` : '';
    const lead = block.lead
      ? `<p class="section-lead">${esc(block.lead)}</p>`
      : '';
    return `<div class="section-head">
      <div>
        <h2 class="h2"${id}>${esc(block.title)}</h2>
        ${lead}
      </div>
      ${metaMarkup ? `<div class="section-head__meta">${metaMarkup}</div>` : ''}
    </div>`;
  }

  function pageHero(hero) {
    return `<header class="page-hero shell">
      <div class="page-hero__meta">${previewTag()}</div>
      <h1>${esc(hero.headline)}</h1>
      <p class="page-hero__lead">${esc(hero.lead)}</p>
    </header>`;
  }

  function renderCtaBand() {
    const cta = data.sharedCta;
    return `<section class="cta-band" aria-labelledby="cta-title">
      <div class="shell cta-band__inner">
        <div class="cta-band__body">
          <h2 id="cta-title">${esc(cta.title)}</h2>
          <p>${esc(cta.text)}</p>
        </div>
        <div class="cta-band__actions">
          ${btn(cta.label, cta.href, 'light')}
          <p class="micro micro--light">${esc(data.contact.note)}</p>
        </div>
      </div>
    </section>`;
  }

  function renderHome(p) {
    const project = data.projects && data.projects[0];
    const heroImage = safeImageSource(p.hero.image) || 'assets/hero-handshake.png';
    const profileImage = safeImageSource(data.assets && data.assets.profileImage);
    const focusCards = data.focusAreas
      .map(
        (area) => `<a class="focus-card" href="fokus.html#${esc(
          area.id
        )}">
          <h3>${esc(area.title)}</h3>
          <p>${esc(area.summary)}</p>
          <span class="focus-card__more">Lihat tema ${arrow}</span>
        </a>`
      )
      .join('');

    const principles = data.principles
      .map(
        (principle, index) => `<li class="principle">
          <span class="principle__num" aria-hidden="true">${String(
            index + 1
          ).padStart(2, '0')}</span>
          <h3>${esc(principle.title)}</h3>
          <p>${esc(principle.text)}</p>
        </li>`
      )
      .join('');

    const paragraphs = p.aboutTeaser.paragraphs
      .map((text) => `<p>${esc(text)}</p>`)
      .join('');

    const feature = project
      ? `<article class="feature">
          ${renderProjectArt(p.projectPreview.artLabel, 0, true)}
          <div class="feature__body">
            <h3>${esc(project.title)}</h3>
            <p>${esc(project.summary)}</p>
            ${projectMeta(project)}
            <a class="link-arrow" href="${esc(
              p.projectPreview.linkHref
            )}">${esc(p.projectPreview.linkLabel)} ${arrow}</a>
          </div>
        </article>`
      : '';

    return `
      <section class="hero shell" aria-labelledby="hero-title">
        <div class="hero__copy">
          <h1 class="display" id="hero-title">${esc(p.hero.headline)} <em class="serif">${esc(
            p.hero.accent
          )}</em></h1>
          <p class="hero__lead">${esc(p.hero.lead)}</p>
          <div class="hero__actions">
            ${btn(p.hero.primary.label, p.hero.primary.href, 'dark')}
            <a class="hero__secondary-link" href="${esc(
              p.hero.secondary.href
            )}">${esc(p.hero.secondary.label)} ${arrow}</a>
          </div>
          <p class="micro hero__note">${esc(data.contact.note)}</p>
        </div>
        <figure class="hero__figure">
          <div class="hero__media">
            <img src="${esc(heroImage)}" alt="${esc(
              p.hero.imageAlt
            )}" width="400" height="500" fetchpriority="high" decoding="async">
          </div>
          <figcaption class="hero__caption">
            ${previewTag()}
            <span>${esc(p.hero.caption)}</span>
          </figcaption>
        </figure>
      </section>

      <section class="statement">
        <div class="shell statement__grid">
          <div class="statement__intro">
            <blockquote><p>“${esc(p.statement.quote)}”</p></blockquote>
          </div>
          <div class="statement__body">
            <p class="lead">${esc(p.statement.text)}</p>
            <ul class="principles">${principles}</ul>
          </div>
        </div>
      </section>

      <section class="section shell">
        ${sectionHead(
          {
            eyebrow: p.aboutTeaser.eyebrow,
            title: p.aboutTeaser.title,
          },
          previewTag(),
          'about-teaser-title'
        )}
        <div class="split">
          <div class="monogram-panel${profileImage ? ' monogram-panel--has-image' : ''}">
            ${profileImage
              ? `<img class="panel-image" src="${esc(profileImage)}" alt="" loading="lazy" decoding="async">`
              : `<span class="monogram-panel__mark" aria-hidden="true">${esc(data.brand.initial)}</span>`}
            <div class="monogram-panel__footer">
              ${previewTag()}
              <span>${esc(p.aboutTeaser.monogramNote)}</span>
            </div>
          </div>
          <div class="prose">
            ${paragraphs}
            <a class="link-arrow" href="${esc(
              p.aboutTeaser.linkHref
            )}">${esc(p.aboutTeaser.linkLabel)} ${arrow}</a>
          </div>
        </div>
      </section>

      <section class="section shell">
        ${sectionHead(p.focusPreview, previewTag(), 'focus-preview-title')}
        <div class="focus-grid">${focusCards}</div>
      </section>

      ${
        feature
          ? `<section class="section shell">
              ${sectionHead(
                p.projectPreview,
                previewTag(),
                'project-preview-title'
              )}
              ${feature}
            </section>`
          : ''
      }

      ${renderCtaBand()}
    `;
  }

  function renderTentang(p) {
    const profileImage = safeImageSource(data.assets && data.assets.profileImage);
    const paragraphs = p.profile.paragraphs
      .map((text) => `<p>${esc(text)}</p>`)
      .join('');

    const principles = data.principles
      .map(
        (principle, index) => `<li class="principle">
          <span class="principle__num" aria-hidden="true">${String(
            index + 1
          ).padStart(2, '0')}</span>
          <h3>${esc(principle.title)}</h3>
          <p>${esc(principle.text)}</p>
        </li>`
      )
      .join('');

    const limits = data.limits
      .map((limit) => `<li>${esc(limit)}</li>`)
      .join('');

    return `
      ${pageHero(p.hero)}

      <section class="section shell" aria-labelledby="profil-title">
        <div class="split split--profile">
          <div class="portrait-panel${profileImage ? ' portrait-panel--has-image' : ''}">
            ${profileImage
              ? `<img class="panel-image" src="${esc(profileImage)}" alt="" loading="lazy" decoding="async">`
              : `<span class="portrait-panel__mark" aria-hidden="true">${esc(data.brand.initial)}</span>`}
            <div class="portrait-panel__footer">
              ${previewTag()}
              <span>${esc(p.profile.portraitNote)}</span>
            </div>
          </div>
          <div class="prose">
            <div class="prose__meta">
              ${previewTag()}
              <span class="micro">${esc(p.profile.badge)}</span>
            </div>
            <h2 id="profil-title">${esc(p.profile.title)}</h2>
            ${paragraphs}
          </div>
        </div>
      </section>

      <section class="section shell" aria-labelledby="prinsip-title">
        ${sectionHead(
          {
            eyebrow: data.ui.principlesEyebrow,
            title: data.ui.principles,
          },
          tag(data.ui.principlesBadge, 'preview'),
          'prinsip-title'
        )}
        <ul class="principles">${principles}</ul>
      </section>

      <section class="section shell">
        <div class="notice notice--warm">
          <div class="notice__body">
            <h2>${esc(p.credential.title)}</h2>
            <p>${esc(p.credential.body)}</p>
          </div>
          ${tag(data.ui.principlesBadge, 'preview')}
        </div>
      </section>

      <section class="section shell">
        <div class="split">
          <div>
            <h2 class="h2">${esc(p.limitsTitle)}</h2>
          </div>
          <ul class="limits__list">${limits}</ul>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  function renderFokus(p) {
    const rows = data.focusAreas
      .map(
        (area, index) => `<article class="focus-row" id="${esc(
          area.id
        )}" aria-labelledby="area-${esc(area.id)}">
          <div class="focus-row__index">
            <span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            ${tag(p.areas.tag, 'preview')}
          </div>
          <div class="focus-row__content">
            <h2 id="area-${esc(area.id)}">${esc(area.title)}</h2>
            <p>${esc(area.summary)}</p>
          </div>
          <div class="focus-row__questions">
            <p class="question-label">${esc(p.areas.questionLabel)}</p>
            <ul class="question-list">
              ${area.questions.map((question) => `<li>${esc(question)}</li>`).join('')}
            </ul>
          </div>
        </article>`
      )
      .join('');

    const steps = data.workflow
      .map(
        (step, index) => `<li class="step">
          <span class="step__num" aria-hidden="true">${String(
            index + 1
          ).padStart(2, '0')}</span>
          <h3>${esc(step.title)}</h3>
          <p>${esc(step.text)}</p>
        </li>`
      )
      .join('');

    return `
      ${pageHero(p.hero)}

      <section class="section section--tight shell">
        <div class="notice notice--warm">
          <div class="notice__body">
            <h2>${esc(p.notice.title)}</h2>
            <p>${esc(p.notice.body)}</p>
          </div>
          ${previewTag()}
        </div>
      </section>

      <section class="section shell">
        ${sectionHead(p.areas, previewTag(), 'tema-title')}
        ${rows}
      </section>

      <section class="section shell">
        ${sectionHead(p.workflow, previewTag(), 'alur-title')}
        <ol class="workflow">${steps}</ol>
      </section>

      ${renderCtaBand()}
    `;
  }

  function renderProyek(p) {
    const cards = data.projects
      .map(
        (project, index) => `<article class="project-card">
          ${renderProjectArt(p.grid.artLabel, index, false)}
          <div class="project-card__body">
            <h3>${esc(project.title)}</h3>
            <p>${esc(project.summary)}</p>
            ${projectMeta(project)}
          </div>
        </article>`
      )
      .join('');

    const standards = p.standards.items
      .map((item) => `<li>${esc(item)}</li>`)
      .join('');

    return `
      ${pageHero(p.hero)}

      <section class="section section--tight shell">
        <div class="notice notice--warm">
          <div class="notice__body">
            <h2>${esc(p.notice.title)}</h2>
            <p>${esc(p.notice.body)}</p>
          </div>
          ${previewTag()}
        </div>
      </section>

      <section class="section shell" aria-labelledby="proyek-grid-title">
        ${sectionHead(p.grid, previewTag(), 'proyek-grid-title')}
        <div class="project-grid">${cards}</div>
      </section>

      <section class="section shell" aria-labelledby="standar-title">
        <div class="split">
          <div>
            <h2 class="h2" id="standar-title">${esc(
              p.standards.title
            )}</h2>
          </div>
          <ul class="limits__list">${standards}</ul>
        </div>
      </section>

      ${renderCtaBand()}
    `;
  }

  function renderKontak(p) {
    const whatsappUrl = safeHttpsUrl(data.contact.whatsappUrl);
    const whatsappAction = whatsappUrl
      ? `<a class="btn btn--light" href="${esc(
          whatsappUrl
        )}" target="_blank" rel="noopener noreferrer">${esc(
          p.panel.ctaLabel
        )} ${externalArrow}</a>`
      : `<span class="btn btn--disabled" aria-disabled="true">${esc(
          p.panel.disabledLabel
        )}</span>`;

    const email = data.contact.email
      ? esc(data.contact.email)
      : esc(data.ui.channelMissing);
    const location = data.contact.location
      ? esc(data.contact.location)
      : esc(data.ui.channelMissing);

    const before = p.before.items
      .map((item) => `<li>${esc(item)}</li>`)
      .join('');

    return `
      ${pageHero(p.hero)}

      <section class="section contact-section shell" id="hubungi" aria-labelledby="hubungi-title">
        <div class="contact-panel">
          <div class="contact-panel__main">
            <h2 id="hubungi-title">${esc(p.panel.title)}</h2>
            <p class="contact-panel__lead">${esc(p.panel.lead)}</p>
            <div class="contact-panel__actions">${whatsappAction}</div>
            <p class="micro micro--light">${esc(data.contact.note)}</p>
          </div>
          <div class="contact-panel__side">
            <h3>${esc(p.panel.sideTitle)}</h3>
            <ul class="channel-list">
              <li><span>${esc(data.ui.channels.whatsapp)}</span><strong>${esc(
                whatsappText()
              )}</strong></li>
              <li><span>${esc(data.ui.channels.email)}</span><strong>${email}</strong></li>
              <li><span>${esc(data.ui.channels.location)}</span><strong>${location}</strong></li>
            </ul>
            <p class="micro micro--light">${esc(data.contact.channelNote)}</p>
          </div>
        </div>
      </section>

      <section class="section shell">
        <div class="contact-grid">
          <div class="notice notice--warm">
            <div class="notice__body">
              <h2>${esc(p.config.title)}</h2>
              <p>${esc(p.config.body)}</p>
            </div>
          </div>
          <div>
            <h2>${esc(p.before.title)}</h2>
            <ul class="check-list">${before}</ul>
          </div>
        </div>
      </section>
    `;
  }

  const renderers = {
    index: renderHome,
    tentang: renderTentang,
    fokus: renderFokus,
    proyek: renderProyek,
    kontak: renderKontak,
  };

  const previewHost = document.getElementById('preview-banner');
  if (previewHost) previewHost.innerHTML = renderPreviewBar();

  const headerHost = document.getElementById('site-header');
  if (headerHost) headerHost.innerHTML = renderHeader();

  const footerHost = document.getElementById('site-footer');
  if (footerHost) footerHost.innerHTML = renderFooter();

  const main = document.getElementById('main');
  if (main && renderers[pageKey]) {
    main.innerHTML = renderers[pageKey](page);
  }

  document.title = page.meta.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', page.meta.description);

  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    const label = navToggle.querySelector('.sr-only');

    const setOpen = (open) => {
      siteNav.dataset.open = String(open);
      navToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
      if (label) label.textContent = open ? data.ui.menuClose : data.ui.menuOpen;
    };

    navToggle.addEventListener('click', () => {
      setOpen(siteNav.dataset.open !== 'true');
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.dataset.open === 'true') {
        setOpen(false);
        navToggle.focus();
      }
    });

    const desktopQuery = window.matchMedia('(min-width: 861px)');
    const handleDesktop = (event) => {
      if (event.matches) setOpen(false);
    };

    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', handleDesktop);
    } else if (typeof desktopQuery.addListener === 'function') {
      desktopQuery.addListener(handleDesktop);
    }
  }

  if (window.location.hash) {
    let target = null;
    try {
      target = document.getElementById(
        decodeURIComponent(window.location.hash.slice(1))
      );
    } catch (error) {
      target = null;
    }

    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }
  }
})();
