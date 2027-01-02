/** Screenshot catalog (#01–#10) — keep in sync with assets/screenshots/README.md
 * Optional `video` = muted B-roll under assets/videos/ (Linux desktop capture).
 */
const SHOT_CATALOG = {
  '01': {
    file: '01-home.png',
    legacy: ['home.png'],
    label: '#01 · 01-home.png',
    tab: 'home',
    video: 'broll-home.mp4',
  },
  '02': {
    file: '02-runner.png',
    legacy: ['runner.png'],
    label: '#02 · 02-runner.png',
    tab: 'runner',
    video: 'broll-runner.mp4',
  },
  '03': {
    file: '03-calendar.png',
    legacy: ['calendar.png'],
    label: '#03 · 03-calendar.png',
    tab: 'calendar',
    video: 'broll-calendar.mp4',
  },
  '04': {
    file: '04-progress.png',
    legacy: ['progress.png'],
    label: '#04 · 04-progress.png',
    tab: 'progress',
    video: 'broll-analytics.mp4',
  },
  '05': {
    file: '05-history.png',
    legacy: ['history.png'],
    label: '#05 · 05-history.png',
    tab: 'history',
  },
  '06': {
    file: '06-editor.png',
    legacy: ['ipad-editor.png', 'editor.png'],
    label: '#06 · 06-editor.png',
    tab: 'editor',
  },
  '07': {
    file: '07-settings.png',
    legacy: ['settings.png'],
    label: '#07 · 07-settings.png',
    tab: 'settings',
    video: 'broll-settings.mp4',
  },
  '08': {
    file: '08-watch-list.png',
    legacy: ['08-watch.png', 'watch.png'],
    label: '#08 · 08-watch-list.png',
    tab: 'watch',
  },
  '08a': {
    file: '08-watch-list.png',
    legacy: ['08-watch.png', 'watch.png'],
    label: '#08a · lista schede',
    tab: 'watch',
    step: 'list',
  },
  '08b': {
    file: '08-watch-start.png',
    legacy: ['08-watch.png', 'watch.png'],
    label: '#08b · avvio',
    tab: 'watch',
    step: 'start',
  },
  '08c': {
    file: '08-watch-active.png',
    legacy: ['08-watch.png', 'watch.png'],
    label: '#08c · sessione',
    tab: 'watch',
    step: 'active',
  },
  '08d': {
    file: '08-watch-done.png',
    legacy: ['08-watch.png', 'watch.png'],
    label: '#08d · fine',
    tab: 'watch',
    step: 'done',
  },
  '09': {
    file: '09-gps-map.png',
    legacy: [],
    label: '#09 · 09-gps-map.png',
    tab: 'gps',
  },
  '10': {
    file: '10-trainer.png',
    legacy: [],
    label: '#10 · 10-trainer.png',
    tab: 'trainer',
    video: 'broll-trainer.mp4',
  },
  '10a': {
    file: '10-trainer-ipad.png',
    legacy: ['11-studio-ipad.png', '10-trainer.png'],
    label: '#10a · 10-trainer-ipad.png',
    tab: 'trainer',
    device: 'ipad',
  },
  '11': {
    file: '11-studio-ipad.png',
    legacy: ['11-studio.png'],
    label: '#11 · 11-studio-ipad.png',
    tab: 'studio',
  },
  '12': {
    file: '12-prep-checklist.png',
    legacy: ['01-home.png', 'home.png'],
    label: '#12 · 12-prep-checklist.png',
    tab: 'prep',
  },
  '13': {
    file: '13-ai-import.png',
    legacy: ['06-editor.png'],
    label: '#13 · 13-ai-import.png',
    tab: 'ai',
  },
  '14': {
    file: '14-summary-reminder.png',
    legacy: ['02-runner.png', 'runner.png'],
    label: '#14 · 14-summary-reminder.png',
    tab: 'summary',
  },
  '15': {
    file: '15-history-detail.png',
    legacy: ['05-history.png', 'history.png'],
    label: '#15 · 15-history-detail.png',
    tab: 'historyDetail',
  },
  '16': {
    file: '16-gps-charts.png',
    legacy: ['09-gps-map.png'],
    label: '#16 · 16-gps-charts.png',
    tab: 'gpsCharts',
  },
  '17': {
    file: '17-exercise-editor.png',
    legacy: ['06-editor.png'],
    label: '#17 · 17-exercise-editor.png',
    tab: 'exerciseEditor',
  },
  '18': {
    file: '18-exercise-gif.png',
    legacy: [],
    label: '#18 · 18-exercise-gif.png',
    tab: 'muscleMap',
  },
  '19': {
    file: '19-muscle-map.png',
    legacy: [],
    label: '#19 · 19-muscle-map.png',
    tab: 'muscleMap',
  },
  '20': {
    file: '20-ai-result.png',
    legacy: ['06-editor.png', '13-ai-import.png'],
    label: '#20 · 20-ai-result.png',
    tab: 'ai',
  },
  '21': {
    file: '21-runner-rest.png',
    legacy: ['02-runner.png', 'runner.png'],
    label: '#21 · 21-runner-rest.png',
    tab: 'runner',
  },
  '22': {
    file: '22-swim-setup.png',
    legacy: [],
    label: '#22 · 22-swim-setup.png',
    tab: 'swim',
  },
  '23': {
    file: '23-swim-session.png',
    legacy: [],
    label: '#23 · 23-swim-session.png',
    tab: 'swim',
  },
  '24': {
    file: '21-mobility.png',
    legacy: ['24-mobility.png', '18-exercise-gif.png', '01-home.png', 'home.png'],
    label: '#24 · 21-mobility.png',
    tab: 'mobility',
  },
  '25': {
    file: '21-pilates.png',
    legacy: ['21-pilates2.png', '25-pilates.png', '19-muscle-map.png', '06-editor.png'],
    label: '#25 · 21-pilates.png',
    tab: 'pilates',
  },
  '33': {
    file: '33-athlete-scope-iphone.png',
    legacy: ['01-home.png', 'home.png'],
    label: '#33 · ambito atleta',
    tab: 'athleteScope',
  },
  '33b': {
    file: '33-home-schede-scope-iphone.png',
    legacy: ['01-home.png'],
    label: '#33b · schede in ambito',
    tab: 'sheetsScope',
  },
};

const SHOT_BASE = 'assets/screenshots/';
const VIDEO_BASE = 'assets/videos/';

