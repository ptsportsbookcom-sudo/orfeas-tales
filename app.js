// ── ORFEAS TALES — APP.JS ────────────────────────────────────────────────────
// All behaviour. No inline onclick handlers anywhere.
// Data lives in stories-data.js (loaded before this file).

// ── WAL STATE ────────────────────────────────────────────────
let walStoryId = 1;
let walLang = 'en';
let walPlaying = false;
let walSyncOn = true;
let walSyncPausedUntil = 0;
let walFullscreenOn = false;
let walSpeechUtterance = null;

// ── NAVIGATION ───────────────────────────────────────────────
const VALID_PAGES = new Set(['home', 'stories', 'characters', 'story-reader', 'comic']);
let currentPageName = 'home';

function getUrlForPage(name, options = {}) {
  const url = new URL(location.href);
  if (name === 'home') {
    url.searchParams.delete('page');
    url.searchParams.delete('story');
  } else {
    url.searchParams.set('page', name);
    if ((name === 'story-reader' || name === 'comic') && options.storyId) url.searchParams.set('story', String(options.storyId));
    else if (name !== 'story-reader' && name !== 'comic') url.searchParams.delete('story');
  }
  window.orfeasStoriesBrowser?.applyUrl(url, name);
  return url.pathname + url.search + url.hash;
}

// Call this before showPage() whenever audio/fullscreen cleanup is needed.
// Wrapped in try/catch so failures never block navigation.
function beforePageChange(nextPage) {
  if (nextPage !== 'comic') {
    try { walExitFullscreen({ updateHistory: false }); } catch (e) {}
    try { const wb = document.getElementById('wal-bar'); if (wb) wb.classList.add('hidden'); } catch (e) {}
    try { walStop(); } catch (e) {}
  }
}

// Pure navigation: validate page, switch DOM, update history.
// No audio/fullscreen side-effects here.
function showPage(name, options = {}) {
  if (!VALID_PAGES.has(name)) name = 'home';
  const previousPageName = currentPageName;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  closeNav();
  window.scrollTo(0, 0);
  currentPageName = name;
  if (name === 'stories') window.orfeasStoriesBrowser?.render();
  if (options.updateHistory !== false && previousPageName !== name) {
    history.pushState({ orfeasPage: name, storyId: options.storyId || null }, '', getUrlForPage(name, options));
  }
}

const initialParams = new URLSearchParams(location.search);
const initialPage = VALID_PAGES.has(initialParams.get('page'))
  ? initialParams.get('page')
  : 'home';
const initialStoryId = Number(initialParams.get('story')) || (initialPage === 'comic' ? 1 : null);
history.replaceState({ orfeasPage: initialPage, storyId: initialStoryId }, '', getUrlForPage(initialPage, { storyId: initialStoryId }));
if (initialPage !== 'home') showPage(initialPage, { updateHistory: false, storyId: initialStoryId });

window.addEventListener('popstate', e => {
  if (walFullscreenOn) {
    try { walExitFullscreen({ updateHistory: false }); } catch (err) {}
    return;
  }
  const fallbackPage = VALID_PAGES.has(new URLSearchParams(location.search).get('page'))
    ? new URLSearchParams(location.search).get('page')
    : 'home';
  const targetPage = e.state?.orfeasPage || fallbackPage;
  if (targetPage === 'stories') window.orfeasStoriesBrowser?.restore();
  beforePageChange(targetPage);
  showPage(targetPage, { updateHistory: false, storyId: e.state?.storyId || null });
  if (targetPage === 'story-reader') renderStoryReaderFromRoute(e.state?.storyId);
  if (targetPage === 'comic') {
    const storyId = Number(e.state?.storyId || new URLSearchParams(location.search).get('story')) || 1;
    if (storyText[storyId]) showWatchAndListen(storyId, {classic: true});
  }
});

function toggleNav() {
  const sideNav = document.getElementById('sideNav');
  const navOverlay = document.getElementById('navOverlay');
  const menuBtn = document.getElementById('menuBtn');
  sideNav.classList.toggle('open');
  navOverlay.classList.toggle('open');
  const isOpen = sideNav.classList.contains('open');
  sideNav.setAttribute('aria-hidden', String(!isOpen));
  if (menuBtn) menuBtn.setAttribute('aria-expanded', String(isOpen));
}

function closeNav() {
  const sideNav = document.getElementById('sideNav');
  const navOverlay = document.getElementById('navOverlay');
  const menuBtn = document.getElementById('menuBtn');
  sideNav.classList.remove('open');
  navOverlay.classList.remove('open');
  sideNav.setAttribute('aria-hidden', 'true');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
}

// ── MODAL ────────────────────────────────────────────────────
let charactersLang = 'en';

function characterCopy(c) {
  if (charactersLang === 'gr' && characterTextGr[c.id]) return characterTextGr[c.id];
  return { role: c.role, desc: c.desc };
}

function openModal(c) {
  const copy = characterCopy(c);
  document.querySelector('.modal-portrait').dataset.characterId = String(c.id);
  document.getElementById('modal-img').src = c.file;
  document.getElementById('modal-name').textContent = c.name;
  document.getElementById('modal-role').textContent = copy.role;
  document.getElementById('modal-desc').textContent = copy.desc || (charactersLang === 'gr' ? 'Περισσότερες πληροφορίες σύντομα...' : 'More details coming soon...');
  document.getElementById('charModal').classList.add('open');
}
function closeModalDirect() {
  document.getElementById('charModal').classList.remove('open');
}

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (walFullscreenOn) try { walExitFullscreen(); } catch (err) {}
  closeNav();
  closeModalDirect();
});

