#!/usr/bin/env python3
"""
Official API fetcher stub for Ticket Drop Watch.

Reads official public API credentials from environment variables (or GitHub Actions secrets):
  - TICKETMASTER_API_KEY   (https://developer.ticketmaster.com/)
  - SEATGEEK_CLIENT_ID     (https://platform.seatgeek.com/)
  - SEATGEEK_CLIENT_SECRET (optional, depending on SeatGeek app settings)
  - LOOKAHEAD_DAYS         (optional, defaults to 180 days / ~6 months)
  - CLASSIFICATIONS        (optional, defaults to "Music,Comedy")
  - NATIONAL_SEARCH        (optional, "1" to search nationwide without local city filter)

Strictly uses official public discovery endpoints for metadata & price ranges.
Does NOT scrape pages, automate checkout, or bypass any rate limits or bot protections.
"""

from __future__ import annotations

import json
import os
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EVENTS_PATH = ROOT / "data" / "events.json"
DEFAULT_LOOKAHEAD_DAYS = 180


def build_vividseats_url(query: str) -> str:
    """Vivid Seats has no open unauthenticated public API; return an official search URL hook."""
    return f"https://www.vividseats.com/search?searchTerm={urllib.parse.quote_plus(query)}"


def to_utc_z(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).replace(microsecond=0).strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_iso_utc(raw: str | None) -> datetime | None:
    if not raw:
        return None
    try:
        return datetime.fromisoformat(raw.replace("Z", "+00:00")).astimezone(timezone.utc)
    except ValueError:
        return None


def is_within_lookahead(event: dict, window_start: datetime, window_end: datetime) -> bool:
    """Keep events whose eventDate OR dropDate falls within the lookahead window."""
    event_dt = parse_iso_utc(event.get("eventDate"))
    drop_dt = parse_iso_utc(event.get("dropDate"))
    if event_dt and window_start <= event_dt <= window_end:
        return True
    if drop_dt and window_start <= drop_dt <= window_end:
        return True
    return event_dt is None and drop_dt is None


def fetch_json(url: str, timeout: int = 15) -> dict:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "TicketDropWatch/1.2 (official-api-client)"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def fetch_ticketmaster_event(
    keyword: str,
    api_key: str,
    window_start: datetime,
    window_end: datetime,
    classifications: str = "Music,Comedy",
    national: bool = True,
) -> dict | None:
    params_dict = {
        "apikey": api_key,
        "keyword": keyword,
        "size": 1,
        "sort": "date,asc",
        "startDateTime": to_utc_z(window_start),
        "endDateTime": to_utc_z(window_end),
    }
    if national:
        params_dict["countryCode"] = "US"
    if classifications:
        params_dict["classificationName"] = classifications
    params = urllib.parse.urlencode(params_dict)
    url = f"https://app.ticketmaster.com/discovery/v2/events.json?{params}"
    data = fetch_json(url)
    events = data.get("_embedded", {}).get("events", [])
    if not events:
        return None
    ev = events[0]
    price_ranges = ev.get("priceRanges", [{}])
    min_price = price_ranges[0].get("min") if price_ranges else None
    max_price = price_ranges[0].get("max") if price_ranges else None
    sales = ev.get("sales", {}).get("public", {})
    return {
        "name": ev.get("name"),
        "url": ev.get("url"),
        "startDateTime": ev.get("dates", {}).get("start", {}).get("dateTime"),
        "onSaleStart": sales.get("startDateTime"),
        "minPrice": min_price,
        "maxPrice": max_price,
    }


def fetch_seatgeek_event(
    query: str,
    client_id: str,
    window_start: datetime,
    window_end: datetime,
    client_secret: str = "",
    taxonomies: str = "concert,comedy",
) -> dict | None:
    params_dict = {
        "client_id": client_id,
        "q": query,
        "per_page": 1,
        "datetime_utc.gte": to_utc_z(window_start),
        "datetime_utc.lte": to_utc_z(window_end),
    }
    if taxonomies:
        params_dict["taxonomies.name"] = taxonomies
    if client_secret:
        params_dict["client_secret"] = client_secret
    url = f"https://api.seatgeek.com/2/events?{urllib.parse.urlencode(params_dict)}"
    data = fetch_json(url)
    events = data.get("events", [])
    if not events:
        return None
    ev = events[0]
    stats = ev.get("stats") or {}
    return {
        "title": ev.get("title"),
        "url": ev.get("url"),
        "datetime_utc": ev.get("datetime_utc"),
        "lowestPrice": stats.get("lowest_price"),
        "averagePrice": stats.get("average_price"),
        "listingCount": stats.get("listing_count"),
    }


