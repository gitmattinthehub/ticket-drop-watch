# Ticket Drop Watch (v2.6)

Liquid Glass, zero-build, installable PWA for tracking local & national concerts (**Providence, Worcester Palladium, Mansfield Xfinity, Foxborough Gillette, Boston**), **Comedy**, **Live Podcast Tours**, **Boston Celtics**, **Boston Bruins**, and **2027 Patriots** drops — built to feel like a native iPhone/Android app.

## Features
- **4 Marketplaces**: Ticketmaster, SeatGeek, StubHub, and Vivid Seats (with clear `Verified From` vs `Sample Est.` labels).
- **Floor / Pit Priority**: Dedicated Floor/Pit tier spotlight, price-spread bars, Per-Ticket vs N-Seat Total toggle, and side-by-side Compare (max 3).
- **The Palladium (Worcester, MA) + Live Podcasts**: 48 preloaded events including 9 Palladium shows, Backyard Boys Podcast Tour Watch placeholder, and Kill Tony / Killers of Kill Tony stops.
- **Music Genre Filters & Full Tour Search (`Full Tour ↗`)**: Instant genre pills + chronological multi-city tour view.
- **Native iPhone & Android Feel**: Real PNG `apple-touch-icon` (`180x180`), `manifest.webmanifest` (`192`/`512`/maskable PNGs), `env(safe-area-inset-*)`, swipe-down bottom sheets, cross-platform haptics, and optional iPhone soft UI tick sound.
- **Production Service Worker (`sw.js`)**: Stale-while-revalidate for `./data/events.json`, cache-first app shell, `tdw-v2.6` cache cleanup, and in-app update banner.

## Deploy to GitHub Pages (`gitmattinthehub/ticket-drop-watch`)
1. Unzip `ticket-drop-watch-repo.zip` into a new local folder.
2. Create a public repo named `ticket-drop-watch` under `gitmattinthehub`.
3. Push the files:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Ticket Drop Watch v2.6 — PWA, PNG icons, SW"
   git remote add origin https://github.com/gitmattinthehub/ticket-drop-watch.git
   git push -u origin main
   ```
4. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main`, `/ (root)`) → Save**.
5. Open `https://gitmattinthehub.github.io/ticket-drop-watch/` in **iPhone Safari** → tap **Share → Add to Home Screen**.

## Optional Live API Secrets (GitHub Actions)
In **Settings → Secrets and variables → Actions**, you can optionally add:
- `TICKETMASTER_API_KEY` — Ticketmaster Discovery API key
- `SEATGEEK_CLIENT_ID` — SeatGeek Platform API client ID

*(Vivid Seats has no open unauthenticated public API; outbound search links are pre-wired.)*

## Disclaimer & Notice

Ticket Drop Watch is a personal, non-commercial informational tool. It is provided "as is", without warranties of any kind.

It is not affiliated with or endorsed by Ticketmaster, SeatGeek, StubHub, Vivid Seats, AXS, or any venue, team, or artist. Ticket prices, fees, dates, and availability shown are estimates and may be inaccurate or outdated — always verify directly with the official seller before buying.

Copyright (c) 2026 Matt Van Nort. All rights reserved.