/** English captures that exist next to the Italian file (`name.png` → `name-en.png`). */
const EN_SHOT_FILES = new Set(
  `01-home-en.png 02-runner-en.png 03-calendar-en.png 04-analytics-ipad-en.png
   04-progress-en.png 05-history-en.png 06-editor-en.png 07-settings-en.png
   08-watch-active-en.png 08-watch-done-en.png 08-watch-hero-en.png
   08-watch-list-en.png 08-watch-start-en.png 09-gps-map-en.png
   10-anagrafica-detail-ipad-en.png 10-anagrafica-ipad-en.png 10-bio-ipad-en.png
   10-send-ipad-en.png 10-share-ipad-en.png 10-trainer-ipad-en.png 10-trainer-en.png
   11-studio-ipad-en.png 12-prep-checklist-en.png 13-ai-import-en.png
   14-summary-reminder-en.png 15-history-detail-en.png 16-gps-charts-en.png
   17-exercise-editor-en.png 18-exercise-gif-en.png 19-muscle-map-en.png
   20-ai-result-en.png 21-mobility-en.png 21-pilates-en.png 21-pilates2-en.png
   21-runner-rest-en.png 22-swim-setup-en.png 23-swim-session-en.png
   24-mobility-en.png 25-pilates-en.png 27-assignment-matrix-ipad-en.png
   28-scheda-a4-en.png 28-scheda-contatti-en.png 28-scheda-menu-en.png
   33-athlete-scope-iphone-en.png 33-home-schede-scope-iphone-en.png`
    .split(/\s+/)
    .filter(Boolean),
);

function localizeShotFile(file) {
  if (!file) return file;
  const hashAt = file.indexOf('#');
  const beforeHash = hashAt >= 0 ? file.slice(0, hashAt) : file;
  const hashPart = hashAt >= 0 ? file.slice(hashAt) : '';
  const q = beforeHash.indexOf('?');
  const path = q >= 0 ? beforeHash.slice(0, q) : beforeHash;
  const query = q >= 0 ? beforeHash.slice(q) : '';
  const name = path.split('/').pop();
  if (!/\.png$/i.test(name) || /-en\.png$/i.test(name) || /-it\.png$/i.test(name)) {
    return file;
  }
  const lang = document.documentElement.lang
    || (window.siteI18n && window.siteI18n.lang)
    || 'it';
  if (lang !== 'en') return file;
  const enName = name.replace(/\.png$/i, '-en.png');
  if (!EN_SHOT_FILES.has(enName)) return file;
  return path.replace(/[^/]+$/, enName) + query + hashPart;
}

function applyLocalizedShots() {
  document.querySelectorAll('img[src*="screenshots/"], video[poster*="screenshots/"]').forEach((el) => {
    if (el.hasAttribute('data-shot-fixed')) return;
    const attr = el.tagName === 'VIDEO' ? 'poster' : 'src';
    if (!el.dataset.shotBase) el.dataset.shotBase = el.getAttribute(attr) || '';
    const next = localizeShotFile(el.dataset.shotBase);
    if (next && el.getAttribute(attr) !== next) el.setAttribute(attr, next);
  });
}

window.localizeShotFile = localizeShotFile;
window.applyLocalizedShots = applyLocalizedShots;

window.strideShotFallback = function strideShotFallback(img) {
  const tried = (img.dataset.tried || '').split(',').filter(Boolean);
  // Mark the URL that just failed so we never retry the same 404
  // (browsers often skip a second onerror for an identical src).
  const failed = (img.currentSrc || img.getAttribute('src') || '').split('/').pop();
  if (failed && !tried.includes(failed)) tried.push(failed);

  const chain = [];
  const fb = (img.dataset.fallbacks || '').split(',').map((s) => s.trim()).filter(Boolean);
  chain.push(...fb);

  for (const name of chain) {
    if (tried.includes(name)) continue;
    tried.push(name);
    img.dataset.tried = tried.join(',');
    img.src = SHOT_BASE + name;
    img.hidden = false;
    return;
  }
  img.dataset.tried = tried.join(',');
  img.hidden = true;
  const mock = img.nextElementSibling;
  if (mock && mock.classList.contains('screen')) mock.hidden = false;
};

/** Watch shots: after file fallbacks, reveal the CSS mock face. */
window.strideWatchShotFallback = function strideWatchShotFallback(img) {
  window.strideShotFallback(img);
  if (img.hidden) {
    const mock = img.parentElement?.querySelector('.watch-mock');
    if (mock) mock.hidden = false;
  }
};

const WATCH_STEPS = {
  list: { file: '08-watch-list.png', label: '#08a · 08-watch-list.png' },
  start: { file: '08-watch-start.png', label: '#08b · 08-watch-start.png' },
  active: { file: '08-watch-active.png', label: '#08c · 08-watch-active.png' },
  done: { file: '08-watch-done.png', label: '#08d · 08-watch-done.png' },
};

function setWatchStep(step) {
  const key = WATCH_STEPS[step] ? step : 'list';
  document.querySelectorAll('.watch-flow-item').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.watchStep === key);
  });
  document.querySelectorAll('.watch-step-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.watchStep === key);
  });
  const label = document.getElementById('showcaseWatchLabel');
  if (label) label.textContent = WATCH_STEPS[key].label;
}

