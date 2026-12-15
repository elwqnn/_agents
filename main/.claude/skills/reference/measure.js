(() => {
  scrollTo({ top: 0, behavior: 'instant' });
  const visible = e => e.getClientRects().length > 0;
  const els = [document.body, ...document.querySelectorAll('body *')].filter(visible);
  const text = els.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const rect = e => {
    const r = e.getBoundingClientRect();
    return [r.x, r.y, r.width, r.height].map(Math.round);
  };
  const sample = e => {
    const r = rect(e);
    return `${e.tagName.toLowerCase()} ${r[2]}x${r[3]} ${(e.innerText || '').trim().slice(0, 24)}`;
  };
  const top = (list, f, n = 12) => {
    const m = new Map();
    for (const e of list) {
      const v = f(getComputedStyle(e));
      if (!v) continue;
      const row = m.get(v) || [v, 0, sample(e)];
      row[1]++;
      m.set(v, row);
    }
    return [...m.values()].sort((a, b) => b[1] - a[1]).slice(0, n);
  };
  const box = selector => {
    const e = [...document.querySelectorAll(selector)].find(visible);
    return e ? [...rect(e), getComputedStyle(e).position] : null;
  };
  const size = e => parseFloat(getComputedStyle(e).fontSize);
  const largest = text.length ? text.reduce((a, e) => (size(e) > size(a) ? e : a)) : null;
  const layout = s => s.display.includes('flex') || s.display.includes('grid');
  const state = /:(hover|focus-visible)/g;
  const states = new Map();
  let unreadSheets = 0;
  const walk = rules => {
    for (const r of rules) {
      const found = r.selectorText && r.selectorText.match(state);
      if (found) {
        let used = true;
        try {
          used = !!document.querySelector(r.selectorText.replace(state, ''));
        } catch {}
        if (used) {
          for (const d of r.style.cssText.split(';').map(d => d.trim())) {
            if (!d || d.startsWith('--')) continue;
            const key = `${found[0]} | ${d}`;
            const row = states.get(key) || [key, 0, r.selectorText.slice(0, 60)];
            row[1]++;
            states.set(key, row);
          }
        }
      }
      if (r.cssRules) walk(r.cssRules);
    }
  };
  for (const sheet of document.styleSheets) {
    try {
      walk(sheet.cssRules);
    } catch {
      unreadSheets++;
    }
  }
  return JSON.stringify({
    viewport: [innerWidth, innerHeight],
    pageHeight: document.documentElement.scrollHeight,
    page: [getComputedStyle(document.documentElement).backgroundColor, getComputedStyle(document.body).backgroundColor],
    nav: box('nav, header'),
    main: box('main'),
    headings: [...document.querySelectorAll('h1, h2, h3')].filter(visible).slice(0, 10).map(e => {
      const s = getComputedStyle(e);
      return [e.tagName, e.innerText.slice(0, 60), s.fontSize, s.fontWeight, s.letterSpacing, s.color, rect(e)];
    }),
    paragraphs: [...document.querySelectorAll('p')].filter(visible).slice(0, 6).map(rect),
    largest: largest && [getComputedStyle(largest).fontSize, sample(largest)],
    fonts: top(text, s => s.fontFamily.split(',')[0]),
    weights: top(text, s => s.fontWeight),
    type: top(text, s => [s.fontSize, s.lineHeight, s.fontWeight, s.letterSpacing].join(' / '), 16),
    colors: top(text, s => s.color),
    backgrounds: top(els, s => s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor),
    radius: top(els, s => s.borderRadius !== '0px' && s.borderRadius),
    borders: top(els, s => s.borderTopStyle !== 'none' && s.borderTopWidth !== '0px' && s.borderTopWidth + ' ' + s.borderTopColor),
    shadows: top(els, s => s.boxShadow !== 'none' && s.boxShadow),
    gaps: top(els, s => layout(s) && s.gap !== 'normal' && s.gap),
    transitions: top(els, s => s.transitionDuration !== '0s' && [s.transitionProperty.slice(0, 40), s.transitionDuration, s.transitionTimingFunction.slice(0, 60)].join(' | ')),
    animations: top(els, s => s.animationName !== 'none' && [s.animationName, s.animationDuration, s.animationTimingFunction.slice(0, 60)].join(' | ')),
    states: [...states.values()].sort((a, b) => b[1] - a[1]).slice(0, 24),
    unreadSheets,
  });
})()