def main() -> int:
    if not EVENTS_PATH.exists():
        print(f"ERROR: {EVENTS_PATH} not found.", file=sys.stderr)
        return 1

    try:
        lookahead_days = max(1, int(os.environ.get("LOOKAHEAD_DAYS", str(DEFAULT_LOOKAHEAD_DAYS))))
    except ValueError:
        lookahead_days = DEFAULT_LOOKAHEAD_DAYS

    window_start = datetime.now(timezone.utc)
    window_end = window_start + timedelta(days=lookahead_days)

    payload = json.loads(EVENTS_PATH.read_text(encoding="utf-8"))
    tm_key = os.environ.get("TICKETMASTER_API_KEY", "").strip()
    sg_id = os.environ.get("SEATGEEK_CLIENT_ID", "").strip()
    sg_secret = os.environ.get("SEATGEEK_CLIENT_SECRET", "").strip()
    classifications = os.environ.get("CLASSIFICATIONS", "Music,Comedy").strip()
    taxonomies = os.environ.get("SEATGEEK_TAXONOMIES", "concert,comedy").strip()
    national = os.environ.get("NATIONAL_SEARCH", "1").strip() != "0"

    print(
        f"Lookahead window: {lookahead_days} days "
        f"({to_utc_z(window_start)} -> {to_utc_z(window_end)})"
    )

    if not tm_key and not sg_id:
        print("No API keys configured (TICKETMASTER_API_KEY / SEATGEEK_CLIENT_ID).")
        print("Leaving data/events.json placeholder dataset unchanged.")
        return 0

    updated_count = 0
    skipped_range = 0
    for event in payload.get("events", []):
        if not is_within_lookahead(event, window_start, window_end):
            skipped_range += 1
            print(f"[Skip >{lookahead_days}d] {event['id']} (preserved in JSON)")
            continue

        query = event.get("apiQuery") or event.get("title", "")
        vs_entry = event.setdefault("marketplaces", {}).setdefault("vividseats", {})
        vs_entry.setdefault("url", build_vividseats_url(query))
        vs_entry.setdefault("isEstimate", True)
        if tm_key:
            try:
                event_cls = classifications if event.get("hub") in ("concerts", "comedy") else ""
                tm_data = fetch_ticketmaster_event(query, tm_key, window_start, window_end, event_cls, national)
                if tm_data and tm_data.get("url"):
                    event.setdefault("marketplaces", {}).setdefault("ticketmaster", {})["url"] = tm_data["url"]
                    event["isPlaceholder"] = False
                    updated_count += 1
                    print(f"[Ticketmaster] Updated metadata for: {event['id']}")
            except Exception as exc:
                print(f"[Ticketmaster] Skipped {event['id']}: {exc}", file=sys.stderr)

        if sg_id:
            try:
                event_tax = taxonomies if event.get("hub") in ("concerts", "comedy") else ""
                sg_data = fetch_seatgeek_event(query, sg_id, window_start, window_end, sg_secret, event_tax)
                if sg_data and sg_data.get("url"):
                    sg_entry = event.setdefault("marketplaces", {}).setdefault("seatgeek", {})
                    sg_entry["url"] = sg_data["url"]
                    if sg_data.get("lowestPrice") is not None:
                        sg_entry["apiLowestPrice"] = sg_data["lowestPrice"]
                    if sg_data.get("averagePrice") is not None:
                        sg_entry["apiAveragePrice"] = sg_data["averagePrice"]
                    event["isPlaceholder"] = False
                    updated_count += 1
                    print(f"[SeatGeek] Updated metadata for: {event['id']}")
            except Exception as exc:
                print(f"[SeatGeek] Skipped {event['id']}: {exc}", file=sys.stderr)

    if updated_count > 0:
        payload.setdefault("meta", {})["lastUpdated"] = to_utc_z(datetime.now(timezone.utc))
        payload["meta"]["lookaheadDays"] = lookahead_days
        payload["meta"]["isPlaceholder"] = False
        EVENTS_PATH.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote {updated_count} update(s) to {EVENTS_PATH} ({skipped_range} beyond window).")
    else:
        print(f"No live updates written; existing dataset preserved ({skipped_range} beyond window).")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
