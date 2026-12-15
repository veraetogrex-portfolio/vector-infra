// VECTOR Infra · Server monitoring — zero dependencies.
// The markup in index.html is Hall B of fra-1 in Frankfurt, Tue, Dec 15, 14:20: three racks, 24 hosts, Sam Rivera on duty.
// Fleet: High CPU keeps the one host at or above 90% bright and dims the other 23 where they stand.
// CPU: the interval switch redraws the fleet average for the last hour or the last 24 hours; tiles and racks follow.
// Alerts: a row opens its detail panel with the timeline; Fleet in the sidebar starts over.
;(() => {
  'use strict';

  const mount = (root) => {
    const q = (s, el = root) => el.querySelector(s), qa = (s, el = root) => [...el.querySelectorAll(s)];
    const view = v => q(`.vi-view[data-v="${v}"]`);
    const st = { view: null, filter: 'all', iv: '1h', alert: null };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // restart a one-shot animation class
    const run = (el, cls = 'is-run') => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };

    const filter = (f, animate = true) => {
      st.filter = f;
      const v = view('fleet');
      v.classList.toggle('is-filtered', f === 'high');
      v.classList.remove('is-run');
      qa('[data-filter]', v).forEach(b => b.classList.toggle('is-on', b.dataset.filter === f));
      qa('.vi-mod', v).forEach(m => m.classList.toggle('is-dim', f === 'high' && !m.classList.contains('is-hot')));
      if (f === 'high' && animate) run(v);
    };

    const interval = (iv, animate = true) => {
      st.iv = iv;
      const v = view('cpu');
      // is-run goes on before is-24h: the style that switches the interval must already carry the delays
      v.classList.remove('is-run');
      void v.getBoundingClientRect();
      if (iv === '24h' && animate) v.classList.add('is-run');
      v.classList.toggle('is-24h', iv === '24h');
      qa('[data-iv-btn]', v).forEach(b => b.classList.toggle('is-on', b.dataset.ivBtn === iv));
      qa('[data-bar-1h]', v).forEach(i => { i.style.width = '100%'; i.style.transform = `scaleX(${i.getAttribute('data-bar-' + iv) / 100})`; });   // getAttribute: dataset has no camelCase key after a dash followed by a digit
    };

    const open = (key) => {
      st.alert = key;
      const v = view('alerts');
      v.classList.toggle('is-open', !!key);
      qa('[data-alert]', v).forEach(r => r.classList.toggle('is-sel', r.dataset.alert === key));
    };

    // a new section: the old one fades in 0.2 s, the new one's blocks rise with shrinking gaps
    const go = (v, enter = true) => {
      if (v === st.view && enter) return;
      const prev = st.view && view(st.view), next = view(v);
      st.view = v;
      qa('.vi-view').forEach(e => e.classList.toggle('is-on', e === next));
      qa('[data-nav]').forEach(b => b.setAttribute('aria-current', b.dataset.nav === v ? 'page' : 'false'));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out');
        later(() => prev.classList.remove('is-out'), 220);
        run(next, 'is-enter');
        later(() => next.classList.remove('is-enter'), 900);
      }
    };

    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      qa('.is-out, .is-enter, .is-run').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-run'));
      filter('all', false); interval('1h', false); open(null);
      st.view = null; go('fleet', false);
    };

    root.addEventListener('click', e => {
      const t = e.target;
      const nav = t.closest('[data-nav]');
      if (nav) {
        e.preventDefault();
        if (nav.dataset.nav === 'fleet') {   // Fleet starts over: no filter, last hour, no alert open
          const was = st.view;
          reset();
          if (was && was !== 'fleet') { const p = view(was); p.classList.add('is-on', 'is-out'); later(() => p.classList.remove('is-on', 'is-out'), 220); }
          const f = view('fleet'); run(f, 'is-enter'); later(() => f.classList.remove('is-enter'), 760);   // the rise ends by 0.55 s: drop its layer so the screen settles to the very first frame
          return;
        }
        return go(nav.dataset.nav);
      }
      const f = t.closest('[data-filter]'); if (f) { if (f.dataset.filter !== st.filter) filter(f.dataset.filter); return; }
      const b = t.closest('[data-iv-btn]'); if (b) { if (b.dataset.ivBtn !== st.iv) interval(b.dataset.ivBtn); return; }
      // only an alert that has a detail panel opens it; the panel in the markup belongs to Backup delayed
      const r = t.closest('[data-alert]'); if (r) { if (r.dataset.alert === 'backup') open(st.alert ? null : 'backup'); return; }
      if (t.closest('.vi-x')) open(null);
    });

    // section blocks rise with shrinking gaps (0, 45, 80, 105, 120… ms), not a metronome
    qa('.vi-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--rd', Math.round(120 * (1 - Math.pow(.62, k))) + 'ms')));
    qa('.vi-x').forEach(x => { x.setAttribute('role', 'button'); x.setAttribute('aria-label', 'Close'); x.tabIndex = 0; });
    root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute('role') === 'button') { e.preventDefault(); e.target.click(); } });
    reset();
    root.vi = { go, filter, interval, open, reset, state: st };
  };

  document.querySelectorAll('.vi[data-live]').forEach(mount);
})();
