/* Editor konten khusus localhost. Perubahan disimpan di localStorage browser ini. */
(function () {
  'use strict';

  const STORAGE_KEY = 'pramudito-site-overrides-v1';
  const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;
  const MAX_OUTPUT_DATA_URL_LENGTH = 520000;
  const MAX_IMAGE_DIMENSION = 1600;
  const baseData = window.SITE_DATA;
  const pagePicker = document.getElementById('page-picker');
  const fieldsHost = document.getElementById('editor-fields');
  const assetsHost = document.getElementById('asset-manager');
  const status = document.getElementById('save-status');
  const root = document.getElementById('dashboard-root');
  const localOnly = document.getElementById('local-only');
  const previewLink = document.getElementById('preview-link');

  const PAGE_LABELS = {
    umum: 'Umum',
    index: 'Beranda',
    tentang: 'Tentang',
    fokus: 'Fokus',
    proyek: 'Proyek',
    kontak: 'Kontak',
    aset: 'Aset gambar',
  };

  const FIELD_LABELS = {
    name: 'Nama tampilan',
    role: 'Keterangan profesi',
    tagline: 'Kalimat singkat',
    label: 'Teks tombol/menu',
    title: 'Judul',
    headline: 'Judul utama',
    accent: 'Kata penekanan',
    eyebrow: 'Label kecil',
    lead: 'Teks pengantar',
    text: 'Isi teks',
    summary: 'Ringkasan',
    quote: 'Kutipan',
    body: 'Isi penjelasan',
    paragraphs: 'Paragraf profil',
    badge: 'Label pendamping',
    portraitNote: 'Keterangan foto profil',
    monogramNote: 'Keterangan foto profil',
    questionLabel: 'Judul daftar pertanyaan',
    questions: 'Pertanyaan',
    items: 'Daftar poin',
    location: 'Lokasi proyek',
    year: 'Tahun proyek',
    result: 'Hasil yang boleh ditampilkan',
    category: 'Kategori',
    disabledLabel: 'Label tombol saat belum aktif',
    ctaLabel: 'Label tombol WhatsApp',
    sideTitle: 'Judul informasi kanal',
    channelNote: 'Catatan kanal kontak',
    note: 'Catatan',
    banner: 'Pesan penanda pratinjau',
    imageAlt: 'Deskripsi gambar untuk aksesibilitas',
    imageNote: 'Catatan gambar',
    disclaimer: 'Catatan footer',
    footerPages: 'Judul daftar halaman',
    footerContact: 'Judul status kontak',
    initial: 'Huruf logo',
    email: 'Alamat email',
    whatsappUrl: 'Tautan WhatsApp/chatbot resmi',
  };

  const EDIT_SECTIONS = {
    umum: [
      ['Identitas personal', 'brand'],
      ['Menu halaman', 'nav'],
      ['Tombol navigasi', 'navCta'],
      ['Kontak dan WhatsApp', 'contact'],
      ['Label pratinjau', 'preview'],
      ['Ajakan kontak bersama', 'sharedCta'],
      ['Footer', 'footer'],
    ],
    index: [
      ['Pembuka dan tombol', 'pages.index.hero'],
      ['Pernyataan utama', 'pages.index.statement'],
      ['Cuplikan profil', 'pages.index.aboutTeaser'],
      ['Cuplikan fokus', 'pages.index.focusPreview'],
      ['Cuplikan proyek', 'pages.index.projectPreview'],
      ['Prinsip kerja', 'principles'],
      ['Tema fokus', 'focusAreas'],
      ['Kartu proyek', 'projects'],
    ],
    tentang: [
      ['Judul halaman', 'pages.tentang.hero'],
      ['Profil singkat', 'pages.tentang.profile'],
      ['Kredensial', 'pages.tentang.credential'],
      ['Prinsip kerja', 'principles'],
      ['Batas publikasi', 'limits'],
    ],
    fokus: [
      ['Judul dan pengantar', 'pages.fokus.hero'],
      ['Catatan pratinjau', 'pages.fokus.notice'],
      ['Judul daftar tema', 'pages.fokus.areas'],
      ['Tema dan pertanyaan', 'focusAreas'],
      ['Alur percakapan', 'pages.fokus.workflow'],
      ['Langkah alur', 'workflow'],
    ],
    proyek: [
      ['Judul dan pengantar', 'pages.proyek.hero'],
      ['Catatan proyek', 'pages.proyek.notice'],
      ['Judul kartu proyek', 'pages.proyek.grid'],
      ['Data kartu proyek', 'projects'],
      ['Standar publikasi', 'pages.proyek.standards'],
    ],
    kontak: [
      ['Judul dan pengantar', 'pages.kontak.hero'],
      ['Panel WhatsApp', 'pages.kontak.panel'],
      ['Catatan konfigurasi', 'pages.kontak.config'],
      ['Panduan sebelum menghubungi', 'pages.kontak.before'],
      ['Kanal kontak', 'contact'],
    ],
  };

  const ASSET_FIELDS = [
    {
      label: 'Logo / simbol',
      note: 'Gambar kecil di sebelah nama pada bagian atas situs.',
      path: 'assets.logoImage',
      previewUrl: 'index.html',
      previewLabel: 'Beranda',
    },
    {
      label: 'Foto utama beranda',
      note: 'Gambar besar pada halaman pembuka.',
      path: 'pages.index.hero.image',
      previewUrl: 'index.html',
      previewLabel: 'Beranda',
    },
    {
      label: 'Foto profil',
      note: 'Dipakai pada bagian Tentang dan cuplikan profil di Beranda.',
      path: 'assets.profileImage',
      previewUrl: 'tentang.html',
      previewLabel: 'Tentang',
    },
    {
      label: 'Gambar proyek 1',
      note: 'Dipakai pada cuplikan proyek di Beranda dan kartu pertama.',
      path: 'assets.projectImages.0',
      previewUrl: 'proyek.html#proyek-grid-title',
      previewLabel: 'Proyek',
    },
    {
      label: 'Gambar proyek 2',
      note: 'Dipakai pada kartu proyek kedua.',
      path: 'assets.projectImages.1',
      previewUrl: 'proyek.html#proyek-grid-title',
      previewLabel: 'Proyek',
    },
    {
      label: 'Gambar proyek 3',
      note: 'Dipakai pada kartu proyek ketiga.',
      path: 'assets.projectImages.2',
      previewUrl: 'proyek.html#proyek-grid-title',
      previewLabel: 'Proyek',
    },
  ];

  const PREVIEW_URLS = {
    index: 'index.html',
    tentang: 'tentang.html',
    fokus: 'fokus.html',
    proyek: 'proyek.html',
    kontak: 'kontak.html',
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[char]);
  }

  function mergeKnown(target, source) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) return target;
    Object.keys(target).forEach((key) => {
      if (!Object.prototype.hasOwnProperty.call(source, key)) return;
      const incoming = source[key];
      const current = target[key];
      if (Array.isArray(current) && Array.isArray(incoming)) {
        target[key] = incoming;
      } else if (
        current && typeof current === 'object' && !Array.isArray(current) &&
        incoming && typeof incoming === 'object' && !Array.isArray(incoming)
      ) {
        mergeKnown(current, incoming);
      } else if (typeof current === typeof incoming) {
        target[key] = incoming;
      }
    });
    return target;
  }

  function readSavedData() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(baseData);
      return mergeKnown(clone(baseData), JSON.parse(raw));
    } catch (error) {
      return clone(baseData);
    }
  }

  let draft = readSavedData();
  let hasUnsavedChanges = false;

  function valueAt(object, path) {
    return path.split('.').reduce((current, part) => current == null ? undefined : current[part], object);
  }

  function setValueAt(object, path, value) {
    const parts = path.split('.');
    const finalKey = parts.pop();
    const parent = parts.reduce((current, part) => current[part], object);
    if (!parent || typeof parent !== 'object') throw new Error('Lokasi data tidak valid.');
    parent[finalKey] = value;
  }

  function humanize(key) {
    return FIELD_LABELS[key] || key
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[_-]/g, ' ')
      .replace(/^./, (char) => char.toUpperCase());
  }

  function labelFor(path, key, arrayIndex) {
    if (arrayIndex != null) {
      const base = FIELD_LABELS[key] || humanize(key);
      return `${base} ${arrayIndex + 1}`;
    }
    return FIELD_LABELS[key] || humanize(key);
  }

  function editableString(path, value, label, key) {
    const pathAttr = escapeHtml(path);
    const text = escapeHtml(value);
    const isLong = value.length > 88;
    const type = key === 'whatsappUrl' ? 'url' : key === 'email' ? 'email' : 'text';
    const hint = key === 'whatsappUrl'
      ? '<small class="dashboard-hint">Gunakan tautan resmi berawalan https://. Jangan masukkan nomor yang belum dikonfirmasi.</small>'
      : '';
    const control = isLong
      ? `<textarea class="dashboard-textarea" data-path="${pathAttr}" rows="4">${text}</textarea>`
      : `<input class="dashboard-input" data-path="${pathAttr}" type="${type}" value="${text}" autocomplete="off">`;
    return `<label class="dashboard-input-wrap"><span>${escapeHtml(label)}</span>${control}${hint}</label>`;
  }

  function renderNode(value, path, key, depth) {
    if (['id', 'href', 'image', 'initial', 'domain', 'meta'].includes(key)) return '';
    if (typeof value === 'string') {
      return editableString(path, value, humanize(key), key);
    }
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return `<p class="dashboard-empty">Belum ada isi pada bagian ${escapeHtml(humanize(key).toLowerCase())}.</p>`;
      }
      const children = value.map((item, index) => {
        const itemPath = `${path}.${index}`;
        if (item && typeof item === 'object' && !Array.isArray(item)) {
          const summary = item.title || item.label || `${humanize(key)} ${index + 1}`;
          const fields = Object.keys(item)
            .map((childKey) => renderNode(item[childKey], `${itemPath}.${childKey}`, childKey, depth + 1))
            .join('');
          return `<details class="dashboard-group dashboard-group--nested"><summary>${escapeHtml(summary)}</summary><div class="dashboard-group__fields">${fields || '<p class="dashboard-empty">Tidak ada teks yang bisa diedit.</p>'}</div></details>`;
        }
        if (typeof item === 'string') {
          return editableString(itemPath, item, `${humanize(key)} ${index + 1}`, key);
        }
        return '';
      }).join('');
      return `<fieldset class="dashboard-array"><legend>${escapeHtml(humanize(key))}</legend>${children}</fieldset>`;
    }
    if (value && typeof value === 'object') {
      const children = Object.keys(value)
        .map((childKey) => renderNode(value[childKey], `${path}.${childKey}`, childKey, depth + 1))
        .join('');
      return depth === 0
        ? children
        : `<div class="dashboard-group__fields">${children || '<p class="dashboard-empty">Tidak ada teks yang bisa diedit.</p>'}</div>`;
    }
    return '';
  }

  function renderPageEditor(key) {
    const target = document.getElementById('editor-title');
    target.textContent = PAGE_LABELS[key] || key;
    fieldsHost.hidden = false;
    assetsHost.hidden = true;
    assetsHost.innerHTML = '';

    const sections = EDIT_SECTIONS[key] || [];
    fieldsHost.innerHTML = sections.map(([label, path], index) => {
      const value = valueAt(draft, path);
      const body = renderNode(value, path, path.split('.').pop(), 0);
      return `<details class="dashboard-group"${index === 0 ? ' open' : ''}><summary>${escapeHtml(label)}</summary><div class="dashboard-group__fields">${body || '<p class="dashboard-empty">Tidak ada teks yang bisa diedit di bagian ini.</p>'}</div></details>`;
    }).join('');
    previewLink.href = PREVIEW_URLS[key] || 'index.html';
    previewLink.hidden = !PREVIEW_URLS[key];
  }

  function safeImageSource(value) {
    if (typeof value !== 'string') return '';
    const source = value.trim();
    if (/^assets\/[a-z0-9_./-]+$/i.test(source)) return source;
    if (/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/]+={0,2}$/i.test(source)) return source;
    return '';
  }

  function renderAssetManager() {
    const cards = ASSET_FIELDS.map((asset, index) => {
      const current = safeImageSource(valueAt(draft, asset.path));
      const preview = current
        ? `<img src="${escapeHtml(current)}" alt="">`
        : '<span class="asset-preview__empty">Belum ada gambar khusus.<br>Gambar default situs tetap dipakai bila tersedia.</span>';
      return `<article class="asset-card">
        <h3>${escapeHtml(asset.label)}</h3>
        <p>${escapeHtml(asset.note)}</p>
        <div class="asset-preview" id="asset-preview-${index}">${preview}</div>
        <div class="asset-actions">
          <input class="dashboard-upload__input" id="asset-file-${index}" type="file" accept="image/jpeg,image/jpg,image/png,image/webp,.jpg,.jpeg,.png,.webp" data-asset-index="${index}">
          <label class="dashboard-upload__label" for="asset-file-${index}">Pilih gambar</label>
          ${current ? `<button class="dashboard-button dashboard-button--secondary" type="button" data-remove-asset="${index}">Hapus gambar</button>` : ''}
        </div>
        <p class="asset-card__status" data-upload-status="${index}" role="status" aria-live="polite" hidden></p>
        <a class="asset-preview-link" data-preview-asset="${index}" href="${escapeHtml(asset.previewUrl)}" target="_blank" rel="noopener">Lihat hasil di ${escapeHtml(asset.previewLabel)}</a>
      </article>`;
    }).join('');

    document.getElementById('editor-title').textContent = 'Aset gambar';
    fieldsHost.hidden = true;
    assetsHost.hidden = false;
    assetsHost.innerHTML = `
      <div class="dashboard-callout">
        <strong>Format foto</strong>
        <p>Pilih JPG, PNG, atau WebP hingga 50 MB. Gambar besar otomatis diperkecil maksimal 1600 piksel dan dikompres sebelum disimpan di browser ini.</p>
      </div>
      <div class="asset-grid">${cards}</div>`;
    previewLink.href = 'index.html';
    previewLink.hidden = false;
  }

  function render() {
    const key = pagePicker.value;
    if (key === 'aset') renderAssetManager();
    else renderPageEditor(key);
  }

  function setStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state || '';
  }

  function markDirty() {
    hasUnsavedChanges = true;
    setStatus('Ada perubahan yang belum disimpan.', '');
  }

  function saveChanges() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      hasUnsavedChanges = false;
      setStatus('Tersimpan di browser ini.', 'saved');
      return true;
    } catch (error) {
      setStatus('Gagal menyimpan. Hapus beberapa gambar atau ekspor cadangan.', 'error');
      return false;
    }
  }

  function saveAndReloadPreview() {
    if (saveChanges()) {
      const previewUrl = previewLink.href;
      if (previewUrl && previewLink.target === '_blank') {
        // Reload the preview in its own tab
        setStatus('Preview sedang dimuat ulang…', '');
        setTimeout(() => {
          const previewWindow = window.open('', 'pramudito-preview');
          if (previewWindow) {
            previewWindow.location.href = previewUrl + '?t=' + Date.now();
          } else {
            // Fallback: open in new tab
            window.open(previewUrl + '?t=' + Date.now(), '_blank');
            setStatus('Tersimpan. Halaman preview dibuka di tab baru.', 'saved');
          }
        }, 300);
      } else {
        setStatus('Tersimpan di browser ini. Reload halaman preview untuk melihat perubahan.', 'saved');
      }
    }
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pramudito-site-backup.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus('Cadangan JSON diunduh.', 'saved');
  }

  async function imageToWebp(file) {
    const mime = (file && file.type ? file.type : '').toLowerCase();
    const filename = (file && file.name ? file.name : '').toLowerCase();
    const supportedMime = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(mime);
    const supportedExtension = /\.(?:jpe?g|png|webp)$/.test(filename);
    if (!file || (!supportedMime && !supportedExtension)) {
      throw new Error('Pilih file JPG, PNG, atau WebP.');
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error('File melebihi 50 MB. Simpan versi yang lebih ringan lalu pilih ulang.');
    }

    let source;
    let width;
    let height;
    let releaseSource;
    if (typeof createImageBitmap === 'function') {
      try {
        const bitmap = await createImageBitmap(file);
        source = bitmap;
        width = bitmap.width;
        height = bitmap.height;
        releaseSource = () => bitmap.close();
      } catch (error) {
        source = null;
      }
    }
    if (!source) {
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();
      try {
        const loaded = new Promise((resolve, reject) => {
          image.onload = resolve;
          image.onerror = () => reject(new Error('Gambar tidak dapat dibaca.'));
        });
        image.src = objectUrl;
        if (typeof image.decode === 'function') {
          await image.decode();
        } else {
          await loaded;
        }
        source = image;
        width = image.naturalWidth;
        height = image.naturalHeight;
        releaseSource = () => URL.revokeObjectURL(objectUrl);
      } catch (error) {
        URL.revokeObjectURL(objectUrl);
        throw new Error('JPG tidak dapat dibaca browser. Coba simpan ulang gambar sebagai JPG atau PNG.');
      }
    }
    if (!width || !height) {
      if (releaseSource) releaseSource();
      throw new Error('Dimensi gambar tidak terbaca. Coba pilih file gambar lain.');
    }
    const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(width, height));
    const canvas = document.createElement('canvas');
    let targetWidth = Math.max(1, Math.round(width * scale));
    let targetHeight = Math.max(1, Math.round(height * scale));
    try {
      for (let dimensionPass = 0; dimensionPass < 8; dimensionPass += 1) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const context = canvas.getContext('2d', { alpha: false });
        if (!context) throw new Error('Browser tidak bisa memproses gambar ini.');
        context.drawImage(source, 0, 0, targetWidth, targetHeight);

        for (let quality = 0.84; quality >= 0.36; quality -= 0.08) {
          const result = canvas.toDataURL('image/webp', quality);
          if (result.length <= MAX_OUTPUT_DATA_URL_LENGTH) return result;
        }

        targetWidth = Math.max(1, Math.round(targetWidth * 0.82));
        targetHeight = Math.max(1, Math.round(targetHeight * 0.82));
      }
    } finally {
      if (releaseSource) releaseSource();
    }
    throw new Error('Gambar tetap terlalu besar setelah diperkecil. Pilih file yang lebih kecil.');
  }

  function uploadPath(index) {
    return ASSET_FIELDS[index] && ASSET_FIELDS[index].path;
  }

  pagePicker.addEventListener('change', render);
  fieldsHost.addEventListener('input', (event) => {
    const control = event.target.closest('[data-path]');
    if (!control) return;
    try {
      const path = control.dataset.path;
      let value = control.value;
      const key = path.split('.').pop();
      
      // Validate WhatsApp URL
      if (key === 'whatsappUrl' && value.trim()) {
        if (!value.startsWith('https://wa.me/')) {
          control.style.borderColor = '#f44336';
          setStatus('⚠️ WhatsApp URL harus dimulai dengan https://wa.me/', 'error');
          return;
        } else {
          control.style.borderColor = '';
        }
      }
      
      // Validate email
      if (key === 'email' && value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          control.style.borderColor = '#f44336';
          setStatus('⚠️ Format email tidak valid. Contoh: nama@domain.com', 'error');
          return;
        } else {
          control.style.borderColor = '';
        }
      }
      
      setValueAt(draft, path, value);
      markDirty();
    } catch (error) {
      setStatus('Perubahan tidak diterapkan: lokasi data tidak valid.', 'error');
    }
  });

  assetsHost.addEventListener('change', async (event) => {
    const input = event.target.closest('[data-asset-index]');
    if (!input || !input.files || !input.files[0]) return;
    const path = uploadPath(Number(input.dataset.assetIndex));
    if (!path) return;
    const cardStatus = input.closest('.asset-card')?.querySelector('[data-upload-status]');
    if (cardStatus) {
      cardStatus.textContent = 'Memproses gambar…';
      cardStatus.hidden = false;
      cardStatus.dataset.state = 'loading';
    }
    setStatus('Mengolah gambar…', '');
    try {
      const compressed = await imageToWebp(input.files[0]);
      setValueAt(draft, path, compressed);
      markDirty();
      renderAssetManager();
    } catch (error) {
      const message = error.message || 'Gagal memproses gambar.';
      setStatus(message, 'error');
      if (cardStatus) {
        cardStatus.textContent = message;
        cardStatus.hidden = false;
        cardStatus.dataset.state = 'error';
      }
    } finally {
      input.value = '';
    }
  });

  assetsHost.addEventListener('click', (event) => {
    const preview = event.target.closest('[data-preview-asset]');
    if (preview) {
      if (hasUnsavedChanges && !saveChanges()) event.preventDefault();
      return;
    }
    const button = event.target.closest('[data-remove-asset]');
    if (!button) return;
    const path = uploadPath(Number(button.dataset.removeAsset));
    if (!path) return;
    setValueAt(draft, path, '');
    markDirty();
    renderAssetManager();
  });

  document.getElementById('save-button').addEventListener('click', saveChanges);
  document.getElementById('save-button-bottom').addEventListener('click', saveChanges);
  document.getElementById('save-reload-button').addEventListener('click', saveAndReloadPreview);
  document.getElementById('export-button').addEventListener('click', exportBackup);
  document.getElementById('reset-button').addEventListener('click', () => {
    if (!window.confirm('Kembalikan semua konten ke versi awal? Perubahan lokal saat ini akan dihapus.')) return;
    window.localStorage.removeItem(STORAGE_KEY);
    draft = clone(baseData);
    hasUnsavedChanges = false;
    render();
    setStatus('Konten awal dipulihkan.', 'saved');
  });

  document.getElementById('backup-file').addEventListener('change', async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 8 * 1024 * 1024) throw new Error('File cadangan maksimal 8 MB.');
      const parsed = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== 'object' || !parsed.pages || !parsed.brand) {
        throw new Error('Format cadangan tidak cocok untuk situs ini.');
      }
      draft = mergeKnown(clone(baseData), parsed);
      hasUnsavedChanges = true;
      render();
      setStatus('Cadangan dimuat. Tekan Simpan perubahan untuk menerapkannya.', '');
    } catch (error) {
      setStatus(error.message || 'File cadangan tidak dapat dibuka.', 'error');
    } finally {
      event.target.value = '';
    }
  });

  window.addEventListener('beforeunload', (event) => {
    if (!hasUnsavedChanges) return;
    event.preventDefault();
    event.returnValue = '';
  });

  const localHosts = ['localhost', '127.0.0.1', '[::1]', '::1'];
  const isLocal = localHosts.includes(window.location.hostname);
  if (!isLocal) {
    localOnly.hidden = false;
    root.hidden = true;
    return;
  }

  root.hidden = false;
  render();
  if (window.localStorage.getItem(STORAGE_KEY)) {
    setStatus('Perubahan lokal tersedia.', 'saved');
  }
})();