function setShowcaseMode(mode) {
  const devices = document.querySelector('.showcase-devices');
  const watchFlow = document.getElementById('showcaseWatchFlow');
  const phone = document.getElementById('showcasePhone');
  const broll = document.getElementById('showcaseBroll');
  const video = document.getElementById('showcaseVideo');
  const isWatch = mode === 'watch';
  const isBroll = mode === 'broll';
  devices?.classList.toggle('is-watch-mode', isWatch);
  devices?.classList.toggle('is-broll-mode', isBroll);
  if (watchFlow) watchFlow.hidden = !isWatch;
  if (phone) phone.hidden = isWatch || isBroll;
  if (broll) broll.hidden = !isBroll;
  if (!isBroll && video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
}

/** iPad shots: keep landscape frame; show mock UI if files are missing. */
window.strideIpadShotFallback = function strideIpadShotFallback(img) {
  window.strideShotFallback(img);
  if (!img.hidden) return;
  const screen = img.closest('.ipad-pro-screen');
  const mock = screen?.querySelector('.ipad-pro-mock');
  if (mock) mock.hidden = false;
  // Keep thumb frames landscape even without image.
  const frame = img.closest('.ipad-thumb-frame');
  if (frame) frame.classList.add('is-empty');
};

function shotCandidates(id) {
  const entry = SHOT_CATALOG[id];
  if (!entry) return [];
  return [entry.file, ...(entry.legacy || [])];
}

function setShowcaseShot(id) {
  if (document.querySelector('.showcase-devices .marketing-scene')) return;
  const entry = SHOT_CATALOG[id];
  const img = document.getElementById('showcaseShot');
  const label = document.getElementById('showcaseShotLabel');
  const video = document.getElementById('showcaseVideo');
  const brollLabel = document.getElementById('showcaseBrollLabel');
  if (!entry || !img) return;

  const isWatch = entry.tab === 'watch' || id === '08' || id.startsWith('08');
  if (isWatch) {
    setShowcaseMode('watch');
    setWatchStep(entry.step || 'list');
    return;
  }

  if (entry.video && video) {
    setShowcaseMode('broll');
    const poster = SHOT_BASE + entry.file;
    video.dataset.shotBase = poster;
    video.poster = localizeShotFile(poster);
    video.src = VIDEO_BASE + entry.video;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    const play = video.play();
    if (play && typeof play.catch === 'function') play.catch(() => {});
    if (brollLabel) brollLabel.textContent = entry.label + ' · demo';
    if (label) label.textContent = entry.label;
    return;
  }

  setShowcaseMode('phone');
  img.dataset.tried = '';
  img.dataset.shot = id;
  img.dataset.fallbacks = (entry.legacy || []).join(',');
  img.alt = `KINEVA FIT screenshot ${id}`;
  img.hidden = false;
  const shotUrl = SHOT_BASE + entry.file;
  img.dataset.shotBase = shotUrl;
  img.src = localizeShotFile(shotUrl);
  if (label) label.textContent = entry.label;
}

function probeShotStatus() {
  document.querySelectorAll('.shot-status[data-check]').forEach((el) => {
    const names = el.dataset.check.split(',').map((s) => s.trim()).filter(Boolean);
    let i = 0;
    const tryNext = () => {
      if (i >= names.length) {
        el.textContent = 'todo';
        el.className = 'shot-status missing';
        return;
      }
      const name = names[i++];
      const probe = new Image();
      probe.onload = () => {
        el.textContent = 'ok';
        el.className = 'shot-status ready';
        el.title = name;
      };
      probe.onerror = tryNext;
      probe.src = SHOT_BASE + name + '?v=' + Date.now();
    };
    tryNext();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  if (document.getElementById('featureList')) {
    const setCartoon = (element, index) => {
      const tile = index % 16;
      const sheet = Math.floor(index / 16) + 1;
      const url = new URL(`assets/marketing/landing-scenes-${sheet}.png`, document.baseURI);
      element.style.setProperty('--cartoon-image', `url("${url.href}")`);
      element.style.setProperty('--cartoon-position',
        `${(tile % 4) * 100 / 3}% ${Math.floor(tile / 4) * 100 / 3}%`);
    };
    const sectionCartoons = {
      cerca: 0,
      'schede-cliente': 1,
      story: 2,
      tipologie: 3,
      platforms: 4,
      features: 5,
      analytics: 6,
      history: 7,
      autocarico: 8,
      watch: 9,
      ipad: 10,
      'trainer-studio': 11,
      'trainer-efficiency': 12,
      'staff-trainers': 13,
      'backup-export': 14,
      'mobility-pilates': 15,
      'ai-import': 16,
      highlights: 17,
      screens: 18,
      plans: 19,
      download: 20,
      publisher: 21,
    };
    Object.entries(sectionCartoons).forEach(([id, index]) => {
      const heading = document.getElementById(id)?.querySelector('h2');
      if (!heading) return;
      heading.parentElement.classList.add('section-cartoon-head');
      heading.parentElement.dataset.cartoon = String(index);
      const sheet = Math.floor(index / 4) + 1;
      const url = new URL(`assets/marketing/section-motion-${sheet}.webp`, document.baseURI);
      heading.parentElement.style.setProperty('--cartoon-image', `url("${url.href}")`);
      heading.parentElement.style.setProperty('--cartoon-row', `${(index % 4) * 100 / 3}%`);
      const cartoon = document.createElement('span');
      cartoon.className = 'section-cartoon';
      cartoon.setAttribute('aria-hidden', 'true');
      heading.parentElement.appendChild(cartoon);
    });
    document.querySelectorAll('#featureList .feature-item[data-art]').forEach((item) => {
      const index = Number(item.dataset.art);
      const row = item.querySelector('.feature-row');
      if (!row || !Number.isInteger(index) || index < 22 || index >= 40) return;
      setCartoon(item, index);
      const cartoon = document.createElement('span');
      cartoon.className = 'feature-cartoon';
      cartoon.setAttribute('aria-hidden', 'true');
      row.appendChild(cartoon);
    });
  }

  const featureList = document.getElementById('featureList');
  const featureScreenshotCaptions = {
    '01-home.png': ['Home con le schede pronte per allenarti', 'Home screen with workouts ready to start'],
    '02-runner.png': ['Sessione guidata con esercizi e tempi', 'Guided session with exercises and timings'],
    '03-calendar.png': ['Calendario delle sessioni pianificate', 'Calendar of planned workouts'],
    '04-analytics-ipad.png': ['Analisi dei progressi su iPad', 'Progress analytics on iPad'],
    '04-progress.png': ['Andamento dei progressi e degli obiettivi', 'Progress and goals overview'],
    '05-history.png': ['Storico delle sessioni concluse', 'History of completed sessions'],
    '06-editor.png': ['Editor per comporre la scheda', 'Workout plan editor'],
    '07-settings.png': ['Impostazioni e preferenze personali', 'Settings and personal preferences'],
    '08-watch-active.png': ['Apple Watch · allenamento in corso', 'Apple Watch · workout in progress'],
    '08-watch-done.png': ['Apple Watch · riepilogo della sessione', 'Apple Watch · workout summary'],
    '08-watch-list.png': ['Apple Watch · scegli una scheda', 'Apple Watch · choose a workout'],
    '08-watch-start.png': ['Apple Watch · avvia la sessione', 'Apple Watch · start the session'],
    '09-gps-map.png': ['Percorso GPS della sessione outdoor', 'GPS route for the outdoor session'],
    '10-trainer.png': ['Area trainer · clienti e schede', 'Trainer workspace · clients and programs'],
    '11-studio-ipad.png': ['Panoramica dello studio su iPad', 'Studio overview on iPad'],
    '12-prep-checklist.png': ['Checklist per preparare l’allenamento', 'Checklist to get ready for training'],
    '13-ai-import.png': ['Acquisizione della scheda da una foto', 'Capture a workout plan from a photo'],
    '14-summary-reminder.png': ['Riepilogo dell’allenamento con promemoria', 'Workout summary with a reminder'],
    '15-history-detail.png': ['Dettaglio di una sessione nello storico', 'Workout details in the history'],
    '16-gps-charts.png': ['Grafici di passo e prestazioni GPS', 'GPS pace and performance charts'],
    '17-exercise-editor.png': ['Dettaglio esercizio e tecnica di allenamento', 'Exercise details and training technique'],
    '18-exercise-gif.png': ['Dimostrazione del movimento con animazione', 'Animated exercise demonstration'],
    '19-muscle-map.png': ['Mappa dei gruppi muscolari coinvolti', 'Map of the muscles involved'],
    '20-ai-result.png': ['Scheda estratta dall’AI, da verificare', 'AI-extracted workout plan to review'],
    '21-mobility.png': ['Esercizi e progressioni di mobilità', 'Mobility exercises and progressions'],
    '21-pilates.png': ['Pilates · impostazione dell’esercizio', 'Pilates · exercise setup'],
    '21-pilates2.png': ['Pilates · esecuzione dell’esercizio', 'Pilates · exercise in progress'],
    '22-swim-setup.png': ['Impostazione della sessione di nuoto', 'Swim session setup'],
    '23-swim-session.png': ['Sessione in vasca · serie e distanza', 'Pool session · sets and distance'],
    '28-scheda-a4.png': ['Scheda illustrata pronta per la stampa A4', 'Illustrated workout sheet ready for A4 printing'],
    '28-scheda-contatti.png': ['Dati e contatti dello studio', 'Studio details and contact information'],
    '28-scheda-menu.png': ['Azioni e stampa della scheda', 'Workout sheet actions and printing'],
    '33-athlete-scope-iphone.png': [
      'Oggi con atleta attivo — tinta e feedback',
      'Today with active athlete — tint and scope cue',
    ],
    '33-home-schede-scope-iphone.png': [
      'Schede nel contesto del cliente selezionato',
      'Workouts while a client is selected',
    ],
    '10-trainer-ipad.png': ['Anagrafica clienti su iPad', 'Client registry on iPad'],
  };
  const screenshotCaption = (file, item, index) => {
    const languageIndex = window.siteI18n?.lang === 'it' ? 0 : 1;
    return featureScreenshotCaptions[file]?.[languageIndex]
      || `${item.querySelector('.feature-text strong')?.textContent || 'KINEVA FIT'} · ${index + 1}`;
  };
  featureList?.querySelectorAll('.feature-item').forEach((item, index) => {
    const row = item.querySelector('.feature-row');
    if (!row) return;

    const panel = document.createElement('div');
    panel.className = 'feature-panel';
    panel.id = `feature-panel-${item.dataset.art || index + 1}`;
    panel.hidden = true;
    row.insertAdjacentElement('afterend', panel);
    row.setAttribute('role', 'button');
    row.setAttribute('tabindex', '0');
    row.setAttribute('aria-expanded', 'false');
    row.setAttribute('aria-controls', panel.id);

    const chevron = document.createElement('span');
    chevron.className = 'feature-chevron';
    chevron.setAttribute('aria-hidden', 'true');
    row.appendChild(chevron);

    const buildPanel = () => {
      if (panel.dataset.ready === '1') return;
      const shots = (item.dataset.shots || '').split(',').map((file) => file.trim()).filter(Boolean);
      const watchSequence = item.dataset.watch === '1';
      const media = document.createElement('div');
      media.className = watchSequence ? 'feature-panel-media feature-watch-grid' : 'feature-panel-media';

      shots.forEach((file, shotIndex) => {
        const figure = document.createElement('figure');
        let frame = figure;
        if (!watchSequence) {
          frame = document.createElement('div');
          frame.className = /ipad|scheda-a4/i.test(file) ? 'feature-tablet' : 'feature-phone';
        }
        const image = document.createElement('img');
        image.dataset.shotBase = SHOT_BASE + file;
        image.dataset.fallbacks = file;
        image.src = localizeShotFile(image.dataset.shotBase);
        image.alt = screenshotCaption(file, item, shotIndex);
        image.loading = 'lazy';
        image.decoding = 'async';
        if (watchSequence) {
          image.width = 374;
          image.height = 446;
        }
        image.onerror = function onError() {
          window.strideShotFallback?.(this);
        };
        frame.appendChild(image);
        if (!watchSequence) figure.appendChild(frame);

        const caption = document.createElement('figcaption');
        caption.className = 'feature-shot-cap';
        caption.dataset.screenshotFile = file;
        caption.dataset.screenshotIndex = String(shotIndex);
        caption.textContent = image.alt;
        figure.appendChild(caption);
        media.appendChild(figure);
      });

      const inner = document.createElement('div');
      inner.className = 'feature-panel-inner';
      const copyText = item.querySelector('.feature-text span')?.textContent?.trim();
      if (copyText) {
        const copy = document.createElement('p');
        copy.className = 'feature-panel-copy';
        copy.textContent = copyText;
        inner.appendChild(copy);
      }
      inner.appendChild(media);
      panel.appendChild(inner);
      panel.dataset.ready = '1';
    };

    const closeOthers = () => {
      featureList.querySelectorAll('.feature-item.is-open').forEach((openItem) => {
        if (openItem === item) return;
        openItem.classList.remove('is-open');
        openItem.querySelector('.feature-row')?.setAttribute('aria-expanded', 'false');
        const openPanel = openItem.querySelector('.feature-panel');
        if (openPanel) openPanel.hidden = true;
      });
    };

    const toggle = () => {
      const willOpen = !item.classList.contains('is-open');
      closeOthers();
      if (willOpen) {
        buildPanel();
        item.classList.add('is-open');
        row.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      } else {
        item.classList.remove('is-open');
        row.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
      }
    };

    row.addEventListener('click', toggle);
    row.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggle();
    });
  });

  document.addEventListener('site-language-change', () => {
    featureList?.querySelectorAll('.feature-shot-cap[data-screenshot-file]').forEach((caption) => {
      const item = caption.closest('.feature-item');
      const index = Number(caption.dataset.screenshotIndex || 0);
      const description = screenshotCaption(caption.dataset.screenshotFile, item, index);
      caption.textContent = description;
      const image = caption.parentElement.querySelector('img');
      if (image) {
        image.alt = description;
        image.dataset.tried = '';
        image.hidden = false;
        image.src = localizeShotFile(
          image.dataset.shotBase || `${SHOT_BASE}${caption.dataset.screenshotFile}`,
        );
      }
    });
  });

  const carouselSlidesVisible = (carousel) => {
    const slides = Array.from(carousel.querySelectorAll('.mkt-slide'));
    return slides.filter((slide) => window.getComputedStyle(slide).display !== 'none');
  };

  const syncWhatCartoonFallback = () => {
    const carousel = document.querySelector('[data-what-cartoon-carousel]');
    if (!carousel) return;
    const studioHidden = document.documentElement.classList.contains('studio-plan-hidden')
      || document.body.classList.contains('studio-plan-hidden');
    carousel.querySelectorAll('.mkt-slide--what-analytics-fallback').forEach((slide) => {
      slide.toggleAttribute('data-cartoon-fallback-off', !studioHidden);
    });
  };
  syncWhatCartoonFallback();

  document.querySelectorAll('[data-mkt-feature-open]').forEach((button) => {
    button.addEventListener('click', () => {
      const list = document.querySelector('[data-feature-accordion-list]');
      if (!list) return;
      const items = Array.from(list.querySelectorAll('[data-feature-accordion]'));
      const index = Number(button.dataset.mktFeatureOpen);
      const item = items[index];
      if (!item || window.getComputedStyle(item).display === 'none') return;
      items.forEach((other) => { other.open = other === item; });
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  document.querySelectorAll('[data-preview-carousel]').forEach((carousel) => {
    const controls = carousel.querySelector('.mkt-carousel-controls');
    const previous = carousel.querySelector('[data-preview-prev]');
    const next = carousel.querySelector('[data-preview-next]');
    const toggle = carousel.querySelector('[data-preview-toggle]');
    if (!controls || !previous || !next || !toggle) return;
    let active = 0;
    let timer = null;
    let inView = false;
    let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let interacting = false;
    const visibleSlides = () => carouselSlidesVisible(carousel);
    const show = (index) => {
      const slides = visibleSlides();
      if (!slides.length) return;
      active = ((index % slides.length) + slides.length) % slides.length;
      carousel.querySelectorAll('.mkt-slide').forEach((slide) => { slide.hidden = true; });
      slides[active].hidden = false;
    };
    if (visibleSlides().length < 2) {
      show(0);
      return;
    }
    const setToggleLabel = () => {
      const dict = window.siteI18n?.translations?.[window.siteI18n.lang] || {};
      toggle.textContent = dict[paused ? 'preview.play' : 'preview.pause']
        || (paused ? 'Resume' : 'Pause');
    };
    const stop = () => {
      if (!timer) return;
      window.clearInterval(timer);
      timer = null;
    };
    const update = () => {
      stop();
      setToggleLabel();
      if (!paused && inView && !interacting && !document.hidden) {
        timer = window.setInterval(() => show(active + 1), 5200);
      }
    };
    previous.addEventListener('click', () => { show(active - 1); update(); });
    next.addEventListener('click', () => { show(active + 1); update(); });
    toggle.addEventListener('click', () => {
      paused = !paused;
      if (!paused) interacting = false;
      update();
    });
    carousel.addEventListener('pointerenter', () => { interacting = true; update(); });
    carousel.addEventListener('pointerleave', () => { interacting = false; update(); });
    carousel.addEventListener('focusin', () => { interacting = true; update(); });
    carousel.addEventListener('focusout', (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        interacting = false;
        update();
      }
    });
    document.addEventListener('visibilitychange', update);
    document.addEventListener('site-language-change', setToggleLabel);
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionPreference.addEventListener?.('change', (event) => {
      paused = event.matches;
      update();
    });
    const refreshSlides = () => {
      if (carousel.matches('[data-what-cartoon-carousel]')) syncWhatCartoonFallback();
      const count = visibleSlides().length;
      if (count < 1) return;
      if (active >= count) active = 0;
      show(active);
      controls.hidden = count < 2;
      update();
    };
    show(0);
    controls.hidden = visibleSlides().length < 2;
    document.addEventListener('kineva-studio-plan-change', refreshSlides);
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        update();
      }, { threshold: 0.25 });
      observer.observe(carousel);
    } else {
      inView = true;
      update();
    }
    carousel._refreshPreviewSlides = refreshSlides;
  });

  document.querySelectorAll('[data-feature-accordion-list]').forEach((list) => {
    const items = Array.from(list.querySelectorAll('[data-feature-accordion]'));
    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  });

  const handoffMotion = document.querySelector('.handoff-motion');
  if (handoffMotion) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          handoffMotion.classList.add('is-visible');
          observer.disconnect();
        }
      }, { threshold: 0.5 });
      observer.observe(handoffMotion);
    } else {
      handoffMotion.classList.add('is-visible');
    }
  }

  const langToggle = document.getElementById('langToggle');
  langToggle?.addEventListener('click', () => {
    window.siteI18n.toggle();
    document.dispatchEvent(new Event('site-language-change'));
  });

  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');
  navToggle?.addEventListener('click', () => {
    const open = navMobile.hidden;
    navMobile.hidden = !open;
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navMobile?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMobile.hidden = true;
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const drops = document.querySelectorAll('.nav-drop');
  const closeDrops = (except) => {
    drops.forEach((drop) => {
      if (drop === except) return;
      drop.classList.remove('is-open');
      drop.querySelector('.nav-drop-btn')?.setAttribute('aria-expanded', 'false');
    });
  };
  drops.forEach((drop) => {
    const btn = drop.querySelector('.nav-drop-btn');
    btn?.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = !drop.classList.contains('is-open');
      closeDrops(drop);
      drop.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    drop.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDrops());
    });
  });
  document.addEventListener('click', () => closeDrops());
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeDrops();
  });

  const tabs = document.querySelectorAll('.screens-tabs .tab');
  const panels = document.querySelectorAll('.tab-panel');

  const activateTab = (tab) => {
    const id = tab.dataset.tab;
    const shot = tab.dataset.shot || '01';
    tabs.forEach((t) => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', String(t === tab));
    });
    panels.forEach((p) => p.classList.toggle('active', p.dataset.panel === id));
    setShowcaseShot(shot);
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab));
  });

  document.querySelectorAll('.watch-step-btn, .watch-flow-item').forEach((el) => {
    el.addEventListener('click', () => {
      const step = el.dataset.watchStep;
      if (!step) return;
      const watchTab = document.querySelector('.screens-tabs .tab[data-tab="watch"]');
      if (watchTab && !watchTab.classList.contains('active')) activateTab(watchTab);
      setShowcaseMode('watch');
      setWatchStep(step);
    });
  });

  const setWatchPromoStep = (step) => {
    const key = step || 'list';
    document.querySelectorAll('.watch-seq-item').forEach((el) => {
      const on = el.dataset.watchPromo === key;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll('.watch-promo-step').forEach((btn) => {
      const on = btn.dataset.watchPromo === key;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
  };

  document.querySelectorAll('[data-watch-promo]').forEach((el) => {
    el.addEventListener('click', () => setWatchPromoStep(el.dataset.watchPromo));
  });

  // Auto-advance watch sequence while section is in view
  const watchSection = document.getElementById('watch');
  const watchOrder = ['list', 'start', 'active', 'done'];
  let watchIdx = 0;
  let watchTimer = null;
  const advanceWatch = () => {
    watchIdx = (watchIdx + 1) % watchOrder.length;
    setWatchPromoStep(watchOrder[watchIdx]);
  };
  const startWatchAuto = () => {
    if (watchTimer) return;
    watchTimer = window.setInterval(advanceWatch, 2800);
  };
  const stopWatchAuto = () => {
    if (watchTimer) {
      window.clearInterval(watchTimer);
      watchTimer = null;
    }
  };
  if (watchSection && 'IntersectionObserver' in window) {
    const wio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) startWatchAuto();
          else stopWatchAuto();
        });
      },
      { threshold: 0.35 },
    );
    wio.observe(watchSection);
  }
  watchSection?.addEventListener('pointerdown', () => {
    stopWatchAuto();
  }, { once: true });

  // iPad workbench: 3-image carousel (anagrafica · assign · bio) + step copy tabs.
  const setIpadStep = (step) => {
    const key = step || 'clients';
    document.querySelectorAll('.ipad-step-btn').forEach((btn) => {
      const on = btn.dataset.ipadStep === key;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
  };

  document.querySelectorAll('.ipad-step-btn').forEach((el) => {
    el.addEventListener('click', () => setIpadStep(el.dataset.ipadStep));
  });

  const ipadCarousel = document.querySelector('[data-ipad-carousel]');
  if (ipadCarousel) {
    const slides = Array.from(ipadCarousel.querySelectorAll('[data-ipad-slide]'));
    const dotsHost = ipadCarousel.querySelector('[data-ipad-carousel-dots]');
    const captionEl = document.getElementById('ipadHeroCaption');
    let ipadIdx = 0;
    let ipadTimer = null;

    const captionFor = (slide) => {
      const key = slide?.dataset.captionKey;
      if (key && window.siteI18n?.translations) {
        const lang = window.siteI18n.lang || 'it';
        const dict =
          window.siteI18n.translations[lang] ||
          window.siteI18n.translations.it ||
          {};
        if (dict[key]) return dict[key];
      }
      return slide?.alt || '';
    };

    const goIpad = (index) => {
      if (!slides.length) return;
      ipadIdx = ((index % slides.length) + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const on = i === ipadIdx;
        slide.classList.toggle('is-active', on);
        if (on) slide.removeAttribute('hidden');
        else slide.setAttribute('hidden', '');
      });
      dotsHost?.querySelectorAll('.ipad-carousel-dot').forEach((dot, i) => {
        dot.setAttribute('aria-selected', String(i === ipadIdx));
      });
      if (captionEl) {
        const text = captionFor(slides[ipadIdx]);
        captionEl.textContent = text;
        const key = slides[ipadIdx]?.dataset.captionKey;
        if (key) captionEl.setAttribute('data-i18n', key);
      }
    };

    if (dotsHost) {
      dotsHost.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'ipad-carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Snapshot ${i + 1}`);
        dot.setAttribute('aria-selected', String(i === 0));
        dot.addEventListener('click', () => {
          stopIpadAuto();
          goIpad(i);
        });
        dotsHost.appendChild(dot);
      });
    }

    ipadCarousel
      .querySelector('[data-ipad-carousel-prev]')
      ?.addEventListener('click', () => {
        stopIpadAuto();
        goIpad(ipadIdx - 1);
      });
    ipadCarousel
      .querySelector('[data-ipad-carousel-next]')
      ?.addEventListener('click', () => {
        stopIpadAuto();
        goIpad(ipadIdx + 1);
      });

    const startIpadAuto = () => {
      if (ipadTimer || slides.length < 2) return;
      ipadTimer = window.setInterval(() => goIpad(ipadIdx + 1), 3800);
    };
    const stopIpadAuto = () => {
      if (!ipadTimer) return;
      window.clearInterval(ipadTimer);
      ipadTimer = null;
    };

    goIpad(0);

    const ipadSection = document.getElementById('ipad');
    if (ipadSection && 'IntersectionObserver' in window) {
      const iio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) startIpadAuto();
            else stopIpadAuto();
          });
        },
        { threshold: 0.3 },
      );
      iio.observe(ipadSection);
    }
    ipadCarousel.addEventListener(
      'pointerdown',
      () => {
        stopIpadAuto();
      },
      { once: true },
    );
  }

  // Studio iPad snapshots: large single-frame carousel + hero banner sync.
  const studioCarousel = document.querySelector('[data-studio-carousel]');
  if (studioCarousel) {
    const slides = Array.from(
      studioCarousel.querySelectorAll('.studio-snap[data-studio-slide]'),
    );
    const dotsHost = studioCarousel.querySelector('[data-studio-carousel-dots]');
    const heroCaption = document.querySelector('[data-studio-hero-caption]');
    const heroArt = document.querySelector('[data-studio-hero-art]');
    const heroArtVariants = [
      'fitness-art--coaching',
      'fitness-art--machine',
      'fitness-art--barbell',
      'fitness-art--barbell',
      'fitness-art--lunges',
      'fitness-art--bench',
    ];
    const studioMotionOk = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let studioIdx = 0;
    let studioTimer = null;

    const heroTitleForSlide = (slide) => {
      const key = slide?.querySelector('h4')?.getAttribute('data-i18n');
      if (!key) return '';
      const lang = window.siteI18n?.lang || 'it';
      const dict = window.siteI18n?.translations?.[lang] || window.siteI18n?.translations?.it || {};
      return dict[key] || slide.querySelector('h4')?.textContent || '';
    };

    const syncStudioHero = () => {
      const slide = slides[studioIdx];
      if (heroCaption && slide) {
        const key = slide.querySelector('h4')?.getAttribute('data-i18n');
        if (key) heroCaption.setAttribute('data-i18n', key);
        const text = heroTitleForSlide(slide);
        if (text) heroCaption.textContent = text;
      }
      if (heroArt) {
        const variant = heroArtVariants[studioIdx] || heroArtVariants[0];
        heroArt.className = `fitness-art ${variant}`;
        heroArt.setAttribute('data-studio-hero-art', '');
        heroArt.setAttribute('aria-hidden', 'true');
      }
      document.querySelectorAll('[data-studio-goto]').forEach((link) => {
        const idx = Number(link.getAttribute('data-studio-goto'));
        link.classList.toggle('is-active', idx === studioIdx);
      });
    };

    const goStudio = (index) => {
      if (!slides.length) return;
      studioIdx = ((index % slides.length) + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const on = i === studioIdx;
        slide.classList.toggle('is-active', on);
        if (on) slide.removeAttribute('hidden');
        else slide.setAttribute('hidden', '');
      });
      dotsHost?.querySelectorAll('.studio-carousel-dot').forEach((dot, i) => {
        dot.setAttribute('aria-selected', String(i === studioIdx));
      });
      syncStudioHero();
    };

    if (dotsHost) {
      dotsHost.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'studio-carousel-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `${i + 1}`);
        dot.setAttribute('aria-selected', String(i === 0));
        dot.addEventListener('click', () => {
          stopStudioAuto();
          goStudio(i);
        });
        dotsHost.appendChild(dot);
      });
    }

    studioCarousel
      .querySelector('[data-studio-carousel-prev]')
      ?.addEventListener('click', () => {
        stopStudioAuto();
        goStudio(studioIdx - 1);
      });
    studioCarousel
      .querySelector('[data-studio-carousel-next]')
      ?.addEventListener('click', () => {
        stopStudioAuto();
        goStudio(studioIdx + 1);
      });

    const advanceStudio = () => goStudio(studioIdx + 1);
    const startStudioAuto = () => {
      if (!studioMotionOk || studioTimer || slides.length < 2) return;
      studioTimer = window.setInterval(advanceStudio, 4200);
    };
    const stopStudioAuto = () => {
      if (!studioTimer) return;
      window.clearInterval(studioTimer);
      studioTimer = null;
    };

    document.querySelectorAll('[data-studio-goto]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const idx = Number(link.getAttribute('data-studio-goto'));
        if (Number.isNaN(idx)) return;
        stopStudioAuto();
        goStudio(idx);
        studioCarousel.scrollIntoView({ behavior: studioMotionOk ? 'smooth' : 'auto', block: 'nearest' });
      });
    });

    const bindShotSlot = (img) => {
      const frame = img.closest('.studio-snap-slot');
      if (!frame) return;
      const markEmpty = () => frame.classList.add('is-empty');
      const markReady = () => frame.classList.remove('is-empty');
      img.addEventListener('error', markEmpty);
      img.addEventListener('load', markReady);
      if (img.complete && img.naturalWidth > 0) {
        markReady();
        return;
      }
      // A hidden carousel slide reports width 0 before it is shown. Marking it
      // empty hides the image and then it never loads.
      const slide = img.closest('.studio-snap');
      const waiting = slide && (slide.hidden || slide.hasAttribute('hidden'));
      if (img.complete && img.naturalWidth === 0 && !waiting) markEmpty();
    };
    slides.forEach((slide) => {
      const img = slide.querySelector('.studio-snap-slot img');
      if (img) bindShotSlot(img);
    });
    document.querySelectorAll('#sheet-print .studio-snap-slot img, #studio-sheets .studio-snap-slot img, #client-registry .studio-snap-slot img').forEach(bindShotSlot);

    const portalForm = document.getElementById('studio-portal-form');
    portalForm?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const msg = document.getElementById('studio-portal-msg');
      const input = document.getElementById('studio-portal-code');
      const text = (key) => {
        const lang = window.siteI18n?.lang || 'it';
        const dict = window.siteI18n?.translations?.[lang] || {};
        return dict[key] || key;
      };
      const say = (key) => {
        if (!msg) return;
        msg.hidden = false;
        msg.textContent = text(key);
      };
      say('studio.portal.wait');
      try {
        const res = await fetch('/api/studio-download', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ code: (input?.value || '').trim() }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          const key = data.error === 'unavailable'
            ? 'studio.portal.errOff'
            : data.error === 'missing'
              ? 'studio.portal.errFile'
              : data.error === 'expired'
                ? 'studio.portal.errExpired'
                : 'studio.portal.err';
          say(key);
          return;
        }
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'KINEVA-FIT-Studio.zip';
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        if (input) input.value = '';
        say('studio.portal.ok');
      } catch {
        say('studio.portal.errOff');
      }
    });

    goStudio(0);

    const studioSection = document.getElementById('trainer-studio');
    const studioHero = document.getElementById('studioActivityHero');
    const studioVisibility = { section: false, hero: false, carousel: false };
    const refreshStudioAuto = () => {
      const onScreen =
        studioVisibility.section || studioVisibility.hero || studioVisibility.carousel;
      if (onScreen) startStudioAuto();
      else stopStudioAuto();
    };
    if ('IntersectionObserver' in window) {
      const sio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === studioSection) studioVisibility.section = entry.isIntersecting;
            if (entry.target === studioHero) studioVisibility.hero = entry.isIntersecting;
            if (entry.target === studioCarousel) studioVisibility.carousel = entry.isIntersecting;
          });
          refreshStudioAuto();
        },
        { threshold: 0.18 },
      );
      if (studioSection) sio.observe(studioSection);
      if (studioHero) sio.observe(studioHero);
      sio.observe(studioCarousel);
    } else {
      studioVisibility.carousel = true;
      refreshStudioAuto();
    }

    document.addEventListener('site-language-change', () => syncStudioHero());
  }

  setShowcaseShot('01');
  initBillingToggle();
  initLandingShotZoom();
  initShotLightbox();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video.promo-broll-video, #showcaseVideo').forEach((v) => {
      v.removeAttribute('autoplay');
      v.pause();
      v.controls = true;
    });
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});

