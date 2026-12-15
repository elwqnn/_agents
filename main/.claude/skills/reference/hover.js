(() => {
  const props = ['color', 'backgroundColor', 'backgroundImage', 'borderTopColor', 'boxShadow', 'opacity', 'transform', 'translate', 'scale', 'rotate', 'filter', 'textDecorationLine', 'textDecorationColor'];
  const read = e => {
    const s = getComputedStyle(e);
    return props.map(p => s[p]);
  };
  const name = e => `${e.tagName.toLowerCase()} ${(e.innerText || '').trim().slice(0, 24)}`;
  const base = window.__referenceBase;
  if (!base) {
    window.__referenceBase = new Map([...document.querySelectorAll('body *')].map(e => [e, read(e)]));
    return 'Baseline stored. Hover the element, wait 1 second, then run this script again.';
  }
  delete window.__referenceBase;
  const small = e => {
    const r = e.getBoundingClientRect();
    return r.width * r.height < (innerWidth * innerHeight) / 2;
  };
  const chain = [...document.querySelectorAll(':hover')];
  const root = chain.findLast(e => e.matches('a, button, [role="button"], summary, label')) || chain.find(small);
  if (!root) return 'No element is under the pointer.';
  const changes = [];
  for (const e of [root, ...root.querySelectorAll('*')]) {
    const before = base.get(e);
    if (!before) continue;
    const s = getComputedStyle(e);
    read(e).forEach((after, i) => {
      if (after !== before[i]) changes.push([name(e), props[i], before[i], after, `${s.transitionDuration} ${s.transitionTimingFunction}`.slice(0, 80)]);
    });
  }
  return JSON.stringify({ root: name(root), changes: changes.slice(0, 20) });
})()
