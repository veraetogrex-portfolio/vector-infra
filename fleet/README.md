# VECTOR Infra — Fleet, CPU & Alerts

**Server monitoring dashboard for fleet, CPU, and alerts.**

![VECTOR Infra — Fleet, CPU & Alerts preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-infra/fleet](https://veraetogrex-portfolio.github.io/vector-infra/fleet/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-infra/fleet/mockup/vector-infra-fleet.html)

An interactive server monitoring dashboard: the fleet on a world map, the load of every host, traffic over the last 24 hours, storage — capacity, volumes and snapshots — rack fronts with a high-CPU filter, a 1 h / 24 h CPU chart and alerts with a timeline. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Fleet for Hall B of fra-1 in Frankfurt, Tue, Dec 15 · 14:20: 24 of 24 hosts online, 99.98% availability over 30 days, fleet CPU 39%. Three racks, R01–R03, show eight servers each from the front; each module has its CPU now and a load strip, and one strip on R02 is amber.
- Click High CPU · 1 above the racks: 23 modules dim where they stand, starting from the hot one, and fra-web-03 in rack R02 stays lit — CPU 94%, above 90% since 14:14, with its last hour as a line. The header reads 1 of 24 · CPU ≥ 90%. Click 24 online to bring them back.
- Click CPU in the sidebar: the fleet average for the last hour, with a 58% peak at 14:05. Click 24 h: the day draws from yesterday 14:20 to now, with the night low of 12% at 04:10 and the day peak of 71% at 11:40 in amber. The Average and Peak tiles and the per-rack averages switch to the same 24 hours; the last hour stays marked on the chart.
- Click Alerts: seven notifications from the last 24 hours, newest first, with the sources that sent them and who is on call. Click Backup delayed: the row lights and a panel slides in with the server fra-store-02, the time 13:52 and the timeline — snapshot started, delay detected, retry queued, retry window.
- Click Fleet to start over: no filter, the last hour, no alert open. Every number comes from one data set: fleet CPU now is the average of the 24 hosts and the last point of both charts, and the 11:40 peak on the chart is the same one listed in Alerts. The filter, interval and alert rows work from the keyboard too.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `fleet/index.html`, or copy the three files from `fleet/` into your project.

## License

MIT