function initBillingToggle() {
  const annualBtn = document.getElementById('billingAnnual');
  const monthlyBtn = document.getElementById('billingMonthly');
  const hint = document.getElementById('billingHint');
  if (!annualBtn || !monthlyBtn) return;

  const apply = (mode) => {
    const annual = mode === 'annual';
    annualBtn.classList.toggle('active', annual);
    monthlyBtn.classList.toggle('active', !annual);
    const lang = window.siteI18n?.lang || 'it';
    const dict = window.siteI18n?.translations?.[lang] || {};

    document.querySelectorAll('.paywall-amount').forEach((el) => {
      el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
    });
    document.querySelectorAll('.paywall-period').forEach((el) => {
      el.textContent = annual
        ? (dict['plans.perYear'] || '/ anno')
        : (dict['plans.perMonth'] || '/ mese');
    });
    document.querySelectorAll('.paywall-equiv').forEach((el) => {
      if (annual) {
        el.textContent =
          el.getAttribute(lang === 'en' ? 'data-annual-hint-en' : 'data-annual-hint-it') || '';
      } else {
        el.textContent = '';
      }
    });

    if (hint) {
      hint.textContent = annual
        ? (dict['plans.annualHint'] || hint.textContent)
        : (dict['plans.monthlyHint'] || hint.textContent);
      hint.classList.toggle('is-monthly', !annual);
    }
  };

  annualBtn.addEventListener('click', () => apply('annual'));
  monthlyBtn.addEventListener('click', () => apply('monthly'));

  const originalToggle = window.siteI18n?.toggle?.bind(window.siteI18n);
  if (originalToggle && window.siteI18n) {
    window.siteI18n.toggle = () => {
      originalToggle();
      apply(annualBtn.classList.contains('active') ? 'annual' : 'monthly');
    };
  }

  apply('annual');
}

