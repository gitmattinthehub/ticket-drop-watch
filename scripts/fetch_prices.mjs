#!/usr/bin/env node
/**
 * Official API fetcher stub (Node.js 18+) for Ticket Drop Watch.
 *
 * Uses official public discovery endpoints only:
 *   - TICKETMASTER_API_KEY   (https://developer.ticketmaster.com/)
 *   - SEATGEEK_CLIENT_ID     (https://platform.seatgeek.com/)
 *   - SEATGEEK_CLIENT_SECRET (optional)
 *   - LOOKAHEAD_DAYS         (optional, defaults to 180 days / ~6 months)
 *   - CLASSIFICATIONS        (optional, defaults to "Music,Comedy")
 *   - NATIONAL_SEARCH        (optional, "1" to search nationwide)
 *
 * No scraping, automated checkout, or anti-bot circumvention.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EVENTS_PATH = path.resolve(__dirname, '..', 'data', 'events.json');
const DEFAULT_LOOKAHEAD_DAYS = 180;

/** Vivid Seats has no open unauthenticated public API; return an official search URL hook. */
function buildVividSeatsUrl(query) {
  return `https://www.vividseats.com/search?searchTerm=${encodeURIComponent(query)}`;
}

function toUtcZ(date) {
  return date.toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function parseDate(raw) {
  if (!raw) return null;
  const ms = Date.parse(raw);
  return Number.isNaN(ms) ? null : ms;
}

function isWithinLookahead(event, startMs, endMs) {
  const evMs = parseDate(event.eventDate);
  const dropMs = parseDate(event.dropDate);
  if (evMs !== null && evMs >= startMs && evMs <= endMs) return true;
  if (dropMs !== null && dropMs >= startMs && dropMs <= endMs) return true;
  return evMs === null && dropMs === null;
}

async function fetchTicketmaster(keyword, apiKey, windowStart, windowEnd, classifications = 'Music,Comedy', national = true) {
  const url = new URL('https://app.ticketmaster.com/discovery/v2/events.json');
  url.searchParams.set('apikey', apiKey);
  url.searchParams.set('keyword', keyword);
  url.searchParams.set('size', '1');
  url.searchParams.set('sort', 'date,asc');
  if (national) url.searchParams.set('countryCode', 'US');
  if (classifications) url.searchParams.set('classificationName', classifications);
  url.searchParams.set('startDateTime', toUtcZ(windowStart));
  url.searchParams.set('endDateTime', toUtcZ(windowEnd));

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const ev = data?._embedded?.events?.[0];
  if (!ev) return null;
  return {
    name: ev.name,
    url: ev.url,
    priceRanges: ev.priceRanges || [],
    onSaleStart: ev?.sales?.public?.startDateTime || null
  };
}

async function fetchSeatGeek(query, clientId, windowStart, windowEnd, clientSecret = '', taxonomies = 'concert,comedy') {
  const url = new URL('https://api.seatgeek.com/2/events');
  url.searchParams.set('client_id', clientId);
  if (clientSecret) url.searchParams.set('client_secret', clientSecret);
  url.searchParams.set('q', query);
  if (taxonomies) url.searchParams.set('taxonomies.name', taxonomies);
  url.searchParams.set('per_page', '1');
  url.searchParams.set('datetime_utc.gte', toUtcZ(windowStart));
  url.searchParams.set('datetime_utc.lte', toUtcZ(windowEnd));

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const ev = data?.events?.[0];
  if (!ev) return null;
  return {
    title: ev.title,
    url: ev.url,
    lowestPrice: ev?.stats?.lowest_price ?? null,
    averagePrice: ev?.stats?.average_price ?? null
  };
}

async function main() {
  const raw = await fs.readFile(EVENTS_PATH, 'utf8');
  const payload = JSON.parse(raw);

  const parsedDays = Number.parseInt(process.env.LOOKAHEAD_DAYS || String(DEFAULT_LOOKAHEAD_DAYS), 10);
  const lookaheadDays = Number.isFinite(parsedDays) && parsedDays > 0 ? parsedDays : DEFAULT_LOOKAHEAD_DAYS;
  const windowStart = new Date();
  const windowEnd = new Date(windowStart.getTime() + lookaheadDays * 86400 * 1000);

  console.log(`Lookahead window: ${lookaheadDays} days (${toUtcZ(windowStart)} -> ${toUtcZ(windowEnd)})`);

  const tmKey = (process.env.TICKETMASTER_API_KEY || '').trim();
  const sgId = (process.env.SEATGEEK_CLIENT_ID || '').trim();
  const sgSecret = (process.env.SEATGEEK_CLIENT_SECRET || '').trim();
  const classifications = (process.env.CLASSIFICATIONS || 'Music,Comedy').trim();
  const taxonomies = (process.env.SEATGEEK_TAXONOMIES || 'concert,comedy').trim();
  const national = (process.env.NATIONAL_SEARCH || '1').trim() !== '0';

  if (!tmKey && !sgId) {
    console.log('No API keys set. Leaving placeholder data/events.json unchanged.');
    return;
  }

  let updated = 0;
  let skippedRange = 0;
  for (const event of payload.events || []) {
    if (!isWithinLookahead(event, windowStart.getTime(), windowEnd.getTime())) {
      skippedRange += 1;
      console.log(`[Skip >${lookaheadDays}d] ${event.id} (preserved in JSON)`);
      continue;
    }

    const query = event.apiQuery || event.title;
    event.marketplaces = event.marketplaces || {};
    event.marketplaces.vividseats = event.marketplaces.vividseats || { url: buildVividSeatsUrl(query), isEstimate: true };
    if (tmKey) {
      try {
        const evCls = event.hub === 'concerts' || event.hub === 'comedy' ? classifications : '';
        const tm = await fetchTicketmaster(query, tmKey, windowStart, windowEnd, evCls, national);
        if (tm?.url) {
          event.marketplaces = event.marketplaces || {};
          event.marketplaces.ticketmaster = event.marketplaces.ticketmaster || {};
          event.marketplaces.ticketmaster.url = tm.url;
          event.isPlaceholder = false;
          updated += 1;
        }
      } catch (err) {
        console.warn(`[Ticketmaster] Skipped ${event.id}: ${err.message}`);
      }
    }

    if (sgId) {
      try {
        const evTax = event.hub === 'concerts' || event.hub === 'comedy' ? taxonomies : '';
        const sg = await fetchSeatGeek(query, sgId, windowStart, windowEnd, sgSecret, evTax);
        if (sg?.url) {
          event.marketplaces = event.marketplaces || {};
          event.marketplaces.seatgeek = event.marketplaces.seatgeek || {};
          event.marketplaces.seatgeek.url = sg.url;
          if (sg.lowestPrice !== null) event.marketplaces.seatgeek.apiLowestPrice = sg.lowestPrice;
          if (sg.averagePrice !== null) event.marketplaces.seatgeek.apiAveragePrice = sg.averagePrice;
          event.isPlaceholder = false;
          updated += 1;
        }
      } catch (err) {
        console.warn(`[SeatGeek] Skipped ${event.id}: ${err.message}`);
      }
    }
  }

  if (updated > 0) {
    payload.meta = payload.meta || {};
    payload.meta.lastUpdated = toUtcZ(new Date());
    payload.meta.lookaheadDays = lookaheadDays;
    payload.meta.isPlaceholder = false;
    await fs.writeFile(EVENTS_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    console.log(`Updated ${updated} record(s) (${skippedRange} beyond ${lookaheadDays}d window).`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