// ── RENDER CHARACTERS ────────────────────────────────────────
function buildCharacters() {
  const grid = document.getElementById('chars-grid');
  const isGreek = charactersLang === 'gr';
  const heading = document.querySelector('#page-characters .page-header h2');
  const intro = document.querySelector('#page-characters .page-header p');
  if (heading) heading.textContent = isGreek ? 'ΧΑΡΑΚΤΗΡΕΣ' : 'CHARACTERS';
  if (intro) intro.textContent = isGreek ? 'Γνωρίστε τους ήρωες και τους θρύλους του κόσμου του Ορφέα' : 'Discover the heroes and legends of the Orfeas universe';
  document.querySelectorAll('.characters-lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === charactersLang);
  });
  grid.innerHTML = '';
  characters.forEach(c => {
    const copy = characterCopy(c);
    const card = document.createElement('div');
    card.dataset.characterId = String(c.id);
    card.className = 'char-card' + (c.unlocked ? ' unlocked' : ' locked') + (c.villain ? ' villain' : '');
    if (c.unlocked) card.addEventListener('click', () => openModal(c));
    card.innerHTML = `
      <div class="char-img-wrap">
        <img src="${c.file}" alt="${c.name}" loading="lazy" decoding="async">
        ${c.unlocked ? '' : `
        <div class="lock-overlay">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span>${isGreek ? 'Σύντομα' : 'Coming Soon'}</span>
        </div>`}
      </div>
      <div class="char-info">
        <div class="char-name">${c.name}</div>
        <div class="char-role">${copy.role}</div>
      </div>`;
    grid.appendChild(card);
  });
}

function setCharactersLang(lang) {
  charactersLang = lang === 'gr' ? 'gr' : 'en';
  closeModalDirect();
  buildCharacters();
}
buildCharacters();

// ── AUDIO PLAYER STATE ───────────────────────────────────────
const audioEl = document.getElementById('audio-el');
let currentStory = null;
let currentLang = { 1: 'en', 2: 'en', 3: 'en', 4: 'en' };
let isPlaying = false;