/** Hover zoom on landing device mockups (CSS animations override :hover transform). */
function initLandingShotZoom() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const zoomSelector = [
    '.hero-trio__phone',
    '.hero-trio__watch',
    '.hero-trio__ipad',
    '.promo-phone',
    '.showcase-phone',
    '.watch-seq-item',
    '.watch-flow-item',
    '.feature-phone',
    '.feature-tablet',
    '.feature-watch-grid figure',
    '.mkt-feature-shots figure',
    '.mkt-watch-sequence figure',
    '.mkt-slide-visual .mkt-device-frame',
    '.studio-snap-frame',
    '.analytics-shot',
    '.plans-addon-shot',
    '.studio-broll .promo-broll-video',
    '.efficiency-shot-frame',
  ].join(',');

  const bindZoom = (el) => {
    if (!el || el.dataset.zoomBound === '1') return;
    el.dataset.zoomBound = '1';
    el.addEventListener('mouseenter', () => el.classList.add('is-shot-zoomed'));
    el.addEventListener('mouseleave', () => el.classList.remove('is-shot-zoomed'));
    el.addEventListener('blur', () => el.classList.remove('is-shot-zoomed'), true);
  };

  document.querySelectorAll(zoomSelector).forEach(bindZoom);

  document.querySelectorAll('.ipad-hero').forEach((hero) => {
    const frame = hero.querySelector('.ipad-pro-frame');
    if (!frame) return;
    hero.addEventListener('mouseenter', () => frame.classList.add('is-shot-zoomed'));
    hero.addEventListener('mouseleave', () => frame.classList.remove('is-shot-zoomed'));
  });

  const featureList = document.getElementById('featureList');
  featureList?.addEventListener('pointerover', (event) => {
    const target = event.target.closest('.feature-phone, .feature-tablet, .feature-watch-grid figure');
    if (target) target.classList.add('is-shot-zoomed');
  });
  featureList?.addEventListener('pointerout', (event) => {
    const target = event.target.closest('.feature-phone, .feature-tablet, .feature-watch-grid figure');
    if (target && !target.contains(event.relatedTarget)) target.classList.remove('is-shot-zoomed');
  });
}

