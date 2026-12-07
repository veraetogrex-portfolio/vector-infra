// VECTOR Infra — zero dependencies.
// <section class="vi" data-assets="assets/"></section> becomes the infrastructure dashboard of the Production fleet on Mon, Dec 7, 14:20.
// Overview: the world map with three regions and their hosts, region cards, total traffic of the last 24 h and scheduled updates.
// Compute: CPU and memory of all 24 hosts — a load matrix by region, the average load and the hosts table; pointing at a host
// (mouse or keyboard focus) shows its CPU and memory and lights its row in the table, and the other way round.
// Network: inbound and outbound traffic of the last 24 h, traffic by region and the regions table; pointing at the chart
// (mouse, or focus and the arrow keys) reads both lines at one time.
// One data set: every count, average and sum on the screens is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    overview: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    compute: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".8"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    network: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    server: '<rect x="3.5" y="4" width="17" height="7" rx="1.5"/><rect x="3.5" y="13" width="17" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    disk: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    pulse: '<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  };
  const NAV = [['overview', 'Overview'], ['compute', 'Compute'], ['network', 'Network']];
  const PEOPLE = { sam: { name: 'Sam Rivera', pic: 'sam.jpg' }, maya: { name: 'Maya Chen', pic: 'maya.jpg' }, owen: { name: 'Owen Park', pic: 'owen.jpg' }, nia: { name: 'Nia Brooks', pic: 'nia.jpg' } };

  // regions: traffic now in Gbps (inbound, outbound), p95 latency in ms; hosts are counted from HOSTS
  const REGIONS = [
    { id: 'fra', city: 'Frankfurt', zone: 'eu-central', lon: 8.7, lat: 50.1, inb: .39, out: .23, p95: 18, err: .02 },
    { id: 'iad', city: 'Ashburn', zone: 'us-east', lon: -77.5, lat: 39.0, inb: .26, out: .15, p95: 24, err: .03 },
    { id: 'sin', city: 'Singapore', zone: 'ap-southeast', lon: 103.8, lat: 1.35, inb: .13, out: .08, p95: 31, err: .01 },
  ];
  // host, CPU %, memory %, uptime in days; the region is the prefix of the name
  const HOSTS = [
    ['fra-web-01', 58, 62, 41], ['fra-web-02', 61, 60, 41], ['fra-web-03', 72, 64, 41], ['fra-web-04', 55, 58, 12],
    ['fra-api-01', 47, 66, 27], ['fra-api-02', 44, 63, 27], ['fra-api-03', 41, 61, 9], ['fra-db-01', 52, 78, 63],
    ['fra-db-02', 38, 74, 63], ['fra-cache-01', 29, 82, 88], ['fra-queue-01', 33, 49, 88], ['fra-edge-01', 58, 41, 19],
    ['iad-web-01', 52, 59, 34], ['iad-web-02', 49, 57, 34], ['iad-web-03', 47, 55, 6], ['iad-api-01', 45, 62, 34],
    ['iad-api-02', 43, 60, 34], ['iad-db-01', 48, 76, 71], ['iad-cache-01', 26, 80, 71], ['iad-edge-01', 42, 39, 19],
    ['sin-web-01', 46, 56, 22], ['sin-web-02', 43, 54, 22], ['sin-api-01', 39, 58, 22], ['sin-edge-01', 36, 50, 19],
  ].map(([id, cpu, mem, up]) => ({ id, cpu, mem, up, region: id.slice(0, 3), role: id.split('-')[1] }));
  const HOT = 70;
  const LINKS = [['fra', 'iad', .12], ['fra', 'sin', .05]];   // database replication between regions, Gbps now; the map draws the same pairs   // CPU from this level is marked high
  const UPDATES = [
    { when: 'Tue, Dec 8 · 02:00', what: 'Kernel 6.8.12 patch', role: 'db', icon: 'disk', who: 'maya' },
    { when: 'Wed, Dec 9 · 03:30', what: 'TLS certificate rotation', role: 'edge', icon: 'lock', who: 'owen' },
    { when: 'Fri, Dec 11 · 01:00', what: 'Cache node resize', role: 'cache', icon: 'layers', who: 'sam' },
  ];

  const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const avg = (a, f) => Math.round(sum(a, f) / a.length);
  const hostsOf = (r) => HOSTS.filter(h => h.region === r);
  const gb = (v) => v.toFixed(2);
  const INB = sum(REGIONS, r => r.inb), OUT = sum(REGIONS, r => r.out);
  const CPU = avg(HOSTS, h => h.cpu), MEM = avg(HOSTS, h => h.mem);
  const name = (id) => REGIONS.find(r => r.id === id).city;

  // the last 24 h in 20 min steps, 14:20 yesterday → 14:20 now; daily rhythm with its low at 04:00, the last point is the value now
  const N = 73, STEP = 20, NOW = 14 * 60 + 20;
  const clock = (i) => { const m = (NOW + i * STEP) % 1440; return `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const series = (base, amp, seed, last) => {
    const raw = [...Array(N)].map((_, i) => {
      const h = ((NOW + i * STEP) % 1440) / 60;
      return base + amp * (1 - Math.cos(2 * Math.PI * (h - 4) / 24)) / 2 + amp * .07 * Math.sin(i * .45 + seed) + amp * .05 * Math.sin(i * .21 + seed * 2) + amp * .025 * Math.sin(i * 1.3 + seed * 3);
    });
    const d = last - raw[N - 1];
    return raw.map((v, i) => v + d * (i / (N - 1)) ** 2);
  };
  const IN_S = series(.34, .42, 1, INB), OUT_S = series(.2, .25, 4, OUT);
  const TOT_S = IN_S.map((v, i) => v + OUT_S[i]);
  const CPU_S = series(24, 22, 2, CPU), MEM_S = series(57, 4, 3, MEM);

  // a line through the values on a w × h plot; max is the top of the scale
  const pts = (vals, w, h, max) => vals.map((v, i) => [i * w / (vals.length - 1), h - v / max * h]);
  const line = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  const area = (p, h) => `${line(p)}L${p[p.length - 1][0].toFixed(1)} ${h}L0 ${h}Z`;

  // the world in dots: simplified coasts (lon, lat), 80°N…56°S
  const LAND = [
    [-167, 68, -156, 71, -140, 70, -128, 70, -115, 73, -95, 73, -85, 70, -80, 63, -90, 60, -94, 58, -85, 55, -79, 55, -77, 60, -70, 61, -64, 60, -56, 52, -60, 47, -66, 44, -70, 42, -74, 40, -76, 35, -81, 31, -80, 25, -82, 27, -84, 30, -90, 29, -97, 27, -97, 22, -95, 18, -90, 16, -87, 13, -83, 9, -78, 8, -80, 7, -85, 10, -92, 14, -105, 20, -110, 24, -112, 29, -115, 30, -117, 33, -121, 35, -124, 40, -124, 46, -127, 50, -133, 55, -140, 59, -150, 60, -155, 57, -162, 55, -165, 60],
    [-55, 60, -44, 60, -35, 66, -22, 70, -18, 77, -30, 80, -55, 80, -70, 78, -60, 75, -55, 70],
    [-24, 64, -14, 64, -14, 66, -22, 66.5],
    [-78, 8, -72, 12, -62, 11, -52, 5, -44, -2, -35, -6, -38, -13, -40, -22, -48, -26, -53, -34, -58, -38, -62, -41, -65, -46, -69, -52, -72, -53, -74, -47, -73, -38, -71, -30, -70, -18, -76, -14, -81, -6, -80, -1, -77, 4],
    [-10, 36, -9, 43, -2, 44, -4, 48, 2, 51, 5, 53, 8, 54, 8, 57, 5, 59, 5, 62, 10, 64, 14, 67, 18, 70, 25, 71, 30, 70, 40, 68, 44, 67, 55, 68, 60, 69, 60, 55, 50, 47, 40, 46, 36, 45, 30, 45, 28, 41, 26, 40, 23, 38, 20, 40, 19, 42, 16, 41, 18, 40, 15, 38, 12, 42, 10, 44, 6, 43, 3, 42, 0, 39, -2, 37, -6, 36],
    [-5, 50, 1, 51, 2, 53, -1, 55, -2, 57, -4, 58.6, -6, 57, -5, 55, -3, 54, -5, 52],
    [-10, 52, -6, 52, -6, 55, -8, 55, -10, 54],
    [-17, 21, -16, 15, -17, 13, -13, 8, -8, 4, -2, 5, 5, 4, 9, 4, 10, 0, 13, -6, 12, -12, 13, -17, 15, -27, 18, -34, 20, -35, 26, -34, 32, -29, 35, -24, 35, -19, 40, -15, 40, -10, 39, -5, 42, -1, 48, 5, 51, 11, 44, 11, 43, 12, 39, 16, 37, 20, 35, 24, 33, 28, 32, 31, 25, 32, 20, 31, 15, 33, 11, 33, 10, 37, 3, 37, -2, 35, -6, 36, -10, 30, -13, 27, -15, 24],
    [44, -25, 47, -25, 50, -16, 49, -12, 44, -17],
    [60, 69, 70, 73, 80, 73, 90, 76, 105, 78, 115, 74, 130, 72, 140, 72, 150, 71, 160, 70, 170, 70, 180, 68, 178, 64, 170, 60, 163, 59, 160, 54, 157, 51, 156, 57, 150, 59, 140, 58, 137, 54, 140, 48, 135, 43, 130, 42, 129, 37, 127, 35, 126, 37, 125, 40, 122, 40, 121, 37, 119, 35, 122, 31, 121, 28, 117, 24, 110, 21, 108, 21, 106, 17, 109, 12, 105, 9, 103, 10, 100, 13, 100, 8, 103, 1.5, 101, 2.5, 98, 8, 98, 16, 94, 17, 92, 22, 88, 22, 86, 20, 80, 15, 78, 8, 76, 10, 73, 17, 72, 21, 67, 24, 62, 25, 57, 26, 56, 24, 59, 22, 55, 17, 52, 16, 45, 13, 43, 13, 39, 20, 35, 28, 34, 31, 36, 36, 30, 36, 27, 37, 26, 40, 30, 41, 28, 41, 30, 45, 36, 45, 40, 46, 50, 47, 60, 55],
    [130, 31, 132, 34, 135, 34, 140, 35, 141, 38, 142, 41, 141, 45, 145, 44, 142, 40, 140, 36, 136, 36, 133, 35, 130, 33],
    [95, 5, 98, 4, 104, -2, 106, -6, 102, -4, 97, 1],
    [105, -6, 114, -7, 114, -8.5, 106, -7.5],
    [109, 1, 111, 2, 117, 7, 119, 5, 118, 1, 116, -4, 111, -3, 109, -1],
    [131, -1, 141, -2.5, 147, -6, 150, -10, 141, -9, 137, -5, 132, -4],
    [120, 18, 122, 18, 124, 13, 126, 7, 122, 7, 120, 14],
    [114, -22, 114, -26, 115, -34, 118, -35, 124, -34, 131, -31, 135, -35, 138, -35, 140, -38, 146, -39, 150, -37, 153, -31, 153, -25, 146, -19, 145, -15, 142, -11, 141, -17, 136, -12, 132, -11, 129, -15, 125, -14, 122, -18],
    [172, -35, 175, -37, 178, -38, 176, -40, 174, -41, 171, -44, 167, -46, 171, -41],
  ];
  const MW = 748, MH = 300, LAT0 = 80, LAT1 = -56;
  const proj = (lon, lat) => [(lon + 180) / 360 * MW, (LAT0 - lat) / (LAT0 - LAT1) * MH];
  const inside = (x, y, poly) => {
    let c = false;
    for (let i = 0, j = poly.length - 2; i < poly.length; j = i, i += 2) {
      const [xi, yi] = proj(poly[i], poly[i + 1]), [xj, yj] = proj(poly[j], poly[j + 1]);
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const DOTS = (() => {   // one path of round dots, 7 px apart
    let d = '';
    for (let y = 3.5; y < MH; y += 7) for (let x = 3.5; x < MW; x += 7) if (LAND.some(p => inside(x, y, p))) d += `M${x} ${y}h0`;
    return d;
  })();

  let A = 'assets/';
  const img = (cls, src) => `<img class="${cls}" src="${src}" alt="" draggable="false">`;
  const pic = (id) => `<img class="vi-av" src="${A + PEOPLE[id].pic}" alt="${PEOPLE[id].name}" draggable="false">`;
  const bar = (v, hot) => `<span class="vi-bar${hot ? ' is-hot' : ''}"><i style="width:${v}%"></i></span>`;
  const tile = (label, icon, value, sub) => `<div class="vi-card vi-tile"><p class="vi-tl">${svg(P[icon], { s: 15 })}${label}</p><p class="vi-tv">${value}</p><p class="vi-ts">${sub}</p></div>`;

  const side = () => `<aside class="vi-side">
    <div class="vi-brand"><span class="vi-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Infra</i></span></div>
    <nav class="vi-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vi-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span></button>`).join('')}</nav>
    <div class="vi-side-sec">
      <p class="vi-side-h">Environments</p>
      <button class="vi-env is-on"><i></i>Production<em>${HOSTS.length}</em></button>
      <button class="vi-env"><i></i>Staging<em>6</em></button>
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
    <span class="vi-status">${svg(P.shield, { s: 16 })}All systems normal</span>
    <label class="vi-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search hosts and regions" aria-label="Search hosts and regions"></label>
    <button class="vi-range">${svg(P.clock, { s: 15 })}Last 24 h${svg(P.chev, { s: 14 })}</button>
    <span class="vi-time">Mon, Dec 7 · 14:20</span>
    <button class="vi-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vi-me">${pic('sam')}<span><b>Sam Rivera</b><i>SRE lead</i></span></span>
  </header>`;

  const head = (h, p, extra = '') => `<div class="vi-ch"><div><h2>${h}</h2><p>${p}</p></div>${extra}</div>`;

  const overview = () => {
    const [w, h] = [728, 120], tp = pts(TOT_S, w, h, 1.6);
    const map = REGIONS.map(r => ({ ...r, xy: proj(r.lon, r.lat), n: hostsOf(r.id).length }));
    const arc = ([x1, y1], [x2, y2], lift) => `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - lift} ${x2} ${y2}`;
    return `<section class="vi-view" data-v="overview" aria-label="Overview">
    <div class="vi-tiles">
      ${tile('Hosts online', 'server', `<b>${HOSTS.length}</b> / ${HOSTS.length}`, '<span class="vi-ok">online</span> · 0 degraded')}
      ${tile('Regions', 'overview', `<b>${REGIONS.length}</b> regions`, REGIONS.map(r => r.city).join(' · '))}
      ${tile('Availability', 'shield', '<b>99.98</b>%', '30 d · SLO 99.95%')}
      ${tile('Traffic now', 'network', `<b>${gb(INB + OUT)}</b> Gbps`, `${svg(P.down, { s: 13 })}${gb(INB)} in · ${svg(P.up, { s: 13 })}${gb(OUT)} out`)}
    </div>
    <div class="vi-card vi-mapcard">
      ${head('Fleet map', `<span class="vi-ok">${HOSTS.length} / ${HOSTS.length} online</span> · ${REGIONS.length} regions`, '<span class="vi-legend"><i class="lg-host"></i>Region <i class="lg-link"></i>Replication link</span>')}
      <div class="vi-mapwrap"><svg class="vi-map" viewBox="0 0 ${MW} ${MH}" width="${MW}" height="${MH}" aria-label="Map of the regions">
        <path class="vi-dots" d="${DOTS}"/>
        ${LINKS.map(([a, b]) => { const xy = id => map.find(r => r.id === id).xy; return `<path class="vi-link" d="${arc(xy(b), xy(a), 50)}"/>`; }).join('')}
        ${map.map(r => `<g class="vi-pin" transform="translate(${r.xy[0].toFixed(1)} ${r.xy[1].toFixed(1)})"><circle r="15" class="vi-halo"/><circle r="5.5"/></g>`).join('')}
      </svg>
      ${map.map(r => `<span class="vi-tag vi-tag-${r.id}" style="left:${(r.xy[0] + 22).toFixed(0)}px;top:${(r.xy[1] - 15).toFixed(0)}px"><b>${r.city}</b><em>${r.n}</em></span>`).join('')}</div>
    </div>
    <div class="vi-col vi-regions">${REGIONS.map(r => {
      const hs = hostsOf(r.id), c = avg(hs, x => x.cpu);
      return `<div class="vi-card vi-region"><p class="vi-rh"><b>${r.city}</b><span>${r.zone}</span><em class="vi-ok">${hs.length} / ${hs.length}</em></p>
        <p class="vi-pips" aria-label="${hs.length} hosts">${hs.map(x => `<i class="${x.cpu >= HOT ? 'is-hot' : ''}" style="--l:${x.cpu / 100}" data-pip="${x.id}" tabindex="0" aria-label="${x.id} · CPU ${x.cpu}%"></i>`).join('')}</p>
        <dl><div><dt>CPU</dt><dd>${c}%${bar(c)}</dd></div><div><dt>Traffic</dt><dd>${gb(r.inb + r.out)} Gbps</dd></div><div><dt>p95</dt><dd>${r.p95} ms</dd></div></dl></div>`;
    }).join('')}<div class="vi-tip vi-ptip" data-ptip hidden><b data-ptip-host></b><span data-ptip-vals></span></div></div>
    <div class="vi-card vi-total">
      ${head('Total traffic', 'Inbound + outbound · last 24 h', `<span class="vi-big"><b>${gb(INB + OUT)}</b> Gbps now</span>`)}
      <svg class="vi-spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="vi-g-tot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC4FF" stop-opacity=".32"/><stop offset="1" stop-color="#6CC4FF" stop-opacity="0"/></linearGradient></defs>
        ${[.4, .8, 1.2].map(v => `<path class="vi-grid" d="M0 ${(h - v / 1.6 * h).toFixed(1)}H${w}"/>`).join('')}
        <path class="vi-fill" d="${area(tp, h)}" fill="url(#vi-g-tot)"/><path class="vi-line" pathLength="1" d="${line(tp)}"/>
        <circle class="vi-now" cx="${tp[N - 1][0]}" cy="${tp[N - 1][1].toFixed(1)}" r="4.5"/>
      </svg>
      <p class="vi-axis">${[0, 12, 24, 36, 48, 60, 72].map(i => `<span>${clock(i)}</span>`).join('')}</p>
    </div>
    <div class="vi-card vi-updates">
      ${head('Scheduled updates', 'Next 7 days · maintenance windows')}
      <ul>${UPDATES.map(u => { const n = HOSTS.filter(x => x.role === u.role).length; return `<li><span class="vi-ui">${svg(P[u.icon], { s: 16 })}</span><span class="vi-ut"><b>${u.what}</b><i>${u.when} · ${n} ${u.role} host${n > 1 ? 's' : ''}</i></span>${pic(u.who)}</li>`; }).join('')}</ul>
    </div>
  </section>`;
  };

  const compute = () => {
    const [w, h] = [300, 196], cp = pts(CPU_S, w, h, 80), mp = pts(MEM_S, w, h, 80);
    const rows = [...HOSTS].sort((a, b) => b.cpu - a.cpu).slice(0, 6);
    return `<section class="vi-view" data-v="compute" aria-label="Compute">
    <div class="vi-tiles">
      ${tile('Hosts', 'server', `<b>${HOSTS.length}</b> hosts`, `<span class="vi-ok">${HOSTS.length} online</span> · ${REGIONS.length} regions`)}
      ${tile('CPU', 'compute', `<b>${CPU}</b>%`, `Average · ${HOSTS.filter(x => x.cpu >= HOT).length} host above ${HOT}%`)}
      ${tile('Memory', 'layers', `<b>${MEM}</b>%`, `Average · ${HOSTS.filter(x => x.mem >= 80).length} hosts above 80%`)}
    </div>
    <div class="vi-card vi-matrix">
      <div class="vi-ch"><div><div class="vi-titlerow"><h2>Load matrix</h2><button class="vi-hotbtn" data-hot aria-pressed="false" aria-label="Show only hosts at ${HOT}% CPU or more"><i></i>${HOT}%+</button></div><p>CPU now · ${HOSTS.length} hosts by region</p></div><span class="vi-scale"><i></i>0%<b></b>${HOT}%+</span></div>
      <div class="vi-cells">${REGIONS.map(r => `<p class="vi-mrow"><span class="vi-mr"><b>${r.city}</b><i>${hostsOf(r.id).length} hosts</i></span>${hostsOf(r.id).map(x => `<button class="vi-cell${x.cpu >= HOT ? ' is-hot' : ''}" data-host="${x.id}" style="--l:${x.cpu / 100}" aria-label="${x.id} · CPU ${x.cpu}% · Memory ${x.mem}%"><b>${x.cpu}</b><i>${x.id.slice(4)}</i></button>`).join('')}</p>`).join('')}</div>
      <div class="vi-tip" data-tip hidden><b data-tip-host></b><span data-tip-vals></span></div>
    </div>
    <div class="vi-card vi-avg">
      ${head('Average load', 'Last 24 h · all hosts')}
      <p class="vi-key"><span><i class="k-cpu"></i>CPU <b>${CPU}%</b></span><span><i class="k-mem"></i>Memory <b>${MEM}%</b></span></p>
      <svg class="vi-avgsvg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="vi-g-cpu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC4FF" stop-opacity=".3"/><stop offset="1" stop-color="#6CC4FF" stop-opacity="0"/></linearGradient></defs>
        ${[20, 40, 60].map(v => `<path class="vi-grid" d="M0 ${(h - v / 80 * h).toFixed(1)}H${w}"/>`).join('')}
        <path class="vi-fill" d="${area(cp, h)}" fill="url(#vi-g-cpu)"/><path class="vi-line" pathLength="1" d="${line(cp)}"/><path class="vi-line vi-line-mem" pathLength="1" d="${line(mp)}"/>
      </svg>
      <p class="vi-axis">${[0, 24, 48, 72].map(i => `<span>${clock(i)}</span>`).join('')}</p>
      <ul class="vi-byreg">${REGIONS.map(r => { const c = avg(hostsOf(r.id), x => x.cpu); return `<li><span>${r.city}</span>${bar(c)}<b>${c}%</b></li>`; }).join('')}</ul>
    </div>
    <div class="vi-card vi-hosts">
      ${head('Hosts', `Top ${rows.length} of ${HOSTS.length} by CPU`, '<span class="vi-sort">Sort: CPU ↓</span>')}
      <table><thead><tr><th>Host</th><th>Region</th><th>Role</th><th>CPU</th><th>Memory</th><th>Uptime</th><th>Status</th></tr></thead>
      <tbody>${rows.map(x => `<tr data-row="${x.id}"><td><b>${x.id}</b></td><td>${name(x.region)}</td><td>${x.role}</td><td class="vi-num">${bar(x.cpu, x.cpu >= HOT)}<span>${x.cpu}%</span></td><td class="vi-num">${bar(x.mem)}<span>${x.mem}%</span></td><td>${x.up} d</td><td><span class="vi-st${x.cpu >= HOT ? ' is-hot' : ''}"><i></i>${x.cpu >= HOT ? 'High CPU' : 'Healthy'}</span></td></tr>`).join('')}</tbody></table>
    </div>
  </section>`;
  };

  const NW = 620, NH = 322, NMAX = 1, PAD = 40;
  const network = () => {
    const ip = pts(IN_S, NW, NH, NMAX), op = pts(OUT_S, NW, NH, NMAX), maxR = Math.max(...REGIONS.map(r => r.inb + r.out));   // one linear scale: the busiest region fills the track
    return `<section class="vi-view" data-v="network" aria-label="Network">
    <div class="vi-card vi-traffic">
      ${head('Traffic', 'Inbound and outbound · last 24 h', `<span class="vi-big"><b>${gb(INB + OUT)}</b> Gbps now</span><span class="vi-key"><span><i class="k-in"></i>Inbound</span><span><i class="k-out"></i>Outbound</span></span>`)}
      <div class="vi-plot" data-chart tabindex="0" role="img" aria-label="Traffic chart: point at it or use the arrow keys to read inbound and outbound at one time">
        <p class="vi-yax">${[1, .75, .5, .25, 0].map(v => `<span>${v ? v.toFixed(2) : '0'}</span>`).join('')}</p>
        <svg viewBox="0 0 ${NW} ${NH}" width="${NW}" height="${NH}" aria-hidden="true">
          <defs><linearGradient id="vi-g-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC4FF" stop-opacity=".34"/><stop offset="1" stop-color="#6CC4FF" stop-opacity="0"/></linearGradient>
          <linearGradient id="vi-g-out" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3A6FF" stop-opacity=".22"/><stop offset="1" stop-color="#B3A6FF" stop-opacity="0"/></linearGradient></defs>
          ${[.25, .5, .75, 1].map(v => `<path class="vi-grid" d="M0 ${(NH - v / NMAX * NH).toFixed(1)}H${NW}"/>`).join('')}
          <path class="vi-fill" d="${area(op, NH)}" fill="url(#vi-g-out)"/><path class="vi-fill" d="${area(ip, NH)}" fill="url(#vi-g-in)"/>
          <path class="vi-line vi-line-out" pathLength="1" d="${line(op)}"/><path class="vi-line" pathLength="1" d="${line(ip)}"/>
          <g class="vi-cross" data-cross><path class="vi-xline" d="M0 0V${NH}"/><circle class="vi-dot-in" r="5.5"/><circle class="vi-dot-out" r="5.5"/></g>
        </svg>
        <span class="vi-ltag vi-ltag-in" style="top:${(ip[N - 1][1] - 13).toFixed(0)}px">Inbound</span>
        <span class="vi-ltag vi-ltag-out" style="top:${(op[N - 1][1] - 13).toFixed(0)}px">Outbound</span>
        <div class="vi-tip vi-ctip" data-ctip hidden><b data-ctip-time></b><span><i class="k-in"></i>Inbound <em data-ctip-in></em></span><span><i class="k-out"></i>Outbound <em data-ctip-out></em></span></div>
        <p class="vi-axis">${[0, 12, 24, 36, 48, 60, 72].map(i => `<span>${i === 72 ? 'Now' : clock(i)}</span>`).join('')}</p>
      </div>
    </div>
    <div class="vi-card vi-byregion">
      ${head('Traffic by region', `${gb(INB + OUT)} Gbps now`)}
      <ul>${REGIONS.map(r => `<li><p><b>${r.city}</b><em>${gb(r.inb + r.out)} Gbps</em></p><span class="vi-stack"><i style="width:${(r.inb / maxR * 100).toFixed(2)}%"></i><i style="width:${(r.out / maxR * 100).toFixed(2)}%"></i></span><p class="vi-io"><span>${svg(P.down, { s: 12 })}${gb(r.inb)} in</span><span>${svg(P.up, { s: 12 })}${gb(r.out)} out</span><span>${Math.round((r.inb + r.out) / (INB + OUT) * 100)}%</span></p></li>`).join('')}</ul>
      <div class="vi-links"><p class="vi-side-h">Replication links</p>${LINKS.map(([a, b, v]) => `<p><span>${name(a)} <i>↔</i> ${name(b)}</span><b>${gb(v)} Gbps</b></p>`).join('')}</div>
    </div>
    <div class="vi-card vi-latency">
      ${head('Latency p95', 'Edge to origin · now')}
      <ul>${REGIONS.map(r => `<li><span>${r.city}</span><span class="vi-lat"><i style="width:${r.p95 / 40 * 100}%"></i></span><b>${r.p95} ms</b></li>`).join('')}</ul>
      <div class="vi-lstat"><p><i>DNS lookup</i><b>4 ms</b></p><p><i>TLS</i><b>11 ms</b></p><p><i>Target p95</i><b>50 ms</b></p></div>
      <p class="vi-note">${svg(P.pulse, { s: 15 })}Packet loss 0.00% · all links up</p>
    </div>
    <div class="vi-card vi-regtable">
      ${head('Regions', `${REGIONS.length} regions · ${HOSTS.length} hosts`)}
      <table><thead><tr><th>Region</th><th>Hosts</th><th>Inbound</th><th>Outbound</th><th>Total</th><th>p95</th><th>5xx</th><th>Status</th></tr></thead>
      <tbody>${REGIONS.map(r => `<tr><td><b>${r.city}</b><i>${r.zone}</i></td><td>${hostsOf(r.id).length}</td><td>${gb(r.inb)} Gbps</td><td>${gb(r.out)} Gbps</td><td><b>${gb(r.inb + r.out)} Gbps</b></td><td>${r.p95} ms</td><td>${r.err.toFixed(2)}%</td><td><span class="vi-st"><i></i>Healthy</span></td></tr>`).join('')}
      <tr class="vi-sum"><td><b>All regions</b></td><td>${HOSTS.length}</td><td>${gb(INB)} Gbps</td><td>${gb(OUT)} Gbps</td><td><b>${gb(INB + OUT)} Gbps</b></td><td></td><td></td><td></td></tr></tbody></table>
    </div>
  </section>`;
  };

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vi-bg', A + 'infra-bg.jpg')}<div class="vi-tint"></div><div class="vi-shell">${side()}<main class="vi-main">${top()}<div class="vi-views">${overview()}${compute()}${network()}</div></main></div>`;
    const st = { view: 'overview', host: null, point: null, hot: false, pip: null };
    const $ = (s) => root.querySelector(s);

    // a host: its cell, its row and the tooltip over the cell
    const tip = $('[data-tip]');
    const host = (id) => {
      if (id === st.host) return;
      st.host = id;
      root.querySelectorAll('.vi-cell.is-sel, tr.is-sel').forEach(e => e.classList.remove('is-sel'));
      if (!id) { tip.hidden = true; return; }
      const x = HOSTS.find(h => h.id === id), cell = root.querySelector(`[data-host="${id}"]`);
      cell.classList.add('is-sel');
      root.querySelector(`tr[data-row="${id}"]`)?.classList.add('is-sel');
      $('[data-tip-host]').textContent = id;
      $('[data-tip-vals]').textContent = `CPU ${x.cpu}% · Memory ${x.mem}%`;
      tip.style.left = `${cell.offsetLeft - 4}px`; tip.style.top = `${cell.offsetTop}px`;   // above the row from the cell's left edge: the number, both values and the pointer stay apart
      tip.hidden = false;
    };
    // a host pip on an Overview region card: its name and CPU over the pip
    const ptip = $('[data-ptip]');
    const pip = (id) => {
      if (id === st.pip) return;
      st.pip = id;
      root.querySelectorAll('[data-pip].is-sel').forEach(e => e.classList.remove('is-sel'));
      if (!id) { ptip.hidden = true; ptip.removeAttribute('style'); $('[data-ptip-host]').textContent = $('[data-ptip-vals]').textContent = ''; return; }   // hidden as on the first frame: Overview comes back byte for byte
      const x = HOSTS.find(h => h.id === id), el = root.querySelector(`[data-pip="${id}"]`), card = el.closest('.vi-region');
      el.classList.add('is-sel');
      $('[data-ptip-host]').textContent = id; $('[data-ptip-vals]').textContent = `CPU ${x.cpu}%`;
      ptip.style.left = `${card.offsetLeft + el.offsetLeft + el.offsetWidth / 2}px`; ptip.style.top = `${card.offsetTop + el.offsetTop}px`;
      ptip.hidden = false;
    };
    // a point of the traffic chart: crosshair, both dots and the tooltip read one index
    const ctip = $('[data-ctip]'), cross = $('[data-cross]'), plot = $('[data-chart]');
    const point = (i) => {
      if (i === st.point) return;
      st.point = i;
      plot.classList.toggle('is-reading', i !== null);
      if (i === null) { ctip.hidden = true; return; }
      const x = i * NW / (N - 1), yi = NH - IN_S[i] / NMAX * NH, yo = NH - OUT_S[i] / NMAX * NH;
      cross.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
      cross.querySelector('.vi-dot-in').setAttribute('cy', yi.toFixed(1)); cross.querySelector('.vi-dot-out').setAttribute('cy', yo.toFixed(1));
      $('[data-ctip-time]').textContent = i === N - 1 ? `${clock(i)} · now` : clock(i);
      $('[data-ctip-in]').textContent = `${gb(IN_S[i])} Gbps`; $('[data-ctip-out]').textContent = `${gb(OUT_S[i])} Gbps`;
      ctip.style.left = `${PAD + x}px`; ctip.style.top = `${yi}px`;   // the plot svg sits PAD px right of the y axis, at the top of the plot
      ctip.classList.toggle('is-left', x > NW * .6);
      ctip.hidden = false;
    };
    const pointAt = (clientX) => {
      const r = plot.querySelector('svg').getBoundingClientRect();
      return Math.max(0, Math.min(N - 1, Math.round((clientX - r.left) / r.width * (N - 1))));
    };

    // 70%+ on the matrix: every host under the threshold steps back, the hot ones keep their place and colour
    const hot = (on) => {
      st.hot = on;
      $('.vi-matrix').classList.toggle('is-hot-only', on);
      $('[data-hot]').setAttribute('aria-pressed', String(on));
    };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new section: the old one fades in 0.09 s, the new one's cards rise and its charts and matrix fill in
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vi-view.is-on'), next = root.querySelector(`.vi-view[data-v="${v}"]`);
      host(null); point(null); hot(false); pip(null);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vi-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 160);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1300);   // the view leaves its animation layer once it has settled
      }
      root.querySelectorAll('.vi-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      go('overview', false);
    };

    root.addEventListener('click', e => {
      if (e.target.closest('[data-hot]')) return hot(!st.hot);
      const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go);
    });
    // pointing: a host cell or its row picks the host; anything else drops it. The tooltip is a separate node: the cell under the pointer is never rebuilt
    root.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-host], tr[data-row]');
      host(t ? t.dataset.host || t.dataset.row : null);
      const pp = e.target.closest('[data-pip]'); pip(pp ? pp.dataset.pip : null);
      if (!e.target.closest('[data-chart]')) point(null);
    });
    root.addEventListener('pointerleave', () => { host(null); point(null); pip(null); });
    plot.addEventListener('pointermove', e => point(pointAt(e.clientX)));
    root.addEventListener('focusin', e => { const c = e.target.closest('[data-host]'); host(c ? c.dataset.host : null); const pp = e.target.closest('[data-pip]'); pip(pp ? pp.dataset.pip : null); if (e.target === plot) point(st.point ?? N - 1); });
    root.addEventListener('focusout', e => { if (e.target.closest('[data-host]')) host(null); if (e.target.closest('[data-pip]')) pip(null); if (e.target === plot) point(null); });
    plot.addEventListener('keydown', e => {
      const d = { ArrowLeft: -1, ArrowRight: 1, Home: -N, End: N }[e.key];
      if (d) { e.preventDefault(); point(Math.max(0, Math.min(N - 1, (st.point ?? N - 1) + d))); }
    });

    root.querySelectorAll('.vi-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    root.querySelectorAll('.vi-cell').forEach((c, k) => c.style.setProperty('--c', k));
    reset();
    root.vi = { go, host, point, hot, pip, reset, state: st, last: N - 1, find: (t) => [...Array(N).keys()].find(i => clock(i) === t) };
  };

  document.querySelectorAll('.vi').forEach(mount);
})();
