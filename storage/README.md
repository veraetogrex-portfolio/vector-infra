# VECTOR Infra — Storage

**A storage dashboard on glass. One switch turns the capacity map from used space to free space — and Archive takes half of it.**

![VECTOR Infra — Storage preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-infra/storage](https://veraetogrex-portfolio.github.io/vector-infra/storage/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-infra/storage/mockup/vector-infra-storage.html)

The storage section of a server dashboard on matte glass over a server room: a capacity map of four pools that switches between used and free space (each tile keeps its pool and colour, its area and place follow the measure), a volumes table with a pool filter and the pool's total, and a calendar of nightly snapshots where picking one shows its time, status and size. One data set across all three screens. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The dashboard opens on Storage for the Production pools, Tue, Dec 8 · 10:20: 72 of 96 TiB used (75%), 24 TiB free, four pools of 24 TiB each and 10 volumes. The capacity map shows one tile per pool, sized by used space: App data 22, Database 20, Logs 18, Archive 12 TiB.
- Click Free space above the map: the same four tiles keep their names and colours, but their areas and places follow free space — Archive with 12 TiB free takes half the map, App data with 2 TiB free shrinks into a corner. 24 TiB free stays the same. Click Used space to go back.
- Click Volumes in the sidebar: all 10 volumes, largest first, each with its pool, host and a Used / Allocated bar (the track is what is allocated, the fill what is used). The total above the table reads 72 / 96 TiB.
- Click Database in the pool filter: the other pools' rows leave and the three Database volumes slide up — db-prod-01 · 10 / 12 TiB on top, 20 / 24 TiB in the total — and a Database pool block opens under them with how its volumes fill it, its week and its owner. All pools brings the 10 rows back.
- Click Snapshots: the calendar for Dec 2–8 fills in, one nightly snapshot per pool per night, 28 in all. Click any cell — Archive · Dec 8 shows 02:00, Completed, 14 GiB written, its volumes and the pool's week of runs.
- Every number comes from one data set: the pools are the sums of their volumes, and the map, the pools list, the table, the filter and the calendar all agree. The buttons and calendar cells work from the keyboard too.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `storage/index.html`, or copy the three files from `storage/` into your project.

## License

MIT