/** Click-to-lightbox for Studio / iPad carousel snapshots (works on touch too). */
function initShotLightbox() {
  const root = document.createElement('div');
  root.className = 'shot-lightbox';
  root.id = 'shotLightbox';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Snapshot ingrandito');
  root.hidden = true;
  root.innerHTML =
    '<div class="shot-lightbox__panel">' +
    '<button type="button" class="shot-lightbox__close" aria-label="Chiudi">×</button>' +
    '<img class="shot-lightbox__img" alt="">' +
    '<p class="shot-lightbox__caption" hidden></p>' +
    '</div>';
  document.body.appendChild(root);

  const imgEl = root.querySelector('.shot-lightbox__img');
  const captionEl = root.querySelector('.shot-lightbox__caption');
  const closeBtn = root.querySelector('.shot-lightbox__close');
  let lastFocus = null;

  const close = () => {
    if (root.hidden) return;
    root.classList.remove('is-open');
    root.hidden = true;
    root.removeAttribute('open');
    document.body.classList.remove('shot-lightbox-open');
    imgEl.removeAttribute('src');
    captionEl.hidden = true;
    captionEl.textContent = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try {
        lastFocus.focus();
      } catch (_) {
        /* ignore */
      }
    }
    lastFocus = null;
  };

  const open = (src, alt, caption) => {
    if (!src) return;
    lastFocus = document.activeElement;
    imgEl.src = src;
    imgEl.alt = alt || '';
    if (caption) {
      captionEl.textContent = caption;
      captionEl.hidden = false;
    } else {
      captionEl.textContent = '';
      captionEl.hidden = true;
    }
    root.hidden = false;
    root.setAttribute('open', '');
    root.classList.add('is-open');
    document.body.classList.add('shot-lightbox-open');
    closeBtn.focus();
  };

  const resolveImg = (fromEl) => {
    if (!fromEl) return null;
    if (fromEl.matches?.('img')) return fromEl;
    return fromEl.querySelector?.('img.is-active, img');
  };

  const captionNear = (el) => {
    const snap = el.closest?.('.studio-snap');
    if (snap) {
      return snap.querySelector('h4')?.textContent?.trim() || '';
    }
    if (el.closest?.('#analytics')) {
      return (
        document.querySelector('#analytics [data-i18n="analytics.title"]')?.textContent?.trim() ||
        'Analizza dati'
      );
    }
    if (el.closest?.('.plans-addon')) {
      return (
        el.closest('.plans-addon').querySelector('h3')?.textContent?.trim() || 'Pacchetto Pilates'
      );
    }
    const efficiency = el.closest?.('.efficiency-shot');
    if (efficiency) {
      return efficiency.querySelector('figcaption')?.textContent?.trim() || '';
    }
    const host = el.closest?.('.ipad-hero, [data-ipad-carousel]');
    if (!host) return '';
    return host.querySelector?.('.ipad-hero-caption')?.textContent?.trim() || '';
  };

  document.addEventListener('click', (ev) => {
    const galleryImg = ev.target.closest?.(
      '.analytics-gallery img, .history-shots img, .studio-shot-grid img, .studio-snap-slot img, .efficiency-shots img',
    );
    if (galleryImg?.getAttribute('src') && !galleryImg.hidden) {
      ev.preventDefault();
      const cap = galleryImg.closest('figure')?.querySelector('figcaption')?.textContent?.trim() || '';
      open(galleryImg.currentSrc || galleryImg.src, galleryImg.alt || '', cap);
      return;
    }
    const hit = ev.target.closest?.(
      '.studio-snap-frame, .ipad-pro-frame, .ipad-pro-shot.is-active, .analytics-shot, .plans-addon-shot, .efficiency-shot-frame',
    );
    if (!hit) return;
    // Ignore carousel nav / dots inside the same visual block.
    if (ev.target.closest?.('button, a, .ipad-carousel-nav, .studio-carousel-nav, .ipad-carousel-dot, .studio-carousel-dot')) {
      return;
    }
    const img = resolveImg(hit);
    if (!img || !img.getAttribute('src') || img.hidden) return;
    ev.preventDefault();
    open(img.currentSrc || img.src, img.alt || '', captionNear(hit));
  });

  document.querySelectorAll('.studio-snap-frame, .ipad-pro-frame, .analytics-shot, .plans-addon-shot, .efficiency-shot-frame').forEach((frame) => {
    if (frame.dataset.lbBound === '1') return;
    frame.dataset.lbBound = '1';
    frame.setAttribute('role', 'button');
    frame.setAttribute('tabindex', '0');
    frame.setAttribute(
      'aria-label',
      frame.classList.contains('efficiency-shot-frame')
        ? 'Ingrandisci schermata'
        : frame.classList.contains('studio-snap-frame')
          ? 'Ingrandisci snapshot'
          : 'Ingrandisci snapshot iPad',
    );
    frame.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      ev.preventDefault();
      const img = resolveImg(frame);
      if (!img) return;
      open(img.currentSrc || img.src, img.alt || '', captionNear(frame));
    });
  });

  closeBtn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    close();
  });
  root.addEventListener('click', (ev) => {
    if (ev.target === root) close();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !root.hidden) {
      ev.preventDefault();
      close();
    }
  });
}

window.SHOT_CATALOG = SHOT_CATALOG;
window.shotCandidates = shotCandidates;
