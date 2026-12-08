// VECTOR Infra — zero dependencies.
// <section class="vi" data-assets="assets/"></section> becomes six linked dashboards of the Production fleet on Tue, Dec 8, 14:20.
// One filter for every section, pinned in the header: a region picked on the Overview map, then a service picked on Services.
// Overview: the world map with three regions; picking a region lights it, dims the others and its hosts and traffic take the tiles.
// Services: the services of the scope as cards and how their hosts add up; picking one narrows the filter to it.
// Compute: the hosts of the scope with CPU, memory and the volume attached to each.
// Network: inbound and outbound traffic of the scope for the last 24 h and its share of the wider scope; pointing reads the chart.
// Storage: a capacity map of every volume grouped by pool; the volumes of the scope stay bright with the host they serve.
// Snapshots: the nightly snapshots of each pool for Dec 2–8; the pool of the scope is in front, its latest run is picked.
// All infrastructure drops both filters and returns to the whole fleet.
// One data set: every count, sum and share on the screens is taken from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    overview: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    services: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
    compute: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx=".8"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    network: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    storage: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
    snapshots: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    server: '<rect x="3.5" y="4" width="17" height="7" rx="1.5"/><rect x="3.5" y="13" width="17" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    disk: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    pulse: '<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    deploy: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  };
  const NAV = [['overview', 'Overview'], ['services', 'Services'], ['compute', 'Compute'], ['network', 'Network'], ['storage', 'Storage'], ['snapshots', 'Snapshots']];
  const PEOPLE = { sam: { name: 'Sam Rivera', pic: 'sam.jpg' }, maya: { name: 'Maya Chen', pic: 'maya.jpg' }, owen: { name: 'Owen Park', pic: 'owen.jpg' }, nia: { name: 'Nia Brooks', pic: 'nia.jpg' } };

  // regions: traffic now in Gbps (inbound, outbound), p95 latency in ms; hosts are counted from HOSTS
  const REGIONS = [
    { id: 'fra', city: 'Frankfurt', zone: 'eu-central', lon: 8.7, lat: 50.1, inb: .39, out: .23, p95: 18 },
    { id: 'iad', city: 'Ashburn', zone: 'us-east', lon: -77.5, lat: 39.0, inb: .26, out: .15, p95: 24 },
    { id: 'sin', city: 'Singapore', zone: 'ap-southeast', lon: 103.8, lat: 1.35, inb: .13, out: .08, p95: 31 },
  ];
  // host, CPU %, memory %, uptime in days; the region is the prefix of the name, the service its second part
  const HOSTS = [
    ['fra-web-01', 58, 62, 42], ['fra-web-02', 61, 60, 42], ['fra-web-03', 72, 64, 42], ['fra-web-04', 55, 58, 13],
    ['fra-api-01', 47, 66, 28], ['fra-api-02', 44, 63, 28], ['fra-api-03', 41, 61, 10], ['fra-db-01', 52, 78, 64],
    ['fra-db-02', 38, 74, 64], ['fra-cache-01', 29, 82, 89], ['fra-queue-01', 33, 49, 89], ['fra-edge-01', 58, 41, 20],
    ['iad-web-01', 52, 59, 35], ['iad-web-02', 49, 57, 35], ['iad-web-03', 47, 55, 7], ['iad-api-01', 45, 62, 35],
    ['iad-api-02', 43, 60, 35], ['iad-db-01', 48, 76, 72], ['iad-cache-01', 26, 80, 72], ['iad-edge-01', 42, 39, 20],
    ['sin-web-01', 46, 56, 23], ['sin-web-02', 43, 54, 23], ['sin-api-01', 39, 58, 23], ['sin-edge-01', 36, 50, 20],
  ].map(([id, cpu, mem, up]) => ({ id, cpu, mem, up, region: id.slice(0, 3), svc: id.split('-')[1] }));
  const HOT = 70;   // CPU from this level is marked high
  // services: traffic now in Frankfurt in Gbps (inbound, outbound), requests a second there, version, owner; other regions share their traffic the same way
  const SERVICES = [
    { id: 'web', name: 'Web', what: 'Storefront and media', icon: 'overview', inb: .21, out: .10, rps: 2840, ver: 'v4.18.2', who: 'owen', rgb: '108, 196, 255' },
    { id: 'api', name: 'API', what: 'Public and partner API', icon: 'link', inb: .09, out: .05, rps: 1910, ver: 'v2.31.0', who: 'maya', rgb: '179, 166, 255' },
    { id: 'db', name: 'Database', what: 'Postgres primary and replica', icon: 'disk', inb: .03, out: .02, rps: 0, ver: 'pg 16.4', who: 'maya', rgb: '94, 214, 201' },
    { id: 'cache', name: 'Cache', what: 'Session and page cache', icon: 'layers', inb: .02, out: .02, rps: 0, ver: 'redis 7.2', who: 'sam', rgb: '242, 195, 122' },
    { id: 'queue', name: 'Queue', what: 'Jobs and webhooks', icon: 'clock', inb: .01, out: .01, rps: 0, ver: 'nats 2.10', who: 'nia', rgb: '255, 138, 160' },
    { id: 'edge', name: 'Edge', what: 'TLS and rate limits', icon: 'shield', inb: .03, out: .03, rps: 0, ver: 'v1.9.4', who: 'owen', rgb: '150, 226, 120' },
  ];
  const DEPLOYS = [['web', 'v4.18.2', '13:52', 'owen'], ['api', 'v2.31.0', '11:05', 'maya'], ['edge', 'v1.9.4', '09:40', 'owen']];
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
  const avg = (a, f) => Math.round(sum(a, f) / a.length);
  const pct = (a, b) => Math.round(a / b * 100);
  const gb = (v) => v.toFixed(2);
  const tib = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
  const region = (id) => REGIONS.find(r => r.id === id);
  const service = (id) => SERVICES.find(s => s.id === id);
  const pool = (id) => POOLS.find(p => p.id === id);
  POOLS.forEach(p => { const v = VOLUMES.filter(x => x.pool === p.id); p.vols = v; p.used = sum(v, x => x.used); p.cap = sum(v, x => x.alloc); p.free = p.cap - p.used; });
  const CAP = sum(POOLS, p => p.cap), USED = sum(POOLS, p => p.used);
  // a total in hundredths split by weights, the largest remainders take the leftover: the parts always add up to the total
  const split = (total, ws) => {
    const n = Math.round(total * 100), W = sum(ws, w => w), raw = ws.map(w => n * w / W), out = raw.map(Math.floor);
    let left = n - sum(out, x => x);
    raw.map((v, i) => [v - out[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { out[i]++; left--; } });
    return out.map(x => x / 100);
  };
  // a service's traffic in a set of regions: Frankfurt's split of inbound and outbound applied to each region
  const FRA = region('fra');
  const svcTraffic = (s, regs) => ({ inb: +sum(regs, r => r.inb * s.inb / FRA.inb).toFixed(2), out: +sum(regs, r => r.out * s.out / FRA.out).toFixed(2) });

  // ——— the filter: a region, then a service; every section reads the same scope ———
  const scopeOf = (f) => {
    const regs = f.region ? [region(f.region)] : REGIONS;
    const all = HOSTS.filter(h => regs.some(r => r.id === h.region));
    const hosts = f.service ? all.filter(h => h.svc === f.service) : all;
    const s = f.service && service(f.service);
    const t = s ? svcTraffic(s, regs) : { inb: +sum(regs, r => r.inb).toFixed(2), out: +sum(regs, r => r.out).toFixed(2) };
    const vols = VOLUMES.filter(v => hosts.some(h => h.id === v.host));
    const label = `${f.region ? region(f.region).city : 'All regions'}${s ? ` / ${s.name}` : ''}`;
    return { f, regs, all, hosts, s, inb: t.inb, out: t.out, tot: +(t.inb + t.out).toFixed(2), vols, label };
  };
  const svcHosts = (hosts) => SERVICES.map(s => ({ s, hs: hosts.filter(h => h.svc === s.id) })).filter(x => x.hs.length);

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
  const INB = sum(REGIONS, r => r.inb), OUT = sum(REGIONS, r => r.out);
  const IN_S = series(.34, .42, 1, INB), OUT_S = series(.2, .25, 4, OUT);
  // a scope's lines keep the fleet's shape, scaled to end on the scope's value now
  const scaled = (s, last) => s.map(v => v * last / s[N - 1]);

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

  // the week Dec 2–8: GiB written by each pool's nightly snapshot, all completed
  const DAYS = [['Wed', 2], ['Thu', 3], ['Fri', 4], ['Sat', 5], ['Sun', 6], ['Mon', 7], ['Tue', 8]];
  const WRITTEN = { app: [21, 24, 19, 23, 26, 22, 25], db: [34, 31, 36, 33, 35, 38, 36], logs: [17, 19, 18, 16, 20, 18, 19], arc: [11, 13, 12, 15, 12, 13, 14] };
  const SNAPS = POOLS.flatMap(p => DAYS.map(([wd, d], i) => ({ id: `${p.id}-${d}`, pool: p.id, wd, d, gib: WRITTEN[p.id][i] })));
  const MAXG = Math.max(...SNAPS.map(s => s.gib));
  const mins = (g) => Math.max(2, Math.round(g * .42));   // a run writes about 2.4 GiB a minute
  const after = (hm, m) => { const t = +hm.slice(0, 2) * 60 + +hm.slice(3) + m; return `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };

  let A = 'assets/';
  const img = (cls, src) => `<img class="${cls}" src="${src}" alt="" draggable="false">`;
  const pic = (id) => `<img class="vi-av" src="${A + PEOPLE[id].pic}" alt="${PEOPLE[id].name}" draggable="false">`;
  const bar = (v, hot) => `<span class="vi-bar${hot ? ' is-hot' : ''}"><i style="width:${v}%"></i></span>`;
  const dot = (rgb) => `<i class="vi-pd" style="--c:${rgb}"></i>`;
  const ubar = (used, alloc, rgb) => `<span class="vi-ua" style="--c:${rgb}"><i style="width:${(used / alloc * 100).toFixed(1)}%"></i></span>`;
  const tile = (label, icon, value, sub, key = '') => `<div class="vi-card vi-tile"${key ? ` data-tile="${key}"` : ''}><p class="vi-tl">${svg(P[icon], { s: 15 })}${label}</p><p class="vi-tv">${value}</p><p class="vi-ts">${sub}</p></div>`;
  const head = (h, p, extra = '') => `<div class="vi-ch"><div><h2>${h}</h2><p>${p}</p></div>${extra}</div>`;
  const tag = (sc) => `<span class="vi-scope-tag">${svg(P.globe, { s: 13 })}${sc.label}</span>`;
  const status = (sc) => sc.s ? `${sc.hosts.length} / ${sc.hosts.length} healthy` : `${sc.hosts.length} / ${sc.hosts.length} online`;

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

  // the header holds the filter: the scope chip and, while a filter is on, All infrastructure
  const top = () => `<header class="vi-top">
    <button class="vi-envsw"><i></i><b>Production</b>${svg(P.chev, { s: 15 })}</button>
    <span class="vi-scope" data-scope>${svg(P.globe, { s: 16 })}<b data-scope-label>All regions</b><em data-scope-status>${HOSTS.length} / ${HOSTS.length} online</em></span>
    <button class="vi-reset" data-reset hidden>${svg(P.close, { s: 14, w: 2 })}All infrastructure</button>
    <label class="vi-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search hosts, volumes" aria-label="Search hosts and volumes"></label>
    <span class="vi-time">${svg(P.clock, { s: 15 })}Tue, Dec 8 · 14:20</span>
    <button class="vi-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vi-me">${pic('sam')}<span><b>Sam Rivera</b><i>SRE lead</i></span></span>
  </header>`;

  // ——— Overview: built once, a picked region only changes its classes and numbers ———
  const OW = 728, OH = 120, OMAX = 1.6;
  const overview = () => {
    const tp = pts(scaled(IN_S.map((v, i) => v + OUT_S[i]), INB + OUT), OW, OH, OMAX);
    const map = REGIONS.map(r => ({ ...r, xy: proj(r.lon, r.lat), n: HOSTS.filter(h => h.region === r.id).length }));
    const arc = ([x1, y1], [x2, y2], lift) => `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - lift} ${x2} ${y2}`;
    const xy = id => map.find(r => r.id === id).xy;
    return `<section class="vi-view" data-v="overview" aria-label="Overview">
    <div class="vi-tiles">
      ${tile('Hosts online', 'server', `<b data-o="hosts">${HOSTS.length}</b> / <span data-o="hosts2">${HOSTS.length}</span>`, `<span class="vi-ok">online</span> · <span data-o="hsub">3 regions</span>`)}
      ${tile('Services', 'services', `<b data-o="svcs">${SERVICES.length}</b> services`, `<span data-o="ssub">across ${REGIONS.length} regions</span>`)}
      ${tile('Availability', 'shield', '<b>99.98</b>%', '30 d · SLO 99.95%')}
      ${tile('Traffic now', 'network', `<b data-o="tot">${gb(INB + OUT)}</b> Gbps`, `${svg(P.down, { s: 13 })}<span data-o="in">${gb(INB)}</span> in · ${svg(P.up, { s: 13 })}<span data-o="out">${gb(OUT)}</span> out`)}
    </div>
    <div class="vi-card vi-mapcard">
      ${head('Fleet map', `<span class="vi-ok" data-o="mapsub">${HOSTS.length} / ${HOSTS.length} online</span> · ${REGIONS.length} regions · pick a region to filter`, '<span class="vi-legend"><i class="lg-host"></i>Region <i class="lg-link"></i>Replication link</span>')}
      <div class="vi-mapwrap" data-map><svg class="vi-map" viewBox="0 0 ${MW} ${MH}" width="${MW}" height="${MH}" aria-label="Map of the regions">
        <defs><radialGradient id="vi-g-area"><stop offset="0" stop-color="#6CC4FF" stop-opacity=".34"/><stop offset=".55" stop-color="#6CC4FF" stop-opacity=".12"/><stop offset="1" stop-color="#6CC4FF" stop-opacity="0"/></radialGradient></defs>
        ${map.map(r => `<circle class="vi-area" data-area="${r.id}" cx="${r.xy[0].toFixed(1)}" cy="${r.xy[1].toFixed(1)}" r="78" fill="url(#vi-g-area)"/>`).join('')}
        <path class="vi-dots" d="${DOTS}"/>
        <path class="vi-link" d="${arc(xy('iad'), xy('fra'), 50)}"/><path class="vi-link" d="${arc(xy('sin'), xy('fra'), 50)}"/>
        ${map.map(r => `<g class="vi-pin" data-pin="${r.id}" transform="translate(${r.xy[0].toFixed(1)} ${r.xy[1].toFixed(1)})"><circle r="15" class="vi-halo"/><circle r="5.5"/></g>`).join('')}
      </svg>
      ${map.map(r => `<button class="vi-tag" data-region="${r.id}" style="left:${(r.xy[0] + 22).toFixed(0)}px;top:${(r.xy[1] - 15).toFixed(0)}px" aria-label="Filter by ${r.city}"><b>${r.city}</b><em>${r.n}</em></button>`).join('')}
      <div class="vi-rpop" data-rpop hidden></div></div>
    </div>
    <div class="vi-col vi-regions">${REGIONS.map(r => {
      const hs = HOSTS.filter(h => h.region === r.id), c = avg(hs, x => x.cpu);
      return `<button class="vi-card vi-region" data-region="${r.id}"><p class="vi-rh"><b>${r.city}</b><span>${r.zone}</span><em class="vi-ok">${hs.length} / ${hs.length}</em></p>
        <p class="vi-pips" aria-label="${hs.length} hosts">${hs.map(x => `<i class="${x.cpu >= HOT ? 'is-hot' : ''}" style="--l:${x.cpu / 100}"></i>`).join('')}</p>
        <dl><div><dt>CPU</dt><dd>${c}%${bar(c)}</dd></div><div><dt>Traffic</dt><dd>${gb(r.inb + r.out)} Gbps</dd></div><div><dt>p95</dt><dd>${r.p95} ms</dd></div></dl></button>`;
    }).join('')}</div>
    <div class="vi-card vi-total">
      ${head(`<span data-o="tname">Total traffic</span>`, 'Inbound + outbound · last 24 h', `<span class="vi-big"><b data-o="tbig">${gb(INB + OUT)}</b> Gbps now</span>`)}
      <svg class="vi-spark" viewBox="0 0 ${OW} ${OH}" width="${OW}" height="${OH}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="vi-g-tot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC4FF" stop-opacity=".32"/><stop offset="1" stop-color="#6CC4FF" stop-opacity="0"/></linearGradient></defs>
        ${[.4, .8, 1.2].map(v => `<path class="vi-grid" d="M0 ${(OH - v / OMAX * OH).toFixed(1)}H${OW}"/>`).join('')}
        <path class="vi-fill" data-o="tfill" d="${area(tp, OH)}" fill="url(#vi-g-tot)"/><path class="vi-line vi-morph" data-o="tline" pathLength="1" d="${line(tp)}"/>
        <circle class="vi-now vi-morph" data-o="tnow" cx="${tp[N - 1][0]}" cy="${tp[N - 1][1].toFixed(1)}" r="4.5"/>
      </svg>
      <p class="vi-axis">${[0, 12, 24, 36, 48, 60, 72].map(i => `<span>${clock(i)}</span>`).join('')}</p>
    </div>
    <div class="vi-card vi-updates">
      ${head('Scheduled updates', 'Next 7 days · maintenance windows')}
      <ul>${[['Wed, Dec 9 · 02:00', 'Kernel 6.8.12 patch', 'db', 'disk', 'maya'], ['Thu, Dec 10 · 03:30', 'TLS certificate rotation', 'edge', 'lock', 'owen'], ['Fri, Dec 11 · 01:00', 'Cache node resize', 'cache', 'layers', 'sam']].map(([when, what, svc, icon, who]) => { const n = HOSTS.filter(x => x.svc === svc).length; return `<li><span class="vi-ui">${svg(P[icon], { s: 16 })}</span><span class="vi-ut"><b>${what}</b><i>${when} · ${n} ${svc} host${n > 1 ? 's' : ''}</i></span>${pic(who)}</li>`; }).join('')}</ul>
    </div>
  </section>`;
  };

  // ——— Services: the cards are built for the region scope, a picked service only changes classes ———
  const services = (sc) => {
    const groups = svcHosts(sc.all), tot = sc.all.length;
    return `<section class="vi-view" data-v="services" aria-label="Services">
    <div class="vi-tiles">
      ${tile('Services', 'services', `<b>${groups.length}</b> services`, `${sc.f.region ? region(sc.f.region).city : 'All regions'} · ${sc.f.region ? region(sc.f.region).zone : `${REGIONS.length} regions`}`)}
      ${tile('Hosts', 'server', `<b>${tot}</b> / ${tot}`, '<span class="vi-ok">healthy</span> · 0 degraded')}
      ${tile('Traffic now', 'network', `<b>${gb(sum(sc.regs, r => r.inb + r.out))}</b> Gbps`, `${svg(P.down, { s: 13 })}${gb(sum(sc.regs, r => r.inb))} in · ${svg(P.up, { s: 13 })}${gb(sum(sc.regs, r => r.out))} out`)}
    </div>
    <div class="vi-svcs">${groups.map(({ s, hs }) => {
      const t = svcTraffic(s, sc.regs), c = avg(hs, h => h.cpu);
      return `<div class="vi-card vi-svc" data-svc="${s.id}" style="--c:${s.rgb}">
        <p class="vi-svh"><span class="vi-svi">${svg(P[s.icon], { s: 17 })}</span><span><b>${s.name}</b><i>${s.what}</i></span><em>${s.ver}</em></p>
        <p class="vi-svn"><b>${hs.length}</b> host${hs.length > 1 ? 's' : ''}<span class="vi-ok">${hs.length} / ${hs.length} healthy</span></p>
        <p class="vi-svp">${hs.map(h => `<span class="${h.cpu >= HOT ? 'is-hot' : ''}" style="--l:${h.cpu / 100}" title="${h.id} · CPU ${h.cpu}%"><b>${h.cpu}</b><i>${h.id.split('-').slice(2).join('-')}</i></span>`).join('')}</p>
        <dl><div><dt>CPU</dt><dd>${c}%</dd></div><div><dt>Traffic</dt><dd>${gb(t.inb + t.out)} Gbps</dd></div><div><dt>Owner</dt><dd>${pic(s.who)}</dd></div></dl>
        <button class="vi-go" data-hosts="${s.id}" tabindex="-1">View ${hs.length} host${hs.length > 1 ? 's' : ''}${svg(P.arrow, { s: 15, w: 2 })}</button>
      </div>`;
    }).join('')}</div>
    <div class="vi-card vi-comp">
      ${head(`Where the ${tot} hosts are`, `${sc.f.region ? region(sc.f.region).city : 'All regions'} · hosts by service`)}
      <p class="vi-stk">${groups.map(({ s, hs }) => `<i data-seg="${s.id}" style="--c:${s.rgb};flex:${hs.length}"><b>${hs.length}</b></i>`).join('')}</p>
      <ul class="vi-compl">${groups.map(({ s, hs }) => `<li data-li="${s.id}">${dot(s.rgb)}<b>${s.name}</b><span>${hs.map(h => h.id.split('-').slice(2).join('-')).join(' · ')}</span><em>${hs.length}</em></li>`).join('')}
        <li class="vi-sum"><b>Total</b><span>${groups.map(({ hs }) => hs.length).join(' + ')}</span><em>${tot}</em></li></ul>
      <div class="vi-svtr"><p class="vi-side-h">Traffic now · Gbps</p><ul>${groups.map(({ s }) => { const t = svcTraffic(s, sc.regs), v = t.inb + t.out; return `<li data-li="${s.id}"><span>${s.name}</span><i style="--w:${(v / sum(sc.regs, r => r.inb + r.out) * 100).toFixed(1)}%;--c:${s.rgb}"></i><b>${gb(v)}</b></li>`; }).join('')}</ul></div>
      <div class="vi-deploys"><p class="vi-side-h">Deploys today</p><ul>${DEPLOYS.map(([id, v, at, who]) => `<li>${pic(who)}<span class="vi-ut"><b>${service(id).name} ${v}</b><i>${at} · ${PEOPLE[who].name}</i></span>${svg(P.check, { s: 16 })}</li>`).join('')}</ul></div>
    </div>
  </section>`;
  };

  // ——— Compute ———
  const compute = (sc) => {
    const top4 = [...sc.hosts].sort((a, b) => b.cpu - a.cpu).slice(0, 4).sort((a, b) => a.id.localeCompare(b.id));
    const rows = [...sc.hosts].sort((a, b) => a.id.localeCompare(b.id)).slice(0, 6);
    const [w, h] = [196, 44];
    const vol = (hid) => VOLUMES.find(v => v.host === hid);
    const s = sc.s, lb = s ? `${sc.regs[0].id}-lb-${s.id}` : null;
    const reqs = s ? Math.round(s.rps * sum(sc.regs, r => r.inb) / FRA.inb) : 0;
    const rps = s ? split(reqs / 100, rows.map(x => x.cpu)).map(v => Math.round(v * 100)) : [];   // the service's requests split by host load
    const rq = s ? pts(series(reqs * .45, reqs * .55, 5, reqs), 300, 64, reqs * 1.15) : null;
    return `<section class="vi-view" data-v="compute" aria-label="Compute">
    <div class="vi-tiles">
      ${tile('Hosts', 'server', `<b>${sc.hosts.length}</b> / ${sc.hosts.length}`, `<span class="vi-ok">${status(sc)}</span>`)}
      ${tile('CPU', 'compute', `<b>${avg(sc.hosts, x => x.cpu)}</b>%`, `Average · ${sc.hosts.filter(x => x.cpu >= HOT).length} host above ${HOT}%`)}
      ${tile('Memory', 'layers', `<b>${avg(sc.hosts, x => x.mem)}</b>%`, `Average · ${sc.hosts.filter(x => x.mem >= 80).length} hosts above 80%`)}
    </div>
    <div class="vi-hcards">${top4.map((x, k) => {
      const cp = pts(series(x.cpu * .5, x.cpu * .5, k + 2, x.cpu), w, h, 100);
      return `<div class="vi-card vi-hcard${x.cpu >= HOT ? ' is-hot' : ''}" data-hcard="${x.id}">
        <p class="vi-hh"><span class="vi-st${x.cpu >= HOT ? ' is-hot' : ''}"><i></i></span><b>${x.id}</b></p>
        <p class="vi-hv"><span><i>CPU</i><b>${x.cpu}%</b></span><span><i>Memory</i><b>${x.mem}%</b></span></p>
        <svg class="vi-hspark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none" aria-hidden="true"><path class="vi-grid" d="M0 ${h - HOT / 100 * h}H${w}"/><path class="vi-line${x.cpu >= HOT ? ' vi-line-hot' : ''}" pathLength="1" d="${line(cp)}"/></svg>
        <p class="vi-axis"><span>${clock(0)}</span><span>CPU · 24 h</span><span>Now</span></p>
      </div>`;
    }).join('')}</div>
    <div class="vi-card vi-hosts">
      ${head('Hosts', `${sc.label} · ${sc.hosts.length} hosts${rows.length < sc.hosts.length ? ` · first ${rows.length}` : ''}`, '<span class="vi-sort">Sort: name</span>')}
      <table><thead><tr><th>Host</th><th>CPU</th><th>Memory</th><th>Requests</th><th>Attached volume</th><th>Status</th></tr></thead>
      <tbody>${rows.map((x, i) => { const v = vol(x.id), p = v && pool(v.pool); return `<tr data-row="${x.id}"${v ? ' class="has-vol"' : ''}><td><b>${x.id}</b></td><td class="vi-num">${bar(x.cpu, x.cpu >= HOT)}<span>${x.cpu}%</span></td><td class="vi-num">${bar(x.mem)}<span>${x.mem}%</span></td><td>${rps[i] ? `${rps[i].toLocaleString('en-US')}/s` : '—'}</td><td>${v ? `<span class="vi-volchip" data-volchip="${v.id}" style="--c:${p.rgb}">${svg(P.disk, { s: 14 })}<b>${v.id}</b></span>` : '<span class="vi-dim">Local NVMe</span>'}</td><td><span class="vi-st${x.cpu >= HOT ? ' is-hot' : ''}"><i></i>${x.cpu >= HOT ? 'High CPU' : 'Healthy'}</span></td></tr>`; }).join('')}
      ${s ? `<tr class="vi-sum"><td><b>${rows.length} hosts</b></td><td>${avg(rows, x => x.cpu)}%</td><td>${avg(rows, x => x.mem)}%</td><td>${sum(rps, x => x).toLocaleString('en-US')}/s</td><td>${sc.vols.length} volume${sc.vols.length === 1 ? '' : 's'}</td><td></td></tr>` : ''}</tbody></table>
    </div>
    <div class="vi-card vi-svcpanel">
      ${s ? `<p class="vi-dh">Service</p><h3>${s.name} <span>${sc.f.region ? region(sc.f.region).city : 'All regions'}</span></h3>
      <span class="vi-pill">${svg(P.check, { s: 14 })}${sc.hosts.length} / ${sc.hosts.length} healthy</span>
      <dl class="vi-dl"><div><dt>Requests</dt><dd>${reqs.toLocaleString('en-US')}/s</dd></div><div><dt>p95</dt><dd>${sc.regs[0].p95} ms</dd></div><div><dt>Version</dt><dd>${s.ver}</dd></div><div><dt>Load balancer</dt><dd>${lb}</dd></div></dl>
      <div class="vi-rq"><p><i>Requests · last 24 h</i><b>${reqs.toLocaleString('en-US')}/s now</b></p><svg viewBox="0 0 300 64" width="300" height="64" preserveAspectRatio="none" aria-hidden="true"><path class="vi-grid" d="M0 32H300"/><path class="vi-line" pathLength="1" d="${line(rq)}"/></svg><p class="vi-axis"><span>${clock(0)}</span><span>${clock(36)}</span><span>Now</span></p></div>
      <div class="vi-attach"><p class="vi-side-h">Attached storage</p>${sc.vols.map(v => `<p class="vi-att" style="--c:${pool(v.pool).rgb}">${svg(P.disk, { s: 16 })}<span><b>${v.id}</b><i>${pool(v.pool).name} · on ${v.host}</i></span><em>${tib(v.used)} / ${tib(v.alloc)} TiB</em></p>`).join('') || '<p class="vi-dim">No volumes</p>'}</div>
      <p class="vi-owner">${pic(s.who)}<span><i>Service owner</i><b>${PEOPLE[s.who].name}</b></span></p>`
      : `<p class="vi-dh">Fleet</p><h3>${sc.label}</h3><span class="vi-pill">${svg(P.check, { s: 14 })}${status(sc)}</span>
      <ul class="vi-runs">${svcHosts(sc.hosts).map(({ s: x, hs }) => `<li>${dot(x.rgb)}<b>${x.name}</b><em>${hs.length}</em></li>`).join('')}</ul>
      <p class="vi-owner">${pic('sam')}<span><i>On call until 18:00</i><b>Sam Rivera</b></span></p>`}
    </div>
  </section>`;
  };

  // ——— Network: the scope's two lines, a point read at 14:20, the scope's share of the wider scope ———
  const NW = 620, NH = 300, PAD = 40;
  const network = (sc) => {
    const ins = scaled(IN_S, sc.inb), outs = scaled(OUT_S, sc.out);
    const nmax = [.4, .8, 1.2, 1.6].find(m => Math.max(...ins, ...outs) * 1.1 <= m) || 1.6;   // quarters of the scale land on round values
    const ip = pts(ins, NW, NH, nmax), op = pts(outs, NW, NH, nmax);
    const wider = sc.s ? scopeOf({ region: sc.f.region }) : sc.f.region ? scopeOf({}) : null;
    const parts = sc.s ? (() => { const a = split(sc.inb, sc.hosts.map(h => h.cpu)), b = split(sc.out, sc.hosts.map(h => h.cpu)); return sc.hosts.map((h, i) => ({ id: h.id, inb: a[i], out: b[i] })); })()
      : sc.f.region ? SERVICES.map(s => ({ id: s.name, ...svcTraffic(s, sc.regs) })) : REGIONS.map(r => ({ id: r.city, inb: r.inb, out: r.out }));
    const others = wider && (sc.s ? SERVICES.map(s => ({ name: s.name, rgb: s.rgb, v: (t => t.inb + t.out)(svcTraffic(s, sc.regs)), on: s.id === sc.s.id }))
      : REGIONS.map(r => ({ name: r.city, rgb: '108, 196, 255', v: r.inb + r.out, on: r.id === sc.f.region })));
    const share = wider ? pct(sc.tot, wider.tot) : 100;
    return { html: `<section class="vi-view" data-v="network" aria-label="Network">
    <div class="vi-card vi-traffic">
      ${head(`Traffic ${tag(sc)}`, 'Inbound and outbound · last 24 h', `<span class="vi-key"><span><i class="k-in"></i>Inbound</span><span><i class="k-out"></i>Outbound</span></span>`)}
      <div class="vi-plot" data-chart tabindex="0" role="img" aria-label="Traffic chart: point at it or use the arrow keys to read inbound and outbound at one time">
        <p class="vi-yax">${[1, .75, .5, .25, 0].map(f => `<span>${f ? (nmax * f).toFixed(1) : '0'}</span>`).join('')}</p>
        <svg viewBox="0 0 ${NW} ${NH}" width="${NW}" height="${NH}" aria-hidden="true">
          <defs><linearGradient id="vi-g-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC4FF" stop-opacity=".34"/><stop offset="1" stop-color="#6CC4FF" stop-opacity="0"/></linearGradient>
          <linearGradient id="vi-g-out" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3A6FF" stop-opacity=".22"/><stop offset="1" stop-color="#B3A6FF" stop-opacity="0"/></linearGradient></defs>
          ${[.25, .5, .75, 1].map(v => `<path class="vi-grid" d="M0 ${(NH - v * NH).toFixed(1)}H${NW}"/>`).join('')}
          <path class="vi-fill" d="${area(op, NH)}" fill="url(#vi-g-out)"/><path class="vi-fill" d="${area(ip, NH)}" fill="url(#vi-g-in)"/>
          <path class="vi-line vi-line-out" pathLength="1" d="${line(op)}"/><path class="vi-line" pathLength="1" d="${line(ip)}"/>
          <g class="vi-cross" data-cross><path class="vi-xline" d="M0 0V${NH}"/><circle class="vi-dot-in" r="5.5"/><circle class="vi-dot-out" r="5.5"/></g>
        </svg>
        <div class="vi-tip vi-ctip" data-ctip hidden><b data-ctip-time></b><span><i class="k-in"></i>Inbound <em data-ctip-in></em></span><span><i class="k-out"></i>Outbound <em data-ctip-out></em></span><span class="vi-ctot">Total <em data-ctip-tot></em></span></div>
        <p class="vi-axis">${[0, 12, 24, 36, 48, 60, 72].map(i => `<span>${i === 72 ? 'Now' : clock(i)}</span>`).join('')}</p>
      </div>
    </div>
    <div class="vi-card vi-share">
      ${wider ? `${head(`Share of ${wider.label}`, 'Traffic now')}
      <p class="vi-sbig"><b>${gb(sc.tot)}</b> of ${gb(wider.tot)} Gbps</p>
      <p class="vi-shbar"><i style="width:${(sc.tot / wider.tot * 100).toFixed(1)}%"></i></p>
      <p class="vi-shsub"><b>${share}%</b> of ${wider.label} traffic · ${sc.label}</p>
      <ul class="vi-shl">${others.sort((a, b) => b.v - a.v).map(o => `<li class="${o.on ? 'is-on' : ''}">${dot(o.rgb)}<span>${o.name}</span><i style="--w:${(o.v / wider.tot * 100).toFixed(1)}%;--c:${o.rgb}"></i><b>${gb(o.v)}</b></li>`).join('')}</ul>`
      : `${head('Traffic now', 'All regions')}<p class="vi-sbig"><b>${gb(sc.tot)}</b> Gbps</p><p class="vi-shsub">${REGIONS.length} regions · ${HOSTS.length} hosts</p>`}
    </div>
    <div class="vi-card vi-parts">
      ${head(sc.s ? 'By host' : sc.f.region ? 'By service' : 'By region', `${sc.label} · now`)}
      <table><thead><tr><th>${sc.s ? 'Host' : sc.f.region ? 'Service' : 'Region'}</th><th>Inbound</th><th>Outbound</th><th>Total</th><th>Share</th></tr></thead>
      <tbody>${parts.map(x => `<tr><td><b>${x.id}</b></td><td>${gb(x.inb)} Gbps</td><td>${gb(x.out)} Gbps</td><td><b>${gb(x.inb + x.out)} Gbps</b></td><td class="vi-num">${bar(pct(x.inb + x.out, sc.tot))}<span>${pct(x.inb + x.out, sc.tot)}%</span></td></tr>`).join('')}
      <tr class="vi-sum"><td><b>${sc.label}</b></td><td>${gb(sc.inb)} Gbps</td><td>${gb(sc.out)} Gbps</td><td><b>${gb(sc.tot)} Gbps</b></td><td></td></tr></tbody></table>
    </div>
    <div class="vi-card vi-latency">
      ${head('Latency p95', 'Edge to origin · now', `<span class="vi-big"><b>${sc.f.region ? region(sc.f.region).p95 : Math.round(sum(REGIONS, r => r.p95) / REGIONS.length)}</b> ms</span>`)}
      <ul>${REGIONS.map(r => `<li class="${sc.f.region && sc.f.region !== r.id ? 'is-dim' : ''}"><span>${r.city}</span><span class="vi-lat"><i style="width:${r.p95 / 40 * 100}%"></i></span><b>${r.p95} ms</b></li>`).join('')}</ul>
      <div class="vi-lstat"><p><i>DNS lookup</i><b>4 ms</b></p><p><i>TLS</i><b>11 ms</b></p><p><i>Target p95</i><b>50 ms</b></p></div>
      <p class="vi-note">${svg(P.pulse, { s: 15 })}Packet loss 0.00% · 5xx 0.02%</p>
    </div>
  </section>`, ins, outs, nmax };
  };

  // ——— Storage: every volume on one capacity map, grouped by pool; the scope's volumes stay bright ———
  // a treemap: the list is split in two parts of near equal sum along the longer side, then each part again
  const layout = (items, x, y, w, h, ar, out = []) => {
    if (items.length === 1) { out.push({ ...items[0], x, y, w, h }); return out; }
    const tot = sum(items, i => i.v);
    let k = 1, best = Infinity, acc = 0;
    for (let i = 1; i < items.length; i++) { acc += items[i - 1].v; const d = Math.abs(tot - 2 * acc); if (d < best) { best = d; k = i; } }
    const f = sum(items.slice(0, k), i => i.v) / tot;
    if (w * ar >= h) { layout(items.slice(0, k), x, y, w * f, h, ar, out); layout(items.slice(k), x + w * f, y, w * (1 - f), h, ar, out); }
    else { layout(items.slice(0, k), x, y, w, h * f, ar, out); layout(items.slice(k), x, y + h * f, w, h * (1 - f), ar, out); }
    return out;
  };
  const TW = 752, TH = 296;
  const storage = (sc) => {
    const inScope = (v) => !sc.f.region && !sc.f.service ? true : sc.vols.includes(v);
    const pools = sc.vols.length && sc.vols.length < VOLUMES.length ? [...new Set(sc.vols.map(v => v.pool))].map(pool) : [];
    const p0 = pools.length === 1 ? pools[0] : null;
    const cells = layout(POOLS.map(p => ({ id: p.id, v: p.used })).sort((a, b) => b.v - a.v), 0, 0, 100, 100, TW / TH)
      .flatMap(r => layout(pool(r.id).vols.map(v => ({ id: v.id, v: v.used })).sort((a, b) => b.v - a.v), r.x, r.y, r.w, r.h, TW / TH).map(c => ({ ...c, pool: r.id, pr: r })));
    const prs = layout(POOLS.map(p => ({ id: p.id, v: p.used })).sort((a, b) => b.v - a.v), 0, 0, 100, 100, TW / TH);
    const list = p0 ? p0.vols : sc.vols.length ? sc.vols : VOLUMES;
    return `<section class="vi-view" data-v="storage" aria-label="Storage">
    <div class="vi-tiles">
      ${tile('Volumes', 'disk', `<b>${sc.vols.length}</b> of ${VOLUMES.length}`, `${sc.label}`)}
      ${tile('Used', 'storage', `<b>${tib(sum(sc.vols, v => v.used))}</b> / ${tib(sum(sc.vols, v => v.alloc))} TiB`, `${sc.vols.length ? pct(sum(sc.vols, v => v.used), sum(sc.vols, v => v.alloc)) : 0}% of allocated`)}
      ${tile('Pool', 'layers', p0 ? `<b>${p0.name}</b>` : `<b>${POOLS.length}</b> pools`, p0 ? `${tib(p0.used)} / ${tib(p0.cap)} TiB · ${p0.vols.length} volumes` : `${USED} / ${CAP} TiB`)}
      ${tile('Snapshots', 'snapshots', `<b>${(p0 ? 1 : POOLS.length) * DAYS.length}</b> this week`, `<span class="vi-ok">all completed</span> · nightly`)}
    </div>
    <div class="vi-card vi-capmap">
      ${head('Capacity map', `${USED} of ${CAP} TiB used · every volume by used space, grouped by pool`, `<span class="vi-legend">${POOLS.map(p => `${dot(p.rgb)}${p.name}`).join(' ')}</span>`)}
      <div class="vi-tree">${cells.map(c => { const v = VOLUMES.find(x => x.id === c.id), p = pool(c.pool), on = inScope(v); return `<div class="vi-tc${on ? ' is-on' : ''}${c.w * TW / 100 < 120 || c.h * TH / 100 < 64 ? ' is-small' : ''}" data-tc="${v.id}" style="--c:${p.rgb};left:${c.x}%;top:${c.y}%;width:${c.w}%;height:${c.h}%"><b>${v.id}</b><span><b>${tib(v.used)}</b> TiB</span></div>`; }).join('')}
        ${prs.map(r => `<span class="vi-tp${pools.some(p => p.id === r.id) ? ' is-on' : ''}" style="--c:${pool(r.id).rgb};left:${r.x}%;top:${r.y}%;width:${r.w}%;height:${r.h}%"><em>${pool(r.id).name}</em></span>`).join('')}</div>
    </div>
    <div class="vi-card vi-vols">
      ${head(sc.s ? `${sc.s.name} volumes` : 'Volumes', p0 && sc.vols.length < p0.vols.length ? `${sc.label} · ${sc.vols.length} of ${p0.vols.length} volumes in ${p0.name}` : `${sc.label} · ${list.length} volumes`, `<span class="vi-big"><b>${tib(sum(sc.vols, v => v.used))} / ${tib(sum(sc.vols, v => v.alloc))}</b> TiB</span>`)}
      <ul class="vi-vlist">${list.map(v => { const p = pool(v.pool), on = inScope(v); return `<li class="${on ? 'is-on' : 'is-dim'}" data-vol="${v.id}" style="--c:${p.rgb}">
        <span class="vi-vn">${svg(P.disk, { s: 16 })}<span><b>${v.id}</b><i>${dot(p.rgb)}${p.name}</i></span></span>
        <span class="vi-vu">${ubar(v.used, v.alloc, p.rgb)}<b>${tib(v.used)} / ${tib(v.alloc)} TiB</b></span>
        <span class="vi-vh">${svg(P.link, { s: 14 })}Attached to <b>${v.host}</b></span>
        ${on ? `<button class="vi-go" data-snaps="${v.id}">View snapshots${svg(P.arrow, { s: 15, w: 2 })}</button>` : '<span class="vi-vtag">Same pool</span>'}</li>`; }).join('')}</ul>
    </div>
    <div class="vi-card vi-poolcard">
      ${p0 ? `<p class="vi-dh">Pool</p><h3>${p0.name}</h3>
      <p class="vi-dbig"><b>${tib(p0.used)} / ${tib(p0.cap)}</b> TiB</p>${ubar(p0.used, p0.cap, p0.rgb)}<p class="vi-pl"><span>${pct(p0.used, p0.cap)}% used</span><span>${tib(p0.free)} TiB free</span></p>
      <p class="vi-pstk" style="--c:${p0.rgb}">${p0.vols.map((v, i) => `<i class="${sc.vols.includes(v) ? 'is-on' : ''}" style="flex:${v.used}"></i>`).join('')}<span style="flex:${p0.free}"></span></p>
      <ul class="vi-runs">${p0.vols.map(v => `<li class="${sc.vols.includes(v) ? 'is-on' : ''}">${dot(p0.rgb)}<b>${v.id}</b><span>${v.host}</span><em>${tib(v.used)} TiB</em></li>`).join('')}</ul>
      <dl class="vi-dl"><div><dt>Nightly snapshot</dt><dd>${p0.at}</dd></div><div><dt>Retention</dt><dd>14 days</dd></div></dl>
      ${week(WRITTEN[p0.id], p0.rgb, 'Snapshot written per night · GiB')}
      <p class="vi-owner">${pic(p0.who)}<span><i>Pool owner</i><b>${PEOPLE[p0.who].name}</b></span></p>`
      : `<p class="vi-dh">Pools</p><h3>${USED} / ${CAP} TiB</h3><ul class="vi-runs">${POOLS.map(p => `<li>${dot(p.rgb)}<b>${p.name}</b><span>${p.vols.length} volumes</span><em>${tib(p.used)} / ${tib(p.cap)}</em></li>`).join('')}</ul>
      <p class="vi-owner">${pic('owen')}<span><i>Storage owner</i><b>Owen Park</b></span></p>`}
    </div>
  </section>`;
  };

  // ——— Snapshots ———
  const snapshots = (sc) => {
    const scopePools = sc.f.pool ? [pool(sc.f.pool)] : [];
    const label = scopePools.length ? `${scopePools[0].name} pool` : 'All pools';
    const runs = scopePools.length ? SNAPS.filter(s => s.pool === scopePools[0].id) : SNAPS;
    return `<section class="vi-view" data-v="snapshots" aria-label="Snapshots">
    <p class="vi-band">${sc.f.volume ? `<i>from volume <b>${sc.f.volume}</b> · ${sc.label}</i>` : ''}<span class="vi-bs">${svg(P.snapshots, { s: 16 })}<span>Snapshot scope</span><b>${label}</b></span></p>
    <div class="vi-tiles">
      ${tile('Completed', 'check', `<b>${runs.length}</b> snapshots`, `<span class="vi-ok">${runs.length} of ${runs.length}</span> · 0 failed`)}
      ${tile('Written', 'storage', `<b>${sum(runs, s => s.gib)}</b> GiB`, `Dec 2–8 · ${label}`)}
      ${tile('Retention', 'shield', '<b>14</b> days', 'Nightly policy')}
    </div>
    <div class="vi-card vi-cal">
      ${head('Snapshot calendar', `Dec 2–8 · ${label} · ${runs.length} completed`, '<span class="vi-legend"><i></i>Completed<b></b>Failed</span>')}
      <div class="vi-grid7">
        <span></span>${DAYS.map(([wd, d]) => `<span class="vi-dayh${d === 8 ? ' is-today' : ''}"><i>${wd}</i>Dec ${d}</span>`).join('')}
        ${POOLS.map(p => { const dim = scopePools.length && !scopePools.includes(p); return `<span class="vi-calr${dim ? ' is-dim' : ''}">${dot(p.rgb)}<b>${p.name}</b><i>Daily · ${p.at}</i></span>${SNAPS.filter(s => s.pool === p.id).map(s => `<button class="vi-snap${dim ? ' is-dim' : ''}" data-snap="${s.id}" style="--c:${p.rgb};--g:${(s.gib / MAXG).toFixed(2)}" aria-label="${p.name} · Dec ${s.d} · ${p.at} · Completed · ${s.gib} GiB"><i></i><b>${p.at}</b><span>${s.gib} GiB</span></button>`).join('')}`; }).join('')}
        <span class="vi-calr vi-calsum"><b>Written</b><i>${label}</i></span>${DAYS.map(([, d]) => `<span class="vi-daysum">${sum(runs.filter(s => s.d === d), s => s.gib)} GiB</span>`).join('')}
      </div>
    </div>
    <div class="vi-card vi-detail" data-detail></div>
  </section>`;
  };
  // the right panel of Snapshots: the latest run, or the picked snapshot with its volumes
  const week = (vals, rgb, label, on = vals.length - 1) => { const mx = Math.max(...vals); return `<div class="vi-week" style="--c:${rgb}"><p><i>${label}</i></p><p class="vi-bars">${vals.map((v, i) => `<span class="${i === on ? 'is-on' : ''}"><em>${v}</em><i style="height:${(v / mx * 100).toFixed(1)}%"></i><b>${DAYS[i][1]}</b></span>`).join('')}</p></div>`; };
  const latest = () => {
    const d = DAYS[DAYS.length - 1][1], run = SNAPS.filter(s => s.d === d);
    return `<p class="vi-dh">Latest run</p><h3>Tue, Dec ${d}</h3><span class="vi-pill">${svg(P.check, { s: 14 })}${run.length} of ${run.length} completed</span>
      <ul class="vi-runs">${run.map(s => { const p = pool(s.pool); return `<li>${dot(p.rgb)}<b>${p.name}</b><span>${p.at}</span><em>${s.gib} GiB</em></li>`; }).join('')}</ul>
      ${week(DAYS.map(([, dd]) => sum(SNAPS.filter(s => s.d === dd), s => s.gib)), '108, 196, 255', 'Written per night · all pools')}
      <p class="vi-next">${svg(P.clock, { s: 15 })}Next run Wed, Dec 9 · ${POOLS[0].at}</p>`;
  };
  const detail = (s, vol) => {
    const p = pool(s.pool), m = mins(s.gib);
    let left = s.gib;
    const per = p.vols.map((v, i) => { const g = i === p.vols.length - 1 ? left : Math.round(s.gib * v.used / p.used); left -= g; return [v, g]; });
    const mine = per.find(([v]) => v.id === vol);
    return `<p class="vi-dh">Snapshot</p><h3>${p.name} · Dec ${s.d}</h3>
      <p class="vi-drun"><span class="vi-pill">${svg(P.check, { s: 14 })}Completed</span><b>${p.at}</b><span><b>${s.gib} GiB</b> written</span></p>
      <dl class="vi-dl"><div><dt>Started</dt><dd>${p.at}</dd></div><div><dt>Finished</dt><dd>${after(p.at, m)}</dd></div><div><dt>Duration</dt><dd>${m} min</dd></div><div><dt>Expires</dt><dd>Dec ${s.d + 14}</dd></div></dl>
      ${mine ? `<div class="vi-inpool" style="--c:${p.rgb}"><p class="vi-side-h">Volume in this pool</p><p class="vi-ipv">${svg(P.disk, { s: 17 })}<b>${mine[0].id}</b><em>${mine[1]} GiB</em></p><p class="vi-ipm"><span>on ${mine[0].host}</span><span>${tib(mine[0].used)} / ${tib(mine[0].alloc)} TiB</span></p></div>` : ''}
      <ul class="vi-runs">${per.filter(([v]) => v.id !== vol).map(([v, g]) => `<li>${dot(p.rgb)}<b>${v.id}</b><span>${v.host}</span><em>${g} GiB</em></li>`).join('')}</ul>
      ${week(WRITTEN[p.id], p.rgb, `${p.name} · written per night`, DAYS.findIndex(([, dd]) => dd === s.d))}`;
  };

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vi-bg', A + 'infra-bg.jpg')}<div class="vi-tint"></div><div class="vi-shell">${side()}<main class="vi-main">${top()}<div class="vi-views">${overview()}<section class="vi-view" data-v="services"></section><section class="vi-view" data-v="compute"></section><section class="vi-view" data-v="network"></section><section class="vi-view" data-v="storage"></section><section class="vi-view" data-v="snapshots"></section></div></main></div>`;
    const st = { view: 'overview', f: {}, point: null, snap: null };
    const $ = (s) => root.querySelector(s);
    const view = (v) => root.querySelector(`.vi-view[data-v="${v}"]`);
    let net = null;

    // the header chip: what every section is filtered by
    const chip = () => {
      const sc = scopeOf(st.f);
      $('[data-scope-label]').textContent = sc.label;
      $('[data-scope-status]').textContent = status(sc);
      $('[data-scope]').classList.toggle('is-on', !!st.f.region);
      $('[data-reset]').hidden = !st.f.region && !st.f.service;
      const c = $('[data-scope]'); c.classList.remove('is-bump'); void c.offsetWidth; if (st.f.region) c.classList.add('is-bump');
    };

    // a region on the Overview map: it lights up, the others step back; its hosts, services and traffic take the tiles and the chart
    const rpop = $('[data-rpop]');
    const pick = (id) => {
      st.f = id ? { region: id } : {};
      const sc = scopeOf(st.f), o = (k) => root.querySelector(`[data-o="${k}"]`);
      $('[data-map]').classList.toggle('is-pick', !!id);
      root.querySelectorAll('[data-pin], [data-area], .vi-tag[data-region], .vi-region[data-region]').forEach(e => e.classList.toggle('is-sel', (e.dataset.pin || e.dataset.area || e.dataset.region) === id));
      $('.vi-regions').classList.toggle('is-pick', !!id);
      o('hosts').textContent = o('hosts2').textContent = sc.hosts.length;
      o('hsub').textContent = id ? `${region(id).city} · ${region(id).zone}` : `${REGIONS.length} regions`;
      o('svcs').textContent = svcHosts(sc.hosts).length;
      o('ssub').textContent = id ? `${sc.hosts.length} hosts in ${region(id).city}` : `across ${REGIONS.length} regions`;
      o('tot').textContent = o('tbig').textContent = gb(sc.tot); o('in').textContent = gb(sc.inb); o('out').textContent = gb(sc.out);
      o('mapsub').textContent = status(sc);
      o('tname').textContent = id ? `${region(id).city} traffic` : 'Total traffic';
      const tp = pts(scaled(IN_S.map((v, i) => v + OUT_S[i]), sc.tot), OW, OH, OMAX);
      o('tline').style.d = `path("${line(tp)}")`; o('tfill').style.d = `path("${area(tp, OH)}")`; o('tnow').style.cy = `${tp[N - 1][1].toFixed(1)}px`;
      if (id) {
        const r = region(id), t = root.querySelector(`.vi-tag[data-region="${id}"]`);
        rpop.innerHTML = `<p class="vi-rph"><b>${r.city}</b><span>${r.zone}</span></p><p class="vi-rpn"><b>${sc.hosts.length}</b> hosts · <b>${svcHosts(sc.hosts).length}</b> services</p><p class="vi-rpt">${svg(P.network, { s: 14 })}${gb(sc.tot)} Gbps now · p95 ${r.p95} ms</p><button class="vi-go" data-go="services">View services${svg(P.arrow, { s: 15, w: 2 })}</button>`;
        rpop.style.left = `${t.offsetLeft}px`; rpop.style.top = `${t.offsetTop + t.offsetHeight + 10}px`;
        rpop.hidden = false; rpop.classList.remove('is-in'); void rpop.offsetWidth; rpop.classList.add('is-in');
      } else { rpop.hidden = true; rpop.innerHTML = ''; rpop.removeAttribute('style'); rpop.classList.remove('is-in'); }
      chip();
    };

    // a service card: it is picked, the others step back, the header narrows to it and its hosts are one click away
    const pickSvc = (id) => {
      st.f = { region: st.f.region, service: id || undefined };
      if (!id) delete st.f.service;
      const v = view('services');
      v.classList.toggle('is-pick', !!id);
      v.querySelectorAll('[data-svc]').forEach(c => { const on = c.dataset.svc === id; c.classList.toggle('is-sel', on); c.querySelector('.vi-go').tabIndex = on ? 0 : -1; });
      v.querySelectorAll('[data-seg], [data-li]').forEach(e => e.classList.toggle('is-sel', (e.dataset.seg || e.dataset.li) === id));
      chip();
    };

    // a point of the traffic chart: crosshair, both dots and the tooltip read one index; 14:20 is read when the section opens
    const point = (i) => {
      if (!net || i === st.point) return;
      st.point = i;
      const plot = $('[data-chart]'), ctip = $('[data-ctip]'), cross = $('[data-cross]');
      plot.classList.toggle('is-reading', i !== null);
      if (i === null) { ctip.hidden = true; return; }
      const x = i * NW / (N - 1), yi = NH - net.ins[i] / net.nmax * NH, yo = NH - net.outs[i] / net.nmax * NH;
      cross.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
      cross.querySelector('.vi-dot-in').setAttribute('cy', yi.toFixed(1)); cross.querySelector('.vi-dot-out').setAttribute('cy', yo.toFixed(1));
      $('[data-ctip-time]').textContent = i === N - 1 ? `${clock(i)} · now` : clock(i);
      $('[data-ctip-in]').textContent = `${gb(net.ins[i])} Gbps`; $('[data-ctip-out]').textContent = `${gb(net.outs[i])} Gbps`;
      $('[data-ctip-tot]').textContent = `${gb(+gb(net.ins[i]) + +gb(net.outs[i]))} Gbps`;   // the total is the sum of the two values shown
      ctip.style.left = `${PAD + x}px`; ctip.style.top = `${Math.min(yi, yo)}px`;
      ctip.classList.toggle('is-left', x > NW * .6);
      ctip.hidden = false;
    };

    // a snapshot: its cell is ringed and the right panel tells its run
    const snap = (id) => {
      const panel = $('[data-detail]'); if (!panel) return;
      st.snap = id;
      root.querySelectorAll('.vi-snap.is-sel').forEach(e => e.classList.remove('is-sel'));
      if (id) root.querySelector(`[data-snap="${id}"]`).classList.add('is-sel');
      panel.innerHTML = id ? detail(SNAPS.find(s => s.id === id), st.f.volume) : latest();
    };

    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a new section: the old one fades in 0.09 s, the new one is built for the filter, its cards rise and its data fills in
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vi-view.is-on');
      if (v !== 'snapshots') { delete st.f.pool; delete st.f.volume; }
      const sc = scopeOf(st.f);
      if (v !== 'overview') {
        const old = view(v), tmp = document.createElement('div');
        if (v === 'network') { net = network(sc); tmp.innerHTML = net.html; } else { net = null; tmp.innerHTML = { services, compute, storage, snapshots }[v](sc); }
        const next = tmp.firstElementChild; old.replaceWith(next);
        [...next.children].forEach((c, k) => c.style.setProperty('--k', k));
        next.querySelectorAll('.vi-snap').forEach((c, k) => c.style.setProperty('--c2', k % 7 + (k / 7 | 0)));   // the calendar fills in by diagonals
        next.querySelectorAll('.vi-tc').forEach((c, k) => c.style.setProperty('--t', k));
      }
      const next = view(v);
      st.view = v; root.dataset.view = v; st.point = null;
      root.querySelectorAll('.vi-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 160);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1300);   // the view leaves its animation layer once it has settled
      }
      if (v === 'services' && st.f.service) pickSvc(st.f.service);
      if (v === 'network') point(N - 1);
      if (v === 'snapshots') snap(st.f.pool ? `${st.f.pool}-${DAYS[DAYS.length - 1][1]}` : null);
      root.querySelectorAll('.vi-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
      chip();
    };
    // All infrastructure: both filters go, the whole fleet is back on the Overview
    const all = (enter = true) => { pick(null); go('overview', enter); };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.querySelectorAll('.is-out, .is-enter, .is-in, .is-bump').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-in', 'is-bump'));
      root.querySelectorAll('.vi-view').forEach(e => { e.inert = false; });
      all(false);
    };

    root.addEventListener('click', e => {
      if (e.target.closest('[data-reset]')) return all();
      const r = e.target.closest('[data-region]'); if (r) return pick(st.f.region === r.dataset.region && !st.f.service ? null : r.dataset.region);
      const h = e.target.closest('[data-hosts]'); if (h) { st.f = { region: st.f.region, service: h.dataset.hosts }; if (!st.f.region) delete st.f.region; return go('compute'); }
      const c = e.target.closest('[data-svc]'); if (c) return pickSvc(st.f.service === c.dataset.svc ? null : c.dataset.svc);
      const s = e.target.closest('[data-snaps]'); if (s) { const v = VOLUMES.find(x => x.id === s.dataset.snaps); st.f.pool = v.pool; st.f.volume = v.id; return go('snapshots'); }
      const sn = e.target.closest('[data-snap]'); if (sn) return snap(sn.dataset.snap);
      const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go);
    });
    // pointing at the traffic chart reads it; leaving it goes back to the value now
    root.addEventListener('pointermove', e => {
      const plot = e.target.closest('[data-chart]'); if (!plot || !net) return;
      const r = plot.querySelector('svg').getBoundingClientRect();
      point(Math.max(0, Math.min(N - 1, Math.round((e.clientX - r.left) / r.width * (N - 1)))));
    });
    root.addEventListener('pointerout', e => { if (net && e.target.closest('[data-chart]') && !e.relatedTarget?.closest?.('[data-chart]')) point(N - 1); });
    root.addEventListener('keydown', e => {
      if (!net || !e.target.closest('[data-chart]')) return;
      const d = { ArrowLeft: -1, ArrowRight: 1, Home: -N, End: N }[e.key];
      if (d) { e.preventDefault(); point(Math.max(0, Math.min(N - 1, (st.point ?? N - 1) + d))); }
    });

    [...view('overview').children].forEach((c, k) => c.style.setProperty('--k', k));
    reset();
    root.vi = { go, pick, pickSvc, point, snap, all, reset, state: st, last: N - 1 };
  };

  document.querySelectorAll('.vi').forEach(mount);
})();
