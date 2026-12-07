# VECTOR Infra — Fleet overview

**A server monitoring dashboard on glass. One amber host out of 24 — the filter finds it, the chart reads the whole day.**

![VECTOR Infra — Fleet overview preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-infra/overview](https://veraetogrex-portfolio.github.io/vector-infra/overview/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-infra/overview/mockup/vector-infra-overview.html)

A server fleet dashboard on matte glass over a server room: Overview maps 24 hosts in Frankfurt, Ashburn and Singapore, Compute shows a load matrix where the 70%+ filter dims every host but the hot one and its tooltip lights its row in the hosts table, and Network reads inbound and outbound traffic of the last 24 h point by point. One data set across all three screens. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Overview for the Production fleet, Mon, Dec 7 · 14:20: 24 of 24 hosts online, 3 regions, availability 99.98% over 30 days and 1.24 Gbps of traffic now. The map marks Frankfurt 12, Ashburn 8 and Singapore 4, and each region card shows one small square per host, coloured by its CPU.
- Hover the one amber square on the Frankfurt card (or Tab to it): fra-web-03 · CPU 72%.
- Click Compute: the load matrix lights up host by host — one row per region, one cell per host with its CPU. Hover a cell (or Tab through them) for its CPU and memory; its row in the hosts table lights up. Hover a table row and its cell lights up.
- Click 70%+ next to Load matrix: every host under 70% CPU steps back and only fra-web-03 stays lit — CPU 72% · Memory 64%, the first row of the table, High CPU. Click it again to bring all 24 back.
- Click Network: inbound and outbound draw across the last 24 hours. Move the pointer along the chart — a crosshair and a tooltip read both lines at the same moment; at 14:20 now they add up to the 1.24 Gbps above the chart and in the All regions row. With the chart focused, the arrow keys step through the day and Home / End jump to its ends.
- Every number comes from one data set: 12 + 8 + 4 hosts, the CPU and memory averages, the traffic by region and the regions table all agree.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `overview/index.html`, or copy the three files from `overview/` into your project.

## License

MIT
