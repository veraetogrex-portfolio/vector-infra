// VECTOR Infra Storage — zero dependencies.
// <section class="vi" data-assets="assets/"></section> becomes the storage section of the Production fleet on Tue, Dec 8, 10:20.
// Storage: capacity of the four pools, a capacity map that switches between used and free space (the tiles keep their pool
// and colour, their areas and order follow the chosen measure), the pools list, used space of the last 7 days and capacity alerts.
// Volumes: every volume with its pool, host and used / allocated space; a pool filter keeps that pool's volumes and its total.
// Snapshots: the nightly snapshot of each pool for Dec 2–8; picking one shows its time, status, size and volumes.
// One data set: every count, sum and share on the screens is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    overview: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    compute: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".8"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    network: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    storage: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
    volumes: '<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01"/>',
    snapshots: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    server: '<rect x="3.5" y="4" width="17" height="7" rx="1.5"/><rect x="3.5" y="13" width="17" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    pie: '<path d="M12 3v9h9a9 9 0 1 1-9-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    free: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 12h6M12 9v6"/>',
    alert: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    io: '<path d="M7 4v16M7 4 3.5 7.5M7 4l3.5 3.5M17 20V4M17 20l-3.5-3.5M17 20l3.5-3.5"/>',
  };
  // the sidebar: the fleet sections of VECTOR Infra; Storage is open with its two pages under it
  const NAV = [['overview', 'Overview'], ['compute', 'Compute'], ['network', 'Network']];
  const SUB = [['volumes', 'Volumes'], ['snapshots', 'Snapshots']];
  const PEOPLE = { sam: { name: 'Sam Rivera', pic: 'sam.jpg' }, maya: { name: 'Maya Chen', pic: 'maya.jpg' }, owen: { name: 'Owen Park', pic: 'owen.jpg' }, nia: { name: 'Nia Brooks', pic: 'nia.jpg' } };

  // pools: the colour is the pool's own in every view; snapshot time is its nightly run
  const POOLS = [
    { id: 'app', name: 'App data', rgb: '108, 196, 255', at: '01:00', who: 'owen' },
    { id: 'db', name: 'Database', rgb: '179, 166, 255', at: '01:30', who: 'maya' },
    { id: 'logs', name: 'Logs', rgb: '94, 214, 201', at: '01:45', who: 'nia' },
    { id: 'arc', name: 'Archive', rgb: '242, 195, 122', at: '02:00', who: 'maya' },
  ];
  // volume, pool, host it is attached to, used and allocated TiB, IOPS now; a pool's capacity is the space allocated to its volumes
  const VOLUMES = [
    ['app-uploads-01', 'app', 'fra-api-01', 9.5, 10, 4200], ['app-media-01', 'app', 'fra-web-01', 8, 9, 3100], ['app-cache-01', 'app', 'fra-cache-01', 4.5, 5, 6800],
    ['db-prod-01', 'db', 'fra-db-01', 10, 12, 9400], ['db-prod-02', 'db', 'iad-db-01', 6.5, 8, 7100], ['db-replica-01', 'db', 'fra-db-02', 3.5, 4, 2600],
    ['logs-prod-01', 'logs', 'fra-queue-01', 10, 14, 1900], ['logs-audit-01', 'logs', 'iad-api-01', 8, 10, 800],
    ['archive-01', 'arc', 'fra-edge-01', 7, 12, 300], ['archive-cold-01', 'arc', 'sin-edge-01', 5, 12, 120],
  ].map(([id, pool, host, used, alloc, iops]) => ({ id, pool, host, used, alloc, iops }));
  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  POOLS.forEach(p => { const v = VOLUMES.filter(x => x.pool === p.id); p.vols = v; p.used = sum(v, x => x.used); p.cap = sum(v, x => x.alloc); p.free = p.cap - p.used; });
  const CAP = sum(POOLS, p => p.cap), USED = sum(POOLS, p => p.used), FREE = CAP - USED;
  const pct = (a, b) => Math.round(a / b * 100);
  const tib = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
  const pool = (id) => POOLS.find(p => p.id === id);

  // the week Dec 2–8: GiB written by each pool's nightly snapshot, all completed
  const DAYS = [['Wed', 2], ['Thu', 3], ['Fri', 4], ['Sat', 5], ['Sun', 6], ['Mon', 7], ['Tue', 8]];
  const WRITTEN = { app: [21, 24, 19, 23, 26, 22, 25], db: [34, 31, 36, 33, 35, 38, 36], logs: [17, 19, 18, 16, 20, 18, 19], arc: [11, 13, 12, 15, 12, 13, 14] };
  const SNAPS = POOLS.flatMap(p => DAYS.map(([wd, d], i) => ({ id: `${p.id}-${d}`, pool: p.id, wd, d, gib: WRITTEN[p.id][i] })));
  const GIB = sum(SNAPS, s => s.gib), MAXG = Math.max(...SNAPS.map(s => s.gib));
  const mins = (g) => Math.max(2, Math.round(g * .42));   // a run writes about 2.4 GiB a minute
  const after = (hm, m) => { const t = +hm.slice(0, 2) * 60 + +hm.slice(3) + m; return `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
  // used space at 10:20 each day, the last day is now: each pool grew by its own amount this week along one shape, the total is their sum
  const SHAPE = [0, .19, .35, .54, .69, .81, 1], GROW = { app: 1, db: .8, logs: .6, arc: .2 };
  POOLS.forEach(p => { p.grow = GROW[p.id]; p.trend = SHAPE.map(f => p.used - p.grow * (1 - f)); });
  const TREND = SHAPE.map((_, i) => sum(POOLS, p => p.trend[i]));
  const spark = (vals, w, h, lo, hi) => vals.map((v, i) => `${i ? 'L' : 'M'}${(i * w / (vals.length - 1)).toFixed(1)} ${(h - (v - lo) / (hi - lo) * h).toFixed(1)}`).join('');

  let A = 'assets/';
  const img = (cls, src) => `<img class="${cls}" src="${src}" alt="" draggable="false">`;
  const pic = (id) => `<img class="vi-av" src="${A + PEOPLE[id].pic}" alt="${PEOPLE[id].name}" draggable="false">`;
  const dot = (p) => `<i class="vi-pd" style="--c:${p.rgb}"></i>`;
  const tile = (label, icon, value, sub) => `<div class="vi-card vi-tile"><p class="vi-tl">${svg(P[icon], { s: 15 })}${label}</p><p class="vi-tv">${value}</p><p class="vi-ts">${sub}</p></div>`;
  const head = (h, p, extra = '') => `<div class="vi-ch"><div><h2>${h}</h2><p>${p}</p></div>${extra}</div>`;
  const ubar = (used, alloc, rgb, w = 100) => `<span class="vi-ua" style="--c:${rgb};width:${w}%"><i style="width:${(used / alloc * 100).toFixed(1)}%"></i></span>`;

  const side = () => `<aside class="vi-side">
    <div class="vi-brand"><span class="vi-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Infra</i></span></div>
    <nav class="vi-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vi-nav-b">${svg(P[id], { s: 19 })}<span>${l}</span></button>`).join('')}
      <button class="vi-nav-b" data-go="storage">${svg(P.storage, { s: 19 })}<span>Storage</span></button>
      <div class="vi-sub">${SUB.map(([id, l]) => `<button class="vi-nav-b vi-sub-b" data-go="${id}">${svg(P[id], { s: 16 })}<span>${l}</span></button>`).join('')}</div>
    </nav>
    <div class="vi-side-sec">
      <p class="vi-side-h">Environments</p>
      <button class="vi-env is-on"><i></i>Production<em>${POOLS.length} pools</em></button>
      <button class="vi-env"><i></i>Staging<em>2 pools</em></button>
    </div>
    <div class="vi-side-sec">
      <p class="vi-side-h">Shortcuts</p>
      <button class="vi-quick">${svg(P.book, { s: 16 })}<span>Runbooks</span></button>
      <button class="vi-quick">${svg(P.bell, { s: 16 })}<span>Alert rules</span></button>
    </div>
    <div class="vi-side-foot">
      <div class="vi-oncall">${pic('sam')}<span><i>On call until 18:00</i><b>Sam Rivera</b></span></div>
      <button class="vi-quick">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="vi-top">
    <button class="vi-envsw"><i></i><b>Production</b>${svg(P.chev, { s: 15 })}</button>
    <span class="vi-status">${svg(P.shield, { s: 16 })}All pools healthy</span>
    <label class="vi-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search volumes and pools" aria-label="Search volumes and pools"></label>
    <button class="vi-range">${svg(P.clock, { s: 15 })}Last 7 days${svg(P.chev, { s: 14 })}</button>
    <span class="vi-time">Tue, Dec 8 · 10:20</span>
    <button class="vi-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vi-me">${pic('sam')}<span><b>Sam Rivera</b><i>SRE lead</i></span></span>
  </header>`;

  // ——— Storage ———
  const storage = () => {
    const [w, h] = [700, 112], lo = 68, hi = 73;
    const tp = TREND.map((v, i) => [i * w / (TREND.length - 1), h - (v - lo) / (hi - lo) * h]);
    const line = tp.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
    return `<section class="vi-view" data-v="storage" aria-label="Storage">
    <div class="vi-tiles">
      ${tile('Capacity', 'storage', `<b>${CAP}</b> TiB`, `${POOLS.length} pools · ${tib(CAP / POOLS.length)} TiB each`)}
      ${tile('Used', 'pie', `<b>${USED}</b> TiB`, `${pct(USED, CAP)}% of capacity`)}
      ${tile('Free', 'free', `<b>${FREE}</b> TiB`, `Archive holds ${tib(pool('arc').free)} TiB of it`)}
      ${tile('Volumes', 'volumes', `<b>${VOLUMES.length}</b> volumes`, `<span class="vi-ok">${VOLUMES.length} attached</span> · 0 degraded`)}
    </div>
    <div class="vi-card vi-mapcard">
      <div class="vi-ch"><div><div class="vi-titlerow"><h2>Capacity map</h2>
        <div class="vi-seg" role="group" aria-label="Measure the map by"><button data-mode="used" aria-pressed="true">Used space</button><button data-mode="free" aria-pressed="false">Free space</button></div></div>
        <p>${USED} of ${CAP} TiB used · ${pct(USED, CAP)}%</p></div>
        <span class="vi-big"><b>${FREE} TiB</b> free</span></div>
      <div class="vi-tree" data-tree>${POOLS.map((p, i) => `<div class="vi-tt" data-tt="${p.id}" style="--c:${p.rgb};--t:${i}"><b>${p.name}</b><span class="vi-ttv"></span><i class="vi-tts"></i><em class="vi-ttn">${p.vols.length} volumes</em></div>`).join('')}</div>
    </div>
    <div class="vi-card vi-pools">
      ${head('Pools', `${POOLS.length} pools · ${CAP} TiB`)}
      <ul>${POOLS.map(p => `<li><p>${dot(p)}<b>${p.name}</b><em>${tib(p.used)} / ${tib(p.cap)} TiB</em></p>${ubar(p.used, p.cap, p.rgb)}<p class="vi-pl"><span>${pct(p.used, p.cap)}% used</span><span>${tib(p.free)} TiB free</span></p></li>`).join('')}</ul>
    </div>
    <div class="vi-card vi-trend">
      ${head('Used space', 'All pools · last 7 days', `<span class="vi-big"><b>${USED}</b> TiB now<i class="vi-delta">+${(USED - TREND[0]).toFixed(1)} TiB this week</i></span>`)}
      <div class="vi-yplot"><p class="vi-yax">${[73, 72, 71, 70, 69, 68].map(v => `<span>${v}</span>`).join('')}</p>
      <svg class="vi-spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="vi-g-used" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC4FF" stop-opacity=".3"/><stop offset="1" stop-color="#6CC4FF" stop-opacity="0"/></linearGradient></defs>
        ${[69, 70, 71, 72].map(v => `<path class="vi-grid" d="M0 ${(h - (v - lo) / (hi - lo) * h).toFixed(1)}H${w}"/>`).join('')}
        <path class="vi-fill" d="${line}L${w} ${h}L0 ${h}Z" fill="url(#vi-g-used)"/><path class="vi-line" pathLength="1" d="${line}"/>
        <circle class="vi-now" cx="${w}" cy="${tp[tp.length - 1][1].toFixed(1)}" r="4.5"/>
      </svg></div>
      <p class="vi-axis">${DAYS.map(([wd, d]) => `<span>${wd} ${d}</span>`).join('')}</p>
    </div>
    <div class="vi-card vi-alerts">
      ${head('Capacity alerts', 'Pools above 80% · this week')}
      <ul>${POOLS.filter(p => p.used / p.cap >= .8).map(p => `<li><span class="vi-ui is-warn">${svg(P.alert, { s: 16 })}</span><span class="vi-ut"><b>${p.name} at ${pct(p.used, p.cap)}%</b><i>${tib(p.free)} TiB left · ${p.id === 'app' ? 'expand by Dec 14' : 'review retention'}</i></span>${pic(p.who)}</li>`).join('')}
        <li><span class="vi-ui">${svg(P.check, { s: 16 })}</span><span class="vi-ut"><b>Nightly snapshots</b><i>${SNAPS.length} of ${SNAPS.length} completed · Dec 2–8</i></span>${pic('nia')}</li></ul>
    </div>
  </section>`;
  };

  // ——— Volumes ———
  const MAXA = Math.max(...VOLUMES.map(v => v.alloc));
  const CHANGES = [['db-prod-01', 'resized 10 → 12 TiB', 'Dec 5', 'maya'], ['archive-cold-01', 'moved to Archive', 'Dec 3', 'owen'], ['logs-prod-01', 'retention 30 → 21 days', 'Dec 1', 'nia']];
  const volumes = () => `<section class="vi-view" data-v="volumes" aria-label="Volumes">
    <div class="vi-tiles">
      ${tile('Volumes', 'volumes', `<b>${VOLUMES.length}</b> volumes`, `<span class="vi-ok">${VOLUMES.length} attached</span> · ${POOLS.length} pools`)}
      ${tile('Allocated', 'storage', `<b>${CAP}</b> TiB`, `${pct(USED, CAP)}% of it used`)}
      ${tile('IOPS now', 'io', `<b>${(sum(VOLUMES, v => v.iops) / 1000).toFixed(1)}</b>k`, 'Read and write · all volumes')}
    </div>
    <div class="vi-card vi-vols">
      <div class="vi-ch"><div><h2>Volumes</h2><p data-vsub>All pools · ${VOLUMES.length} volumes</p></div><span class="vi-big" data-vtot><b>${USED} / ${CAP}</b> TiB</span></div>
      <div class="vi-chips" role="group" aria-label="Filter by pool">
        <button data-pool="all" aria-pressed="true">All pools<em>${VOLUMES.length}</em></button>
        ${POOLS.map(p => `<button data-pool="${p.id}" aria-pressed="false">${dot(p)}${p.name}<em>${p.vols.length}</em></button>`).join('')}
      </div>
      <table><thead><tr><th>Volume</th><th>Pool</th><th>Attached to</th><th>Used / Allocated</th><th>Free</th><th>IOPS</th><th>Status</th></tr></thead>
      <tbody data-vrows>${[...VOLUMES].sort((a, b) => b.used - a.used).map(v => { const p = pool(v.pool); return `<tr data-vol="${v.id}" data-pool="${v.pool}"><td><b>${v.id}</b></td><td><span class="vi-pn">${dot(p)}${p.name}</span></td><td>${v.host}</td><td class="vi-uac">${ubar(v.used, v.alloc, p.rgb, v.alloc / MAXA * 100)}<span><b>${tib(v.used)}</b> / ${tib(v.alloc)} TiB</span></td><td>${tib(v.alloc - v.used)} TiB</td><td>${v.iops.toLocaleString('en-US')}</td><td><span class="vi-st"><i></i>Attached</span></td></tr>`; }).join('')}</tbody></table>
      <div class="vi-pdet" data-pdet hidden></div>
    </div>
    <div class="vi-card vi-vpools">
      ${head('By pool', 'Used / allocated')}
      <ul>${POOLS.map(p => `<li data-vp="${p.id}"><p>${dot(p)}<b>${p.name}</b><em>${tib(p.used)} / ${tib(p.cap)} TiB</em></p>${ubar(p.used, p.cap, p.rgb)}<p class="vi-pl"><span>${p.vols.length} volumes</span><span>${(sum(p.vols, v => v.iops) / 1000).toFixed(1)}k IOPS</span></p></li>`).join('')}</ul>
      <div class="vi-changes"><p class="vi-side-h">Recent changes</p><ul>${CHANGES.map(([v, what, when, who]) => `<li>${pic(who)}<span class="vi-ut"><b>${v}</b><i>${what} · ${when}</i></span></li>`).join('')}</ul></div>
      <div class="vi-lstat"><p><i>Read</i><b>1.8 GB/s</b></p><p><i>Write</i><b>0.9 GB/s</b></p><p><i>Latency</i><b>0.8 ms</b></p></div>
    </div>
  </section>`;

  // the chosen pool under its rows: how its volumes fill it, its week and who owns it
  const pdet = (p) => {
    const [w, h] = [300, 64], lo = Math.floor(p.trend[0] - .3), hi = Math.ceil(p.used + .3);
    return `<p class="vi-pdh"><b>${p.name} pool</b><span>${tib(p.used)} / ${tib(p.cap)} TiB · ${pct(p.used, p.cap)}% used</span></p>
      <p class="vi-stk" style="--c:${p.rgb}">${p.vols.map((v, i) => `<i style="width:${(v.used / p.cap * 100).toFixed(2)}%;--o:${1 - i * .22}"></i>`).join('')}<span style="width:${(p.free / p.cap * 100).toFixed(2)}%">${tib(p.free)} TiB free</span></p>
      <div class="vi-pdg"><ul>${p.vols.map((v, i) => `<li><i class="vi-pd" style="--c:${p.rgb};opacity:${1 - i * .22}"></i><b>${v.id}</b><em>${tib(v.used)} / ${tib(v.alloc)} TiB</em></li>`).join('')}</ul>
        <div class="vi-pgr"><p><i>Used · last 7 days</i><b>+${tib(p.grow)} TiB</b></p><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" aria-hidden="true"><path class="vi-grid" d="M0 ${h / 2}H${w}"/><path class="vi-line" style="stroke:rgb(${p.rgb})" d="${spark(p.trend, w, h, lo, hi)}"/></svg><p class="vi-axis">${DAYS.map(([wd, d]) => `<span>${wd} ${d}</span>`).join('')}</p></div>
        <div class="vi-pown"><p><i>Nightly snapshot</i><b>${p.at}</b></p><p class="vi-owner">${pic(p.who)}<span><i>Pool owner</i><b>${PEOPLE[p.who].name}</b></span></p></div></div>`;
  };

  // ——— Snapshots ———
  const snapshots = () => `<section class="vi-view" data-v="snapshots" aria-label="Snapshots">
    <div class="vi-tiles">
      ${tile('Completed', 'check', `<b>${SNAPS.length}</b> snapshots`, `<span class="vi-ok">${SNAPS.length} of ${SNAPS.length}</span> · 0 failed`)}
      ${tile('Written', 'storage', `<b>${GIB}</b> GiB`, `Dec 2–8 · ${POOLS.length} pools`)}
      ${tile('Retention', 'shield', '<b>14</b> days', 'Nightly policy · all pools')}
    </div>
    <div class="vi-card vi-cal">
      ${head('Snapshot calendar', `Dec 2–8 · ${SNAPS.length} snapshots completed`, '<span class="vi-legend"><i></i>Completed<b></b>Failed</span>')}
      <div class="vi-grid7">
        <span></span>${DAYS.map(([wd, d]) => `<span class="vi-dayh${d === 8 ? ' is-today' : ''}"><i>${wd}</i>Dec ${d}</span>`).join('')}
        ${POOLS.map(p => `<span class="vi-calr">${dot(p)}<b>${p.name}</b><i>Daily · ${p.at}</i></span>${SNAPS.filter(s => s.pool === p.id).map(s => `<button class="vi-snap" data-snap="${s.id}" style="--c:${p.rgb};--g:${(s.gib / MAXG).toFixed(2)}" aria-label="${p.name} · Dec ${s.d} · ${p.at} · Completed · ${s.gib} GiB"><i></i><b>${p.at}</b><span>${s.gib} GiB</span></button>`).join('')}`).join('')}
        <span class="vi-calr vi-calsum"><b>Written</b><i>All pools</i></span>${DAYS.map(([, d]) => `<span class="vi-daysum">${sum(SNAPS.filter(s => s.d === d), s => s.gib)} GiB</span>`).join('')}
      </div>
    </div>
    <div class="vi-card vi-detail" data-detail></div>
  </section>`;

  // the right panel of Snapshots: the latest run, or the picked snapshot
  const latest = () => {
    const d = DAYS[DAYS.length - 1][1], run = SNAPS.filter(s => s.d === d);
    return `<p class="vi-dh">Latest run</p><h3>Tue, Dec ${d}</h3><span class="vi-pill">${svg(P.check, { s: 14 })}${run.length} of ${run.length} completed</span>
      <ul class="vi-runs">${run.map(s => { const p = pool(s.pool); return `<li>${dot(p)}<b>${p.name}</b><span>${p.at}</span><em>${s.gib} GiB</em></li>`; }).join('')}</ul>
      ${week(DAYS.map(([, dd]) => sum(SNAPS.filter(s => s.d === dd), s => s.gib)), '108, 196, 255', 'Written per night · all pools')}
      <p class="vi-next">${svg(P.clock, { s: 15 })}Next run Wed, Dec 9 · ${POOLS[0].at}</p>`;
  };
  // a week of nightly runs as bars; the picked night is the bright one
  const week = (vals, rgb, label, on = vals.length - 1) => { const mx = Math.max(...vals); return `<div class="vi-week" style="--c:${rgb}"><p><i>${label}</i></p><p class="vi-bars">${vals.map((v, i) => `<span class="${i === on ? 'is-on' : ''}"><em>${v}</em><i style="height:${(v / mx * 100).toFixed(1)}%"></i><b>${DAYS[i][1]}</b></span>`).join('')}</p></div>`; };
  const detail = (s) => {
    const p = pool(s.pool), m = mins(s.gib);
    let left = s.gib;
    const per = p.vols.map((v, i) => { const g = i === p.vols.length - 1 ? left : Math.round(s.gib * v.used / p.used); left -= g; return [v.id, g]; });
    return `<p class="vi-dh">Snapshot</p><h3>${p.name} · Dec ${s.d}</h3><span class="vi-pill">${svg(P.check, { s: 14 })}Completed</span>
      <p class="vi-dbig"><b>${s.gib} GiB</b> written</p>
      <dl class="vi-dl"><div><dt>Started</dt><dd>${p.at}</dd></div><div><dt>Finished</dt><dd>${after(p.at, m)}</dd></div><div><dt>Duration</dt><dd>${m} min</dd></div><div><dt>Expires</dt><dd>Dec ${s.d + 14}</dd></div></dl>
      <ul class="vi-runs">${per.map(([id, g]) => `<li>${dot(p)}<b>${id}</b><em>${g} GiB</em></li>`).join('')}</ul>
      ${week(WRITTEN[p.id], p.rgb, `${p.name} · written per night`, DAYS.findIndex(([, dd]) => dd === s.d))}
      <p class="vi-owner">${pic(p.who)}<span><i>Nightly policy · owner</i><b>${PEOPLE[p.who].name}</b></span></p>`;
  };

  // a treemap of the pools by one measure: the list is split in two parts of near equal sum along the longer side, then each part again
  const layout = (items, x, y, w, h, ar, out = []) => {
    if (items.length === 1) { out.push({ id: items[0].id, x, y, w, h }); return out; }
    const tot = sum(items, i => i.v);
    let k = 1, best = Infinity, acc = 0;
    for (let i = 1; i < items.length; i++) { acc += items[i - 1].v; const d = Math.abs(tot - 2 * acc); if (d < best) { best = d; k = i; } }
    const f = sum(items.slice(0, k), i => i.v) / tot;
    if (w * ar >= h) { layout(items.slice(0, k), x, y, w * f, h, ar, out); layout(items.slice(k), x + w * f, y, w * (1 - f), h, ar, out); }
    else { layout(items.slice(0, k), x, y, w, h * f, ar, out); layout(items.slice(k), x, y + h * f, w, h * (1 - f), ar, out); }
    return out;
  };

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vi-bg', A + 'infra-bg.jpg')}<div class="vi-tint"></div><div class="vi-shell">${side()}<main class="vi-main">${top()}<div class="vi-views">${storage()}${volumes()}${snapshots()}</div></main></div>`;
    const st = { view: 'storage', mode: 'used', pool: 'all', snap: null };
    const $ = (s) => root.querySelector(s);

    // Used space / Free space: each tile keeps its pool and colour, its area, place and numbers follow the measure
    const tree = $('[data-tree]');
    const mode = (m) => {
      st.mode = m;
      root.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
      $('.vi-seg').dataset.on = m;
      const ar = (tree.offsetWidth || 752) / (tree.offsetHeight || 330);   // percent units are not square: split by the real aspect
      const items = POOLS.map(p => ({ id: p.id, v: m === 'used' ? p.used : p.free })).sort((a, b) => b.v - a.v);
      layout(items, 0, 0, 100, 100, ar).forEach(r => {
        const p = pool(r.id), t = tree.querySelector(`[data-tt="${r.id}"]`), v = m === 'used' ? p.used : p.free;
        Object.assign(t.style, { left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` });
        t.classList.toggle('is-small', r.h * (tree.offsetHeight || 330) / 100 < 120 || r.w * (tree.offsetWidth || 752) / 100 < 150);
        t.querySelector('.vi-ttv').innerHTML = `<b>${tib(v)}</b> TiB ${m}`;
        t.querySelector('.vi-tts').textContent = m === 'used' ? `${pct(p.used, p.cap)}% of ${tib(p.cap)} TiB` : `${pct(p.free, FREE)}% of free space`;
      });
    };

    // a pool filter on Volumes: the other pools' rows leave, the kept rows slide up to their new places
    const rows = [...root.querySelectorAll('[data-vol]')];
    const filter = (id) => {
      if (id === st.pool) return;
      st.pool = id;
      const was = new Map(rows.map(r => [r, r.hidden ? null : r.offsetTop]));
      rows.forEach(r => { r.hidden = id !== 'all' && r.dataset.pool !== id; });
      rows.forEach(r => {
        if (r.hidden) return;
        const y0 = was.get(r);
        if (y0 === null) r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
        else if (y0 !== r.offsetTop) r.animate([{ transform: `translateY(${y0 - r.offsetTop}px)` }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2, .8, .2, 1)' });
      });
      root.querySelectorAll('[data-pool]').forEach(b => b.matches('button') && b.setAttribute('aria-pressed', String(b.dataset.pool === id)));
      root.querySelectorAll('[data-vp]').forEach(li => li.classList.toggle('is-dim', id !== 'all' && li.dataset.vp !== id));
      const p = id === 'all' ? null : pool(id), vs = p ? p.vols : VOLUMES;
      $('[data-vsub]').textContent = `${p ? p.name : 'All pools'} · ${vs.length} volumes`;
      $('[data-vtot]').innerHTML = `<b>${tib(p ? p.used : USED)} / ${tib(p ? p.cap : CAP)}</b> TiB`;
      const det = $('[data-pdet]');
      det.hidden = !p;
      if (p) { det.innerHTML = pdet(p); det.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 120, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'backwards' }); }
    };

    // a snapshot: its cell is ringed and the right panel tells its run
    const panel = $('[data-detail]');
    panel.innerHTML = latest();
    const snap = (id) => {
      if (id === st.snap) return;
      st.snap = id;
      root.querySelectorAll('.vi-snap.is-sel').forEach(e => e.classList.remove('is-sel'));
      if (id) root.querySelector(`[data-snap="${id}"]`).classList.add('is-sel');
      panel.innerHTML = id ? detail(SNAPS.find(s => s.id === id)) : latest();
      if (id) { panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap'); }
    };

    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new page: the old one fades in 0.09 s, the new one's cards rise and its data fills in
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vi-view.is-on'), next = root.querySelector(`.vi-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vi-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 160);   // the fading page takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1300);   // the page leaves its animation layer once it has settled
      }
      if (v === 'storage') mode('used');   // Storage opens on its first view: used space, the filters as they were at the start
      filter('all'); snap(null);
      root.querySelectorAll('.vi-nav-b[data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter, .is-swap').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-swap'));
      [...rows, $('[data-pdet]')].forEach(r => r.getAnimations().forEach(a => a.cancel()));
      go('storage', false);
    };

    root.addEventListener('click', e => {
      const m = e.target.closest('[data-mode]'); if (m) return mode(m.dataset.mode);
      const f = e.target.closest('button[data-pool]'); if (f) return filter(f.dataset.pool);
      const s = e.target.closest('[data-snap]'); if (s) return snap(s.dataset.snap);
      const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go);
    });

    root.querySelectorAll('.vi-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    rows.forEach((r, k) => r.style.setProperty('--r', k));
    root.querySelectorAll('.vi-snap').forEach((c, k) => c.style.setProperty('--c2', k % 7 + (k / 7 | 0)));   // the calendar fills in by diagonals
    reset();
    root.vi = { go, mode, filter, snap, reset, state: st };
  };

  document.querySelectorAll('.vi').forEach(mount);
})();
