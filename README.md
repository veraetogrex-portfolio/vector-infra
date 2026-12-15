# VECTOR Infra

**An interactive server monitoring dashboard: the fleet on a world map, the load of every host, traffic over the last 24 hours, storage — capacity, volumes and snapshots — and all of it linked by one filter.**

![VECTOR Infra preview](overview/preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-infra/overview](https://veraetogrex-portfolio.github.io/vector-infra/overview/)

A server fleet dashboard on matte glass over a server room, built on one data set: 24 hosts in Frankfurt, Ashburn and Singapore, their CPU and memory, and inbound and outbound traffic. Vanilla HTML/CSS/JS, zero dependencies.

## All VECTOR Infra screens

One app, one repo. Each folder is a working copy of the dashboard shell with one of its sections: open it on its own or copy its three files.

| Feature | Live demo | Code |
|---|---|---|
| Fleet overview: region map, load matrix with the 70%+ filter, traffic chart | [vector-infra/overview](https://veraetogrex-portfolio.github.io/vector-infra/overview/) | [`overview/`](overview/) |
| Storage: capacity map that switches between used and free space, volumes with a pool filter, snapshot calendar | [vector-infra/storage](https://veraetogrex-portfolio.github.io/vector-infra/storage/) | [`storage/`](storage/) |
| Linked dashboards: one filter from a region on the map to its services, hosts, traffic, volumes and snapshots | [vector-infra/linked](https://veraetogrex-portfolio.github.io/vector-infra/linked/) | [`linked/`](linked/) |
| Fleet, CPU & Alerts: High CPU dims 23 of 24 rack servers and leaves fra-web-03 at 94%, the CPU chart expands from 1 h to 24 h with the night low and the day peak, a Backup delayed alert opens its timeline | [vector-infra/fleet](https://veraetogrex-portfolio.github.io/vector-infra/fleet/) | [`fleet/`](fleet/) |

## License

MIT