function setCardLang(storyId, lang, btn) {
  currentLang[storyId] = lang;
  const card = btn?.closest('.story-card');
  const toggle = btn?.closest('.card-lang-toggle');
  if (toggle) {
    toggle.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if (!card) return;

  const label = card.querySelector('.story-ep-label');
  const title = card.querySelector('.story-title');
  const desc = card.querySelector('.story-desc');
  const meta = card.querySelector('.story-meta');
  const readBtn = card.querySelector('.btn-story-read');
  const watchBtn = card.querySelector('.btn-story-watch');
  [label, title, desc, meta].forEach(el => {
    if (el && !el.dataset.en) el.dataset.en = el.textContent.trim();
  });

  const isGreek = lang === 'gr';
  const numeral = (label?.dataset.en || '').replace(/^Episode\s+/i, '');
  if (label) label.textContent = isGreek ? `Επεισόδιο ${numeral}` : label.dataset.en;
  if (title) title.textContent = isGreek ? (storyText[storyId]?.gr?.title || title.dataset.en) : title.dataset.en;
  if (desc) desc.textContent = isGreek ? (storyCardTextGr[storyId] || storyText[storyId]?.gr?.text || desc.dataset.en) : desc.dataset.en;
  if (meta) {
    const match = meta.dataset.en.match(/(\d+)\s*min read\s*·\s*(\d+)\s*panels/i);
    meta.textContent = isGreek && match ? `${match[1]} λεπτά ανάγνωση · ${match[2]} καρέ` : meta.dataset.en;
  }
  if (readBtn) readBtn.textContent = isGreek ? '📖 Ανάγνωση' : '📖 Read';
  if (watchBtn) watchBtn.textContent = isGreek ? '🎬 Προβολή & Ακρόαση' : '🎬 Watch & Listen';

  const pageHeading = document.querySelector('#page-stories .page-header h2');
  const pageIntro = document.querySelector('#page-stories .page-header p');
  window.orfeasStoriesBrowser?.setLanguage(lang);
  if (pageHeading) pageHeading.textContent = isGreek ? 'ΙΣΤΟΡΙΕΣ' : 'STORIES';
  if (pageIntro) pageIntro.textContent = isGreek ? 'Επικές ιστορίες από τον κόσμο του Ορφέα — νέες περιπέτειες έρχονται σύντομα' : 'Epic tales from the Orfeas universe — new episodes coming soon';
}

function fmtTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

// ── BACKGROUND MUSIC ─────────────────────────────────────────
const bgMusic = document.getElementById('bg-music');
const musicTracks = {
  pyre: 'music/The Pyre.mp3?v=2',
  original: 'background_music.mp3',  community: 'music/community-video-game-music.mp3',
  magic: 'music/magic-space.mp3',
  galaxy: 'music/mesmerizing-galaxy-loop.mp3'
};
const musicTrack = document.getElementById('musicTrack');
const musicVolume = document.getElementById('musicVolume');
const musicStatus = document.getElementById('musicStatus');
let savedMusic = {};
try { savedMusic = JSON.parse(localStorage.getItem('orfeas-music')) || {}; } catch (_) {}
musicTrack.value = Object.hasOwn(musicTracks, savedMusic.track) ? savedMusic.track : 'pyre';
musicVolume.value = Number.isFinite(savedMusic.volume) ? Math.max(0, Math.min(100, savedMusic.volume)) : 35;
bgMusic.src = musicTracks[musicTrack.value];
bgMusic.volume = Number(musicVolume.value) / 100;
document.getElementById('musicVolumeValue').textContent = `${musicVolume.value}%`;

function saveMusicPreferences() {
  try { localStorage.setItem('orfeas-music', JSON.stringify({ track: musicTrack.value, volume: Number(musicVolume.value) })); } catch (_) {}
}

function updateMusicButton() {
  const btn = document.getElementById('musicBtn');
  const playing = !bgMusic.paused;
  btn.classList.toggle('playing', playing);
  btn.innerHTML = playing ? '🔊 <span class="music-label">On</span>' : '🎵 <span class="music-label">Music</span>';
  btn.title = playing ? 'Pause background music' : 'Play background music';
  btn.setAttribute('aria-label', btn.title);
  btn.setAttribute('aria-pressed', String(playing));
}

function playMusic() {
  bgMusic.play().then(() => {
    musicStatus.textContent = `Playing: ${musicTrack.selectedOptions[0].textContent}`;
  }).catch(() => {
    musicStatus.textContent = 'Unable to play this track. Try another track or press play again.';
    updateMusicButton();
  });
}
bgMusic.addEventListener('play', updateMusicButton);
bgMusic.addEventListener('pause', updateMusicButton);
bgMusic.addEventListener('error', () => {
  musicStatus.textContent = 'This track could not be loaded. Please choose another.';
  updateMusicButton();
});
musicTrack.addEventListener('change', () => {
  const resume = !bgMusic.paused;
  bgMusic.src = musicTracks[musicTrack.value];
  saveMusicPreferences();
  updateMusicButton();
  musicStatus.textContent = `Selected: ${musicTrack.selectedOptions[0].textContent}`;
  if (resume) playMusic();
});
musicVolume.addEventListener('input', () => {
  bgMusic.volume = Number(musicVolume.value) / 100;
  document.getElementById('musicVolumeValue').textContent = `${musicVolume.value}%`;
  saveMusicPreferences();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.getElementById('musicOptions').open = false;
});
document.addEventListener('click', event => {
  if (!event.target.closest('.music-controls')) document.getElementById('musicOptions').open = false;
});

function toggleMusic() {
  if (!bgMusic.paused) {
    bgMusic.pause();
    musicStatus.textContent = 'Music paused.';
  } else {
    playMusic();
  }
}

// ── STARS CANVAS ─────────────────────────────────────────────
(function () {
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    stars = [];
    const count = Math.floor((canvas.width * canvas.height) / 4000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.2,
        alpha: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.3 + 0.05,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const a = s.alpha * (0.5 + 0.5 * Math.sin(t * 0.001 * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
})();

// ── COMIC READER ─────────────────────────────────────────────
let comicPage = 1;
let COMIC_PAGES = 3;
let comicLang = 'en';
let comicPageIdFn = n => 'cpage-' + n;
let comicNavId = 'comic-s1-nav';
const DYNAMIC_WAL_STORY_IDS = Object.keys(storyImages || {})
  .map(Number)
  .filter(storyId => storyId >= 5);

function usesDynamicWalStory(storyId) {
  return DYNAMIC_WAL_STORY_IDS.includes(storyId);
}

function episodeNumeral(storyId) {
  return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII', 'XXVIII', 'XXIX', 'XXX', 'XXXI', 'XXXII', 'XXXIII', 'XXXIV', 'XXXV', 'XXXVI', 'XXXVII', 'XXXVIII', 'XXXIX', 'XL', 'XLI', 'XLII', 'XLIII', 'XLIV', 'XLV', 'XLVI', 'XLVII', 'XLVIII', 'XLIX', 'L'][storyId] || String(storyId);
}

function storyDisplayTitle(storyId, lang = 'en') {
  const story = storyText[storyId] && (storyText[storyId][lang] || storyText[storyId].en || storyText[storyId].gr);
  const title = story && story.title ? story.title : 'Story ' + storyId;
  return (lang === 'gr' ? 'Επεισόδιο ' : 'Episode ') + episodeNumeral(storyId) + ' — ' + title;
}

function clearDynamicComicPages() {
  document.querySelectorAll('.dynamic-comic-page').forEach(page => page.remove());
  const dynamicNav = document.getElementById('comic-dynamic-nav');
  if (dynamicNav) dynamicNav.remove();
}

function hideComicNavs() {
  document.querySelectorAll('.comic-dots').forEach(nav => {
    nav.style.display = 'none';
  });
}

function panelFrameZoom(image) {
  return String(Math.min(1.3, Math.max(1, Number(image.frameZoom) || 1)));
}

function renderDynamicComicPages(storyId, pagePrefix, gridClass) {
  clearDynamicComicPages();
  const reader = document.querySelector('#page-comic .comic-reader');
  const nav = document.querySelector('#page-comic .comic-nav');
  const next = document.getElementById('comic-next');
  const images = storyImages[storyId] || [];
  const pageSize = 4;
  const totalPages = Math.ceil(images.length / pageSize);
  if (!reader || !nav || !next || totalPages === 0) return 0;

  for (let page = 1; page <= totalPages; page += 1) {
    const pageEl = document.createElement('div');
    pageEl.className = 'comic-page dynamic-comic-page';
    pageEl.id = pagePrefix + page;

    const grid = document.createElement('div');
    grid.className = 'comic-grid ' + gridClass;

    images.slice((page - 1) * pageSize, page * pageSize).forEach((image, index) => {
      const panelNumber = ((page - 1) * pageSize) + index + 1;
      const panel = document.createElement('div');
      panel.className = 'comic-panel';
      if (storyId === 45 || storyId === 46 || storyId === 47) {
        panel.classList.add('nano-panel-frame');
        panel.style.setProperty('--panel-zoom', panelFrameZoom(image));
      }

      const img = document.createElement('img');
      img.src = image.src;
      img.dataset.en = 'Story ' + storyId + ' panel ' + panelNumber;
      img.dataset.gr = 'Ιστορία ' + storyId + ' — καρέ ' + panelNumber;
      img.alt = comicLang === 'gr' ? img.dataset.gr : img.dataset.en;
      img.loading = 'lazy';
      img.decoding = 'async';

      panel.appendChild(img);
      grid.appendChild(panel);
    });

    const label = document.createElement('div');
    label.className = 'comic-page-label';
    label.dataset.en = 'Page ' + page + ' of ' + totalPages;
    label.dataset.gr = 'Σελίδα ' + page + ' από ' + totalPages;
    label.textContent = comicLang === 'gr' ? label.dataset.gr : label.dataset.en;

    pageEl.appendChild(grid);
    pageEl.appendChild(label);
    reader.appendChild(pageEl);
  }

  const dots = document.createElement('div');
  dots.id = 'comic-dynamic-nav';
  dots.className = 'comic-dots';
  for (let page = 1; page <= totalPages; page += 1) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'comic-dot';
    dot.dataset.action = 'comic-go';
    dot.dataset.page = String(page);
    dot.setAttribute('aria-label', comicLang === 'gr' ? 'Μετάβαση στη σελίδα ' + page : 'Go to comic page ' + page);
    dots.appendChild(dot);
  }
  nav.insertBefore(dots, next);

  return totalPages;
}

function setComicLang(lang, btn) {
  comicLang = lang;
  document.querySelectorAll('.comic-lang-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = btn || document.querySelector(`.comic-lang-btn[data-lang="${lang}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  document.querySelectorAll('[data-en]').forEach(el => {
    if (lang !== 'gr' || el.dataset.gr) {
      const translation = lang === 'gr' ? el.dataset.gr : el.dataset.en;
      if (el.tagName === 'IMG') el.alt = translation;
      else el.textContent = translation;
    }
  });
  const isGreek = lang === 'gr';
  document.querySelectorAll('#comic-dynamic-nav .comic-dot').forEach((dot, index) => {
    dot.setAttribute('aria-label', isGreek ? 'Μετάβαση στη σελίδα ' + (index + 1) : 'Go to comic page ' + (index + 1));
  });
  const title = document.getElementById('comic-title');
  const back = document.querySelector('#page-comic .comic-back-btn');
  const prev = document.getElementById('comic-prev');
  const next = document.getElementById('comic-next');
  const sync = document.getElementById('wal-sync-btn');
  const fullscreen = document.getElementById('wal-fullscreen-btn');
  const exitFullscreen = document.getElementById('wal-exit-fullscreen-btn');
  if (title && walStoryId) title.textContent = storyDisplayTitle(walStoryId, lang);
  if (back) back.textContent = isGreek ? '← Πίσω στις Ιστορίες' : '← Back to Stories';
  if (prev) prev.textContent = isGreek ? '◀ Προηγούμενη' : '◀ Prev';
  if (next) next.textContent = isGreek ? 'Επόμενη ▶' : 'Next ▶';
  if (sync) {
    sync.textContent = isGreek ? `🔄 Συγχρονισμός ${walSyncOn ? 'ΕΝΕΡΓΟΣ' : 'ΑΝΕΝΕΡΓΟΣ'}` : `🔄 Sync ${walSyncOn ? 'ON' : 'OFF'}`;
    sync.title = isGreek ? 'Αυτόματη αλλαγή καρέ μαζί με την αφήγηση' : 'Auto-advance panels with audio';
  }
  if (fullscreen) {
    fullscreen.textContent = isGreek ? '⛶ Πλήρης οθόνη' : '⛶ Fullscreen';
    fullscreen.title = isGreek ? 'Άνοιγμα ιστορίας σε πλήρη οθόνη' : 'Open fullscreen story mode';
  }
  if (exitFullscreen) {
    exitFullscreen.textContent = isGreek ? 'Έξοδος' : 'Exit';
    exitFullscreen.title = isGreek ? 'Έξοδος από την πλήρη οθόνη' : 'Exit fullscreen story mode';
  }
  updateWalAudioAvailability();
}

function goToComicPage(n) {
  document.querySelectorAll('.comic-page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(comicPageIdFn(n));
  if (target) {
    target.classList.add('active');
    target.querySelectorAll('img').forEach(img => {
      img.loading = 'eager';
      if (!img.complete || img.naturalWidth === 0) {
        const src = img.src; img.src = ''; img.src = src;
      }
    });
  }
  comicPage = n;
  const activeNav = document.getElementById(comicNavId);
  if (activeNav) activeNav.querySelectorAll('.comic-dot').forEach((d, i) => {
    const isActive = i + 1 === n;
    d.classList.toggle('active', isActive);
    if (isActive) d.setAttribute('aria-current', 'page');
    else d.removeAttribute('aria-current');
  });
  const prev = document.getElementById('comic-prev');
  const next = document.getElementById('comic-next');
  if (prev) prev.disabled = (n === 1);
  if (next) next.disabled = (n === COMIC_PAGES);
  const reader = document.querySelector('#page-comic .comic-reader');
  if (reader) reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function comicPrev() {
  if (comicPage > 1) { walSyncPausedUntil = Date.now() + 15000; goToComicPage(comicPage - 1); }
}
function comicNext() {
  if (comicPage < COMIC_PAGES) { walSyncPausedUntil = Date.now() + 15000; goToComicPage(comicPage + 1); }
}

function showComicFromStory() {
  const s1nav = document.getElementById('comic-s1-nav');
  const s2nav = document.getElementById('comic-s2-nav');
  const s3nav = document.getElementById('comic-s3-nav');
  const s4nav = document.getElementById('comic-s4-nav');
  const s5nav = document.getElementById('comic-s5-nav');
  const s6nav = document.getElementById('comic-s6-nav');
  const title = document.getElementById('comic-title');
  clearDynamicComicPages();
  if (usesDynamicWalStory(walStoryId)) {
    COMIC_PAGES = renderDynamicComicPages(walStoryId, 's' + walStoryId + 'p-', 'story' + walStoryId + '-comic-grid');
    comicPageIdFn = n => 's' + walStoryId + 'p-' + n; comicNavId = 'comic-dynamic-nav';
    if (title) title.textContent = storyDisplayTitle(walStoryId);
    hideComicNavs();
    const dynamicNav = document.getElementById('comic-dynamic-nav');
    if (dynamicNav) dynamicNav.style.display = 'flex';
    goToComicPage(1);
    beforePageChange('comic');
    showPage('comic', {storyId: walStoryId});
    return;
  }
  if (walStoryId === 6) {
    COMIC_PAGES = 5; comicPageIdFn = n => 's6p-' + n; comicNavId = 'comic-s6-nav';
    if (title) title.textContent = 'Episode VI — Duke Kaboom';
    if (s1nav) s1nav.style.display = 'none';
    if (s2nav) s2nav.style.display = 'none';
    if (s3nav) s3nav.style.display = 'none';
    if (s4nav) s4nav.style.display = 'none';
    if (s5nav) s5nav.style.display = 'none';
    if (s6nav) s6nav.style.display = 'flex';
  } else if (walStoryId === 5) {
    COMIC_PAGES = 6; comicPageIdFn = n => 's5p-' + n; comicNavId = 'comic-s5-nav';
    if (title) title.textContent = 'Episode V — Saving Gorillatsos';
    if (s1nav) s1nav.style.display = 'none';
    if (s2nav) s2nav.style.display = 'none';
    if (s3nav) s3nav.style.display = 'none';
    if (s4nav) s4nav.style.display = 'none';
    if (s5nav) s5nav.style.display = 'flex';
    if (s6nav) s6nav.style.display = 'none';
  } else if (walStoryId === 4) {
    COMIC_PAGES = 4; comicPageIdFn = n => 's4p-' + n; comicNavId = 'comic-s4-nav';
    if (title) title.textContent = 'Episode IV — Rillas and King Kong';
    if (s1nav) s1nav.style.display = 'none';
    if (s2nav) s2nav.style.display = 'none';
    if (s3nav) s3nav.style.display = 'none';
    if (s4nav) s4nav.style.display = 'flex';
    if (s5nav) s5nav.style.display = 'none';
    if (s6nav) s6nav.style.display = 'none';
  } else if (walStoryId === 3) {
    COMIC_PAGES = 4; comicPageIdFn = n => 's3p-' + n; comicNavId = 'comic-s3-nav';
    if (title) title.textContent = 'Episode III — Rillas the Wrestler';
    if (s1nav) s1nav.style.display = 'none';
    if (s2nav) s2nav.style.display = 'none';
    if (s3nav) s3nav.style.display = 'flex';
    if (s4nav) s4nav.style.display = 'none';
    if (s5nav) s5nav.style.display = 'none';
    if (s6nav) s6nav.style.display = 'none';
  } else if (walStoryId === 2) {
    COMIC_PAGES = 4; comicPageIdFn = n => 's2p-' + n; comicNavId = 'comic-s2-nav';
    if (title) title.textContent = 'Episode II — Rillas the Gorilla';
    if (s1nav) s1nav.style.display = 'none';
    if (s2nav) s2nav.style.display = 'flex';
    if (s3nav) s3nav.style.display = 'none';
    if (s4nav) s4nav.style.display = 'none';
    if (s5nav) s5nav.style.display = 'none';
    if (s6nav) s6nav.style.display = 'none';
  } else {
    COMIC_PAGES = 3; comicPageIdFn = n => 'cpage-' + n; comicNavId = 'comic-s1-nav';
    if (title) title.textContent = 'Episode I — The Day Two Friends Met';
    if (s1nav) s1nav.style.display = 'flex';
    if (s2nav) s2nav.style.display = 'none';
    if (s3nav) s3nav.style.display = 'none';
    if (s4nav) s4nav.style.display = 'none';
    if (s5nav) s5nav.style.display = 'none';
    if (s6nav) s6nav.style.display = 'none';
  }
  goToComicPage(1);
  beforePageChange('comic');
  showPage('comic', {storyId: walStoryId});
}

// ── WATCH & LISTEN ───────────────────────────────────────────
function showWatchAndListen(storyId, options = {}) {
  // Dedicated animated pages show their own gate, avoiding a second puzzle.
  if ((!([1,2,3,44,45,46,47,48,49,50,51].includes(Number(storyId))) || options.classic) && window.OrfeasPuzzles?.gate(storyId, currentLang[storyId] || 'en', () => showWatchAndListen(storyId, options))) return;
  if ([1,2,3,44,45,46,47,48,49,50,51].includes(Number(storyId)) && !options.classic) {
    const language = (currentLang && currentLang[storyId]) === 'gr' ? 'gr' : 'en';
    location.href = ({1:'story1.html',2:'story2.html',3:'story3.html',44:'story44.html',45:'story45.html',46:'story46.html',47:'story47.html',48:'story48.html',49:'story49.html',50:'story50.html',51:'story51.html'})[Number(storyId)] + '?lang=' + language;
    return;
  }
  walStoryId = storyId;
  walLang = (currentLang && currentLang[storyId]) || 'en';
  showComicFromStory();
  const wb = document.getElementById('wal-bar');
  if (wb) wb.classList.remove('hidden');
  const file = audioFiles[storyId]?.[walLang];
  if (file) {
    audioEl.src = file;
    audioEl.currentTime = 0;
  } else {
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
  }
  audioEl.onerror = () => {
    if (isPlaying || walPlaying) walStartSpeech();
  };
  document.querySelectorAll('#wal-btn-en, #wal-btn-gr').forEach(b => b.classList.remove('active'));
  const lb = document.getElementById('wal-btn-' + walLang);
  if (lb) lb.classList.add('active');
  setComicLang(walLang);
  updateWalAudioAvailability();
}

function updateWalAudioAvailability() {
  const btn = document.getElementById('wal-play-btn');
  if (!btn) return;
  const hasAudio = Boolean(audioFiles[walStoryId]?.[walLang]);
  btn.disabled = !hasAudio;
  btn.title = hasAudio
    ? (walLang === 'gr' ? 'Αναπαραγωγή αφήγησης' : 'Play narration')
    : (walLang === 'gr' ? 'Η αφήγηση δεν είναι διαθέσιμη σε αυτή τη γλώσσα' : 'Narration unavailable in this language');
  btn.setAttribute('aria-label', btn.title);
  if (hasAudio && !audioEl.paused) {
    btn.title = walLang === 'gr' ? 'Παύση αφήγησης' : 'Pause narration';
    btn.setAttribute('aria-label', btn.title);
  }
}

function updateWalPlaybackControl() {
  const btn = document.getElementById('wal-play-btn');
  if (!btn) return;
  btn.innerHTML = audioEl.paused
    ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
    : '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
  updateWalAudioAvailability();
}
audioEl.addEventListener('play', updateWalPlaybackControl);
audioEl.addEventListener('pause', updateWalPlaybackControl);

function walStop() {
  walPlaying = false;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  audioEl.pause();
  audioEl.currentTime = 0;
  isPlaying = false;
  const btn = document.getElementById('wal-play-btn');
  if (btn) btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
}

function walTogglePlay() {
  const file = audioFiles[walStoryId]?.[walLang];
  if (!file) return;
  if (audioEl.paused) {
    walPlaying = true;
    audioEl.play().then(() => {
      isPlaying = true;
      const btn = document.getElementById('wal-play-btn');
      if (btn) btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    }).catch(() => {});
  } else {
    walPlaying = false;
    audioEl.pause();
    isPlaying = false;
    const btn = document.getElementById('wal-play-btn');
    if (btn) btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
  }
}

async function walStartSpeech() {
  if (!('speechSynthesis' in window)) return;
  walStopSpeech();
  const data = storyText[walStoryId]?.[walLang];
  if (!data) return;
  if (data.textFile && !data.fullTextLoaded) {
    try {
      const response = await fetch(data.textFile);
      if (!response.ok) throw new Error('Story text could not be loaded for narration.');
      data.text = await response.text();
      data.fullTextLoaded = true;
    } catch (error) {
      console.warn(error.message);
    }
  }
  walSpeechUtterance = new SpeechSynthesisUtterance(data.text);
  walSpeechUtterance.lang = walLang === 'gr' ? 'el-GR' : 'en-GB';
  walSpeechUtterance.onend = () => { walPlaying = false; };
  window.speechSynthesis.speak(walSpeechUtterance);
}

function walStopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  walSpeechUtterance = null;
}

function walSeek(e) {
  if (!audioEl.duration) return;
  const track = e.target.closest('.wal-progress-wrap');
  if (!track) return;
  const rect = track.getBoundingClientRect();
  const fraction = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  audioEl.currentTime = fraction * audioEl.duration;
}

function walToggleSync() {
  walSyncOn = !walSyncOn;
  const btn = document.getElementById('wal-sync-btn');
  if (!btn) return;
  btn.textContent = walLang === 'gr'
    ? `🔄 Συγχρονισμός ${walSyncOn ? 'ΕΝΕΡΓΟΣ' : 'ΑΝΕΝΕΡΓΟΣ'}`
    : `🔄 Sync ${walSyncOn ? 'ON' : 'OFF'}`;
  btn.setAttribute('aria-pressed', String(walSyncOn));
  btn.style.background = walSyncOn ? 'rgba(123,47,255,0.3)' : 'rgba(255,255,255,0.1)';
  btn.style.borderColor = walSyncOn ? 'rgba(123,47,255,0.6)' : 'rgba(255,255,255,0.3)';
}

function walSetLang(lang, btn) {
  walLang = lang;
  if (walStoryId && currentLang) currentLang[walStoryId] = lang;
  const wasPlaying = !audioEl.paused;
  const file = audioFiles[walStoryId]?.[lang];
  if (file) {
    audioEl.src = file;
    audioEl.currentTime = 0;
    if (wasPlaying) audioEl.play().catch(() => walStartSpeech());
  } else {
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
    walStopSpeech();
  }
  document.querySelectorAll('#wal-btn-en, #wal-btn-gr').forEach(b => b.classList.remove('active'));
  const languageButton = btn || document.getElementById('wal-btn-' + lang);
  if (languageButton) languageButton.classList.add('active');
  setComicLang(lang);
  updateWalAudioAvailability();
}

function walEnterFullscreen() {
  const pc = document.getElementById('page-comic');
  if (pc) pc.classList.add('fullscreen-mode');
  walFullscreenOn = true;
  if (pc && pc.requestFullscreen) pc.requestFullscreen().catch(() => {});
  history.pushState({ orfeasPage: 'comic', walFullscreen: true }, '', getUrlForPage('comic'));
  const eb = document.getElementById('wal-fullscreen-btn');
  const xb = document.getElementById('wal-exit-fullscreen-btn');
  if (eb) eb.style.display = 'none';
  if (xb) xb.style.display = '';
}

function walExitFullscreen(opts) {
  const pc = document.getElementById('page-comic');
  if (pc) pc.classList.remove('fullscreen-mode');
  walFullscreenOn = false;
  if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  if (opts?.updateHistory !== false && history.state?.walFullscreen) {
    history.replaceState({ orfeasPage: 'comic' }, '', getUrlForPage('comic'));
  }
  const eb = document.getElementById('wal-fullscreen-btn');
  const xb = document.getElementById('wal-exit-fullscreen-btn');
  if (eb) eb.style.display = '';
  if (xb) xb.style.display = 'none';
}

audioEl.addEventListener('timeupdate', () => {
  if (!walStoryId) return;
  const pct = audioEl.duration ? (audioEl.currentTime / audioEl.duration) * 100 : 0;
  const fill = document.getElementById('wal-progress-fill');
  if (fill) fill.style.width = pct + '%';
  const timeEl = document.getElementById('wal-time');
  if (timeEl) timeEl.textContent = fmtTime(audioEl.currentTime) + ' / ' + fmtTime(audioEl.duration);
  const syncBtn = document.getElementById('wal-sync-btn');
  if (syncBtn && walSyncOn && audioEl.duration && Date.now() > walSyncPausedUntil) {
    const frac = audioEl.currentTime / audioEl.duration;
    const target = Math.min(COMIC_PAGES, Math.max(1, Math.ceil(frac * COMIC_PAGES + 0.01)));
    if (target !== comicPage) goToComicPage(target);
  }
});

audioEl.addEventListener('ended', () => {
  walPlaying = false;
  isPlaying = false;
  const btn = document.getElementById('wal-play-btn');
  if (btn) btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
});

// ── STORY READER ─────────────────────────────────────────────
let _readerStoryId = null;

function showStoryText(storyId, options = {}) {
  if (window.OrfeasPuzzles?.gate(storyId, currentLang[storyId] || 'en', () => showStoryText(storyId, options))) return;
  _readerStoryId = storyId;
  const lang = (currentLang && currentLang[storyId]) || 'en';
  updateReaderChromeLang(lang);
  _renderStoryReader(storyId, lang);
  document.querySelectorAll('#reader-btn-en, #reader-btn-gr').forEach(b => b.classList.remove('active'));
  const ab = document.getElementById('reader-btn-' + lang);
  if (ab) ab.classList.add('active');
  beforePageChange('story-reader');
  showPage('story-reader', { updateHistory: options.updateHistory !== false, storyId });
  if (options.updateHistory === false || options.replaceHistory) {
    history.replaceState({ orfeasPage: 'story-reader', storyId }, '', getUrlForPage('story-reader', { storyId }));
  }
}

function setReaderLang(lang, btn) {
  if (_readerStoryId === null) return;
  if (currentLang) currentLang[_readerStoryId] = lang;
  document.querySelectorAll('#reader-btn-en, #reader-btn-gr').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  updateReaderChromeLang(lang);
  _renderStoryReader(_readerStoryId, lang);
}

function updateReaderChromeLang(lang) {
  const back = document.querySelector('#page-story-reader .reader-back-btn');
  if (!back) return;
  back.lastChild.textContent = lang === 'gr' ? ' Ιστορίες' : ' Stories';
  back.setAttribute('aria-label', lang === 'gr' ? 'Πίσω στις Ιστορίες' : 'Back to Stories');
}

async function _renderStoryReader(storyId, lang) {
  const body = document.getElementById('story-reader-body');
  if (!body) return;
  const data = storyText[storyId] && storyText[storyId][lang];
  if (!data) { body.innerHTML = '<p>Story not found.</p>'; return; }
  if (data.textFile && !data.fullTextLoaded) {
    try {
      const response = await fetch(data.textFile);
      if (!response.ok) throw new Error('Story text could not be loaded.');
      data.text = await response.text();
      data.fullTextLoaded = true;
    } catch (error) {
      console.warn(error.message);
    }
  }
  if (_readerStoryId !== storyId) return;
  const imgs = storyImages[storyId] || [];
  const imgAt = {};
  imgs.forEach(function (im) {
    if (!imgAt[im.after]) imgAt[im.after] = [];
    imgAt[im.after].push(im);
  });
  const paragraphs = data.text.split('\n\n');
  let html = '<h2>' + data.title + '</h2>';
  paragraphs.forEach(function (p, i) {
    html += '<p>' + p.replace(/\n/g, '<br>') + '</p>';
    if (imgAt[i] !== undefined) {
      imgAt[i].forEach(function (image) {
        const src = image.src;
        const framed = storyId === 45 || storyId === 46 || storyId === 47;
        if (framed) html += '<div class="story-illustration-frame nano-panel-frame" style="--panel-zoom: ' + panelFrameZoom(image) + '">';
        html += '<img class="story-illustration" src="' + src + '" alt="" loading="lazy" decoding="async">';
        if (framed) html += '</div>';
      });
    }
  });
  body.innerHTML = html;
}

function getLatestStoryId() {
  return Math.max.apply(null, Object.keys(storyText || {}).map(Number).filter(Boolean));
}

function renderStoryReaderFromRoute(storyId) {
  const requestedStoryId = Number(storyId) || Number(new URLSearchParams(location.search).get('story')) || getLatestStoryId();
  const safeStoryId = storyText[requestedStoryId] ? requestedStoryId : getLatestStoryId();
  showStoryText(safeStoryId, { updateHistory: false, replaceHistory: true });
}

if (initialPage === 'story-reader') renderStoryReaderFromRoute(initialStoryId);

// ── EVENT DELEGATION ─────────────────────────────────────────
// Replaces all inline onclick handlers.
document.addEventListener('click', function (e) {
  // Modal overlay close
  if (e.target.id === 'charModal') { closeModalDirect(); return; }

  const el = e.target.closest('[data-action]');
  if (!el) return;

  switch (el.dataset.action) {
    case 'show-page':          beforePageChange(el.dataset.page); showPage(el.dataset.page); break;
    case 'toggle-nav':         toggleNav(); break;
    case 'close-nav':          closeNav(); break;
    case 'toggle-music':       toggleMusic(); break;
    case 'set-card-lang':      setCardLang(+el.dataset.story, el.dataset.lang, el); break;
    case 'set-characters-lang': setCharactersLang(el.dataset.lang); break;
    case 'show-story-text':    showStoryText(+el.dataset.story); break;
    case 'show-wal':           showWatchAndListen(+el.dataset.story); break;
    case 'set-reader-lang':    setReaderLang(el.dataset.lang, el); break;
    case 'wal-toggle-play':    walTogglePlay(); break;
    case 'wal-toggle-sync':    walToggleSync(); break;
    case 'wal-seek':           walSeek(e); break;
    case 'wal-enter-fullscreen': walEnterFullscreen(); break;
    case 'wal-exit-fullscreen':  walExitFullscreen(); break;
    case 'wal-set-lang':       walSetLang(el.dataset.lang, el); break;
    case 'set-comic-lang':     walStoryId ? walSetLang(el.dataset.lang) : setComicLang(el.dataset.lang, el); break;
    case 'comic-prev':         comicPrev(); break;
    case 'comic-next':         comicNext(); break;
    case 'comic-go':           walSyncPausedUntil = Date.now() + 15000; goToComicPage(+el.dataset.page); break;
    case 'close-modal':        closeModalDirect(); break;
  }
});

// The dedicated Story 47 player retains an immediate classic-reader escape.
if (initialPage === 'comic' && storyText[initialStoryId]) {
  currentLang[initialStoryId] = initialParams.get('lang') === 'gr' ? 'gr' : 'en';
  const classic = initialParams.get('classic') === '1';
  showWatchAndListen(initialStoryId, {classic});
  if (classic) history.replaceState({orfeasPage:'comic',storyId:initialStoryId}, '', 'index.html?page=comic&story=' + initialStoryId + '&classic=1&lang=' + currentLang[initialStoryId]);
}
