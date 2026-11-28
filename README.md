# News Image — 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/mohere747-ui/makefun-news-image-27/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard)
[![reward](https://make.fun/badge/news-image-20261127/mohere747-ui/makefun-news-image-27/reward.svg)](https://make.fun/bounty/news-image-20261127)

A 1600×1200 broadsheet-style poster summarising the world's news of 27 November 2026: a masthead and deck, six key statistics, a UTC region timeline, three illustrated lead stories, eight smaller illustrated stories, and a footer with a pinned world map plus all 38 indexed headlines. Every illustration is hand-drawn from Pillow primitives; headlines are auto-fitted, and every text box is programmatically checked for fitting and overlap.

## Run

```
python3 render.py
```

This writes `entry.png` in this directory, prints `VERIFY: OK` when all text boxes pass the layout checks, and reports the final image size and byte count.

## Requirements

- Python 3
- Pillow (`PIL`)
- DejaVu Serif Bold and DejaVu Sans fonts (installed at `/usr/share/fonts/truetype/dejavu/`)
