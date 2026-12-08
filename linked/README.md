# VECTOR Infra — Linked dashboards

**Frankfurt, then Web: six dashboards now share one filter**

![VECTOR Infra — Linked dashboards preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-infra/linked](https://veraetogrex-portfolio.github.io/vector-infra/linked/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-infra/linked/mockup/vector-infra-linked.html)

Six dashboards of a server fleet on matte glass over a server room, linked by one filter pinned in the header: pick a region on the map and the hosts and traffic follow, pick a service and its hosts, its share of the region's traffic, its volume and the snapshots of that volume's pool come up on the next pages; All infrastructure drops the filter. One data set across all six screens. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Overview for the Production fleet, Tue, Dec 8 · 14:20: All regions · 24 / 24 online in the header, Frankfurt 12, Ashburn 8 and Singapore 4 on the map, 1.24 Gbps of traffic now.
- Click Frankfurt on the map (or its card on the right): the region lights up and the other two step back, the header filter reads Frankfurt · 12 / 12 online, the tiles drop to 12 hosts and 0.62 Gbps, and a card under the pin offers View services. All infrastructure appears next to the filter.
- Click View services: the six services of Frankfurt — Web 4, API 3, Database 2, Cache 1, Queue 1, Edge 1 — and on the right how they add up to 12 hosts and to 0.62 Gbps. Click the Web card: the other cards step back, the filter reads Frankfurt / Web · 4 / 4 healthy and the card shows View 4 hosts.
- Click View 4 hosts: Compute shows fra-web-01…04 with CPU over 24 h — fra-web-03 runs hot at 72% — and the table shows the volume app-media-01 attached to fra-web-01.
- Click Network in the sidebar: two lines for Web, read at 14:20 — 0.21 Gbps in + 0.10 out = 0.31 Gbps, half of Frankfurt's 0.62. Point at the chart (or focus it and use the arrow keys) to read any time of the last 24 h.
- Click Storage: every volume on one capacity map, grouped by pool; only app-media-01 stays bright, in App data, with Attached to fra-web-01 and View snapshots on its row.
- Click View snapshots: Snapshot scope · App data pool, the pool's latest run picked — Dec 8 · 01:00 · Completed · 25 GiB written — with app-media-01 as the volume in this pool. Pick any other night in the calendar.
- All infrastructure drops both filters and brings the whole fleet back. Every number comes from one data set, and the sidebar opens any section with the filter that is on.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `linked/index.html`, or copy the three files from `linked/` into your project.

## License

MIT
