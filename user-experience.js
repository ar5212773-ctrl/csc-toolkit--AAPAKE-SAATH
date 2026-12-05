(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const make = (tag, attrs = {}, text = '') => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    if (text) node.textContent = text;
    return node;
  };

  // Quick actions: direct, predictable shortcuts to the main areas.
  const quick = make('div', { class: 'ux-quick-wrap' });
  const quickButton = make('button', { class: 'ux-quick-trigger', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'uxQuickPanel', 'aria-label': 'Open quick actions' }, '⚡');
  const quickPanel = make('div', { class: 'ux-quick-panel', id: 'uxQuickPanel', hidden: '' });
  quickPanel.append(make('strong', {}, 'Quick actions'));
  [
    ['Open all tools', '#tools', '🧰'],
    ['Browse categories', '#categories', '▦'],
    ['CSC services', '#csc-services', '🏛️'],
    ['Send feedback', '#feedback', '✉️']
  ].forEach(([label, href, icon]) => {
    const link = make('a', { href });
    link.append(make('span', { 'aria-hidden': 'true' }, icon), make('span', {}, label));
    quickPanel.append(link);
  });
  const tourLauncher = make('button', { type: 'button', class: 'ux-tour-launch' }, 'Start website tour');
  quickPanel.append(tourLauncher);
  quick.append(quickButton, quickPanel);
  document.body.append(quick);

  quickButton.addEventListener('click', () => {
    const open = quickPanel.hidden;
    quickPanel.hidden = !open;
    quickButton.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('pointerdown', event => {
    if (!quick.contains(event.target)) {
      quickPanel.hidden = true;
      quickButton.setAttribute('aria-expanded', 'false');
    }
  });

  // Guided tour with keyboard and focus support.
  const tourSteps = [
    { target: '.hero', title: 'Welcome to Adarsh Enterprises CSC Toolkit', body: 'Yahan se aap website ka purpose samajh sakte hain aur tools search kar sakte hain.' },
    { target: '#tools', title: 'All tools in one place', body: 'Yahan available tools khol sakte hain. Tool card par click karke uska form use karein.' },
    { target: '#categories', title: 'Browse by category', body: 'Category choose karke apne kaam ke tools jaldi filter karein.' },
    { target: '#csc-services', title: 'CSC service directory', body: 'CSC services ke useful official links yahan milenge.' },
    { target: '#feedback', title: 'Share feedback', body: 'Koi dikkat ya suggestion ho to feedback section ka use karein.' }
  ];
  let tourIndex = 0;
  let tourOverlay;
  const closeTour = () => {
    if (tourOverlay) tourOverlay.remove();
    tourOverlay = null;
    document.body.classList.remove('ux-tour-active');
    try { localStorage.setItem('ae-csc-tour-complete', '1'); } catch (_) {}
  };
  const showTourStep = () => {
    const step = tourSteps[tourIndex];
    const target = $(step.target);
    if (!target) { closeTour(); return; }
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (tourOverlay) tourOverlay.remove();
    tourOverlay = make('div', { class: 'ux-tour-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'uxTourTitle' });
    const count = make('span', { class: 'ux-tour-count' }, `Step ${tourIndex + 1} of ${tourSteps.length}`);
    const title = make('h2', { id: 'uxTourTitle' }, step.title);
    const body = make('p', {}, step.body);
    const actions = make('div', { class: 'ux-tour-actions' });
    const skip = make('button', { type: 'button', class: 'ux-tour-skip' }, 'Skip');
    const next = make('button', { type: 'button', class: 'ux-tour-next' }, tourIndex === tourSteps.length - 1 ? 'Finish' : 'Next');
    skip.addEventListener('click', closeTour);
    next.addEventListener('click', () => {
      if (tourIndex < tourSteps.length - 1) { tourIndex += 1; showTourStep(); }
      else closeTour();
    });
    actions.append(skip, next);
    tourOverlay.append(count, title, body, actions);
    document.body.append(tourOverlay);
    document.body.classList.add('ux-tour-active');
    next.focus();
  };
  const startTour = () => { tourIndex = 0; showTourStep(); quickPanel.hidden = true; quickButton.setAttribute('aria-expanded', 'false'); };
  tourLauncher.addEventListener('click', startTour);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && tourOverlay) closeTour();
  });

  // Mobile bottom navigation, shown only at small viewport widths.
  const bottomNav = make('nav', { class: 'ux-bottom-nav', 'aria-label': 'Quick navigation' });
  [
    ['Home', '#top', '⌂'],
    ['Tools', '#tools', '▦'],
    ['Categories', '#categories', '▤'],
    ['CSC', '#csc-services', '◎'],
    ['Help', '#feedback', '?']
  ].forEach(([label, href, symbol]) => {
    const link = make('a', { href, 'aria-label': label });
    link.append(make('span', { 'aria-hidden': 'true' }, symbol), make('small', {}, label));
    bottomNav.append(link);
  });
  document.body.append(bottomNav);

  // Friendly, non-technical error guidance. Never expose stack traces or private data.
  let errorToast;
  let errorTimer;
  const showFriendlyError = () => {
    if (!errorToast) {
      errorToast = make('div', { class: 'ux-error-toast', role: 'status', 'aria-live': 'polite' });
      const copy = make('div');
      copy.append(make('strong', {}, 'Kuch sahi se load nahi hua'), make('p', {}, 'Internet connection check karein aur dobara try karein. Agar dikkat bani rahe, Feedback section se humein batayein.'));
      const close = make('button', { type: 'button', 'aria-label': 'Close message' }, '×');
      close.addEventListener('click', () => { errorToast.remove(); errorToast = null; clearTimeout(errorTimer); });
      errorToast.append(copy, close);
      document.body.append(errorToast);
    }
    errorToast.hidden = false;
    clearTimeout(errorTimer);
    errorTimer = setTimeout(() => { if (errorToast) errorToast.remove(); errorToast = null; }, 9000);
  };
  window.addEventListener('error', event => {
    if (event && event.message) showFriendlyError();
  });
  window.addEventListener('unhandledrejection', () => showFriendlyError());

  // Show the tour once for first-time visitors, after the page has settled.
  let hasSeenTour = false;
  try { hasSeenTour = localStorage.getItem('ae-csc-tour-complete') === '1'; } catch (_) {}
  if (!hasSeenTour) {
    window.setTimeout(() => {
      if (!document.hidden && !tourOverlay) startTour();
    }, 1800);
  }
})();