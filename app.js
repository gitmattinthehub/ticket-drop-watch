(() => {
  'use strict';

  const STORAGE_KEYS = {
    watchlist: 'tdw_watchlist_v3',
    alerts: 'tdw_alerts_v3',
    collapsed: 'tdw_collapsed_v3',
    customEvents: 'tdw_custom_events_v3',
    compact: 'tdw_compact_v3',
    prefs: 'tdw_appearance_v3',
    sgClientId: 'tdw_sg_client_id_v1'
  };

  const DEFAULT_PREFS = {
    mode: 'dark',
    theme: 'aurora',
    blur: 28,
    mesh: 94,
    alpha: 48,
    anim: 'full',
    haptics: true,
    uiSound: false
  };

  const STATUS_SECTIONS = [
    { key: 'live', label: '🔴 LIVE / TONIGHT', dot: 'live' },
    { key: 'dropping_soon', label: '🔥 DROPPING SOON / HOT', dot: 'dropping_soon' },
    { key: 'presale', label: '⚡ PRESALE', dot: 'presale' },
    { key: 'on_sale', label: '🟢 ON SALE / UPCOMING', dot: 'on_sale' },
    { key: 'watching', label: '👀 WATCHING (TBD)', dot: 'dropping_soon' }
  ];

  const HUB_SECTIONS = [
    { key: 'concerts', label: '🎵 Concerts & Touring Bands', dot: 'presale' },
    { key: 'comedy', label: '😂 Comedy & Stand-Up', dot: 'on_sale' },
    { key: 'podcasts', label: '🎙️ Podcasts & Live Tours', dot: 'presale' },
    { key: 'celtics', label: '☘️ Boston Celtics (TD Garden)', dot: 'on_sale' },
    { key: 'bruins', label: '🐻 Boston Bruins (TD Garden)', dot: 'live' },
    { key: 'other', label: '🏈 Patriots Watch & Local Sports', dot: 'dropping_soon' }
  ];

  const REGION_LABELS = {
    providence: 'Providence, RI',
    worcester: 'Worcester (The Palladium)',
    mansfield: 'Mansfield, MA',
    foxborough: 'Foxborough, MA',
    boston: 'Boston, MA',
    national: 'National / Touring'
  };

  const MARKETPLACES = [
    { id: 'ticketmaster', label: 'Ticketmaster' },
    { id: 'seatgeek', label: 'SeatGeek' },
    { id: 'stubhub', label: 'StubHub' },
    { id: 'vividseats', label: 'Vivid Seats' }
  ];

  // Embedded fallback so opening index.html directly via file:// never shows 0 events.
  // On GitHub Pages (http/https), fetch('./data/events.json') still takes priority.
  const FALLBACK_PAYLOAD = {"schemaVersion": "3.1.0", "meta": {"title": "Ticket Drop Watch v3.1 — Modal Refresh & Scroll-Chaining Guard", "isPlaceholder": true, "region": "RI · MA (Worcester/Mansfield/Foxborough/Boston) · National Touring", "notice": "Event dates, matchups, and venues reflect real 2026–27 announced schedules (including Slipknot's 2027 (sic)est Stadium Tour, Boston/Providence comedy, Xfinity Center, PPAC, The Strand, TD Garden, Fenway Park, and national rock/metal stops). Prices marked Verified From reflect retrieved SeatGeek/Etix starting points; other marketplace tiers (including Vivid Seats) are clearly-labeled Sample Est. until official API keys are plugged in. Click any event tile for full tier breakdown, venue info, and 1-tap marketplace links.", "lastUpdated": "2026-12-20T21:10:00Z", "currency": "USD", "defaultMinSeats": 2, "sources": [{"id": "ticketmaster", "name": "Ticketmaster", "kind": "Primary + Verified Resale"}, {"id": "seatgeek", "name": "SeatGeek", "kind": "Official Partner + Resale"}, {"id": "stubhub", "name": "StubHub", "kind": "Secondary Resale"}, {"id": "vividseats", "name": "Vivid Seats", "kind": "Secondary Resale (Sample Est. — no open public API)"}], "lookaheadDays": 180, "defaultTier": "floor"}, "events": [{"id": "ne-patriots-2027-schedule-drop", "title": "2027 NFL New England Patriots Home Schedule Drop", "subtitle": "Gillette Stadium · Schedule Release Watch (Placeholder)", "category": "NFL", "hub": "other", "region": "foxborough", "venue": "Gillette Stadium", "city": "Foxborough, MA", "eventDate": "2027-09-12T17:00:00Z", "eventDateLabel": "Fall 2027 (TBD)", "dropDate": "2027-05-14T00:00:00Z", "status": "dropping_soon", "priorityScore": 99, "preferredTier": "100", "accentColor": "#C60C30", "priceSource": "sample", "tags": ["2027 Watch", "Lower Bowl", "2+ Seats"], "notes": "Placeholder watch for next season's Patriots schedule release. Update dropDate and prices when the NFL drops the 2027 schedule.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/new-england-patriots-tickets/artist/805980", "estFeePct": 0.18, "tiers": {"100": {"low": 245, "avg": 335, "allInLow": 289, "availableSeats": 6}, "200": {"low": 195, "avg": 255, "allInLow": 230, "availableSeats": 4}, "300": {"low": 125, "avg": 170, "allInLow": 148, "availableSeats": 8}, "floor": {"low": 363, "avg": 496, "allInLow": 428, "availableSeats": 6, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/new-england-patriots-tickets", "estFeePct": 0.19, "tiers": {"100": {"low": 238, "avg": 328, "allInLow": 283, "availableSeats": 4}, "200": {"low": 190, "avg": 248, "allInLow": 226, "availableSeats": 4}, "300": {"low": 119, "avg": 162, "allInLow": 142, "availableSeats": 6}, "floor": {"low": 352, "avg": 485, "allInLow": 419, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/new-england-patriots-tickets/performer/3196/", "estFeePct": 0.21, "tiers": {"100": {"low": 252, "avg": 349, "allInLow": 305, "availableSeats": 2}, "200": {"low": 202, "avg": 266, "allInLow": 244, "availableSeats": 4}, "300": {"low": 128, "avg": 175, "allInLow": 155, "availableSeats": 6}, "floor": {"low": 373, "avg": 517, "allInLow": 451, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=2027+NFL+New+England+Patriots+Home+Schedule+Drop", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 244, "avg": 339, "allInLow": 298, "availableSeats": 2}, "200": {"low": 196, "avg": 258, "allInLow": 239, "availableSeats": 4}, "300": {"low": 124, "avg": 170, "allInLow": 151, "availableSeats": 6}, "floor": {"low": 361, "avg": 502, "allInLow": 440, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Field / Club Lower", "driveFromJohnston": "~42 min from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "2027 NFL New England Patriots Home Schedule Drop", "venueUrl": "https://www.gillettestadium.com/upcoming-events/", "parkingTransitTip": "I-95/Rt 1 from Johnston (~42 min); Event Rail from Providence/Boston or prepaid lots", "bagPolicy": "Strict NFL clear-bag policy (12\"×6\"×12\" clear bag or small clutch)", "parkingPriceEst": "$40–$60 (general/prepaid est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Gillette+Stadium+Foxborough%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Gillette+Stadium+Foxborough%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Gillette+Stadium+Foxborough%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Gillette+Stadium+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "celtics-pistons-2026-12-20", "title": "Boston Celtics vs. Detroit Pistons", "subtitle": "Home Game · SeatGeek From $79", "category": "NBA", "hub": "celtics", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2026-12-21T01:00:00Z", "eventDateLabel": "Sun, Dec 20 · 8:00 PM", "dropDate": "2026-10-01T14:00:00Z", "status": "live", "priorityScore": 92, "preferredTier": "100", "accentColor": "#008348", "priceSource": "verified-partial", "tags": ["TD Garden", "Tonight", "From $79 SG"], "notes": "Verified game & SeatGeek get-in ($79). Lower bowl / club / other marketplaces are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-celtics-tickets/artist/805903?home_away=home", "estFeePct": 0.18, "tiers": {"100": {"low": 175, "avg": 245, "allInLow": 207, "availableSeats": 4}, "200": {"low": 132, "avg": 182, "allInLow": 156, "availableSeats": 4}, "300": {"low": 82, "avg": 112, "allInLow": 97, "availableSeats": 6}, "floor": {"low": 289, "avg": 404, "allInLow": 341, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-celtics-tickets/schedule?schedules=home", "estFeePct": 0.18, "tiers": {"100": {"low": 168, "avg": 236, "allInLow": 198, "availableSeats": 4}, "200": {"low": 126, "avg": 174, "allInLow": 149, "availableSeats": 2}, "300": {"low": 79, "avg": 106, "allInLow": 93, "availableSeats": 6}, "floor": {"low": 277, "avg": 389, "allInLow": 327, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-celtics-tickets/performer/203/", "estFeePct": 0.21, "tiers": {"100": {"low": 181, "avg": 254, "allInLow": 219, "availableSeats": 2}, "200": {"low": 138, "avg": 189, "allInLow": 167, "availableSeats": 4}, "300": {"low": 85, "avg": 118, "allInLow": 103, "availableSeats": 6}, "floor": {"low": 299, "avg": 419, "allInLow": 362, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Celtics+vs.+Detroit+Pistons", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 181, "avg": 254, "allInLow": 221, "availableSeats": 2}, "200": {"low": 138, "avg": 189, "allInLow": 168, "availableSeats": 4}, "300": {"low": 85, "avg": 118, "allInLow": 104, "availableSeats": 6}, "floor": {"low": 299, "avg": 419, "allInLow": 365, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Courtside / Floor", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Celtics", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "celtics-heat-2026-12-25", "title": "Boston Celtics vs. Miami Heat", "subtitle": "Christmas Day Matinee · SeatGeek From $171", "category": "NBA", "hub": "celtics", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2026-12-25T19:30:00Z", "eventDateLabel": "Fri, Dec 25 · 2:30 PM", "dropDate": "2026-10-01T14:00:00Z", "status": "on_sale", "priorityScore": 91, "preferredTier": "100", "accentColor": "#008348", "priceSource": "verified-partial", "tags": ["TD Garden", "Christmas", "From $171 SG"], "notes": "Verified Christmas Day matchup & SeatGeek get-in ($171). Tier breakdowns are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-celtics-tickets/artist/805903?home_away=home", "estFeePct": 0.18, "tiers": {"100": {"low": 345, "avg": 460, "allInLow": 407, "availableSeats": 4}, "200": {"low": 262, "avg": 340, "allInLow": 309, "availableSeats": 2}, "300": {"low": 179, "avg": 235, "allInLow": 211, "availableSeats": 6}, "floor": {"low": 569, "avg": 759, "allInLow": 671, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-celtics-tickets/schedule?schedules=home", "estFeePct": 0.18, "tiers": {"100": {"low": 332, "avg": 445, "allInLow": 392, "availableSeats": 2}, "200": {"low": 254, "avg": 328, "allInLow": 300, "availableSeats": 4}, "300": {"low": 171, "avg": 225, "allInLow": 202, "availableSeats": 4}, "floor": {"low": 548, "avg": 734, "allInLow": 647, "availableSeats": 2, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-celtics-tickets/performer/203/", "estFeePct": 0.21, "tiers": {"100": {"low": 358, "avg": 478, "allInLow": 433, "availableSeats": 4}, "200": {"low": 270, "avg": 352, "allInLow": 327, "availableSeats": 2}, "300": {"low": 184, "avg": 244, "allInLow": 223, "availableSeats": 6}, "floor": {"low": 591, "avg": 789, "allInLow": 715, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Celtics+vs.+Miami+Heat", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 369, "avg": 492, "allInLow": 450, "availableSeats": 4}, "200": {"low": 278, "avg": 363, "allInLow": 339, "availableSeats": 2}, "300": {"low": 190, "avg": 251, "allInLow": 232, "availableSeats": 6}, "floor": {"low": 609, "avg": 812, "allInLow": 743, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Courtside / Floor", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Celtics", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "celtics-knicks-2027-01-13", "title": "Boston Celtics vs. New York Knicks", "subtitle": "Prime Rivalry · SeatGeek From $176", "category": "NBA", "hub": "celtics", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2027-01-14T00:00:00Z", "eventDateLabel": "Wed, Jan 13, 2027 · 7:00 PM", "dropDate": "2026-10-01T14:00:00Z", "status": "on_sale", "priorityScore": 90, "preferredTier": "100", "accentColor": "#008348", "priceSource": "verified-partial", "tags": ["TD Garden", "Rivalry", "From $176 SG"], "notes": "Verified Celtics vs. Knicks game & SeatGeek get-in ($176). Other tiers/sites are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-celtics-tickets/artist/805903?home_away=home", "estFeePct": 0.18, "tiers": {"100": {"low": 358, "avg": 475, "allInLow": 422, "availableSeats": 4}, "200": {"low": 274, "avg": 358, "allInLow": 323, "availableSeats": 4}, "300": {"low": 184, "avg": 242, "allInLow": 217, "availableSeats": 6}, "floor": {"low": 591, "avg": 784, "allInLow": 697, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-celtics-tickets/schedule?schedules=home", "estFeePct": 0.18, "tiers": {"100": {"low": 348, "avg": 462, "allInLow": 411, "availableSeats": 4}, "200": {"low": 265, "avg": 348, "allInLow": 313, "availableSeats": 2}, "300": {"low": 176, "avg": 234, "allInLow": 208, "availableSeats": 6}, "floor": {"low": 574, "avg": 762, "allInLow": 677, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-celtics-tickets/performer/203/", "estFeePct": 0.21, "tiers": {"100": {"low": 369, "avg": 492, "allInLow": 446, "availableSeats": 2}, "200": {"low": 282, "avg": 369, "allInLow": 341, "availableSeats": 4}, "300": {"low": 189, "avg": 250, "allInLow": 229, "availableSeats": 4}, "floor": {"low": 609, "avg": 812, "allInLow": 737, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Celtics+vs.+New+York+Knicks", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 362, "avg": 482, "allInLow": 442, "availableSeats": 2}, "200": {"low": 276, "avg": 362, "allInLow": 337, "availableSeats": 4}, "300": {"low": 185, "avg": 245, "allInLow": 226, "availableSeats": 4}, "floor": {"low": 597, "avg": 795, "allInLow": 728, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Courtside / Floor", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Celtics", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "celtics-pacers-2027-01-20", "title": "Boston Celtics vs. Indiana Pacers", "subtitle": "Value Home Game · SeatGeek From $78", "category": "NBA", "hub": "celtics", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2027-01-21T00:30:00Z", "eventDateLabel": "Wed, Jan 20, 2027 · 7:30 PM", "dropDate": "2026-10-01T14:00:00Z", "status": "on_sale", "priorityScore": 84, "preferredTier": "100", "accentColor": "#008348", "priceSource": "verified-partial", "tags": ["TD Garden", "Value Pick", "From $78 SG"], "notes": "Verified TD Garden matchup & SeatGeek get-in ($78). Tier breakdowns are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.tdgarden.com/events/detail/celtics-vs-pacers-26-27", "estFeePct": 0.18, "tiers": {"100": {"low": 162, "avg": 228, "allInLow": 191, "availableSeats": 4}, "200": {"low": 124, "avg": 172, "allInLow": 146, "availableSeats": 4}, "300": {"low": 82, "avg": 106, "allInLow": 97, "availableSeats": 8}, "floor": {"low": 267, "avg": 376, "allInLow": 315, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-celtics-tickets/schedule?schedules=home", "estFeePct": 0.18, "tiers": {"100": {"low": 156, "avg": 219, "allInLow": 184, "availableSeats": 4}, "200": {"low": 119, "avg": 165, "allInLow": 140, "availableSeats": 2}, "300": {"low": 78, "avg": 102, "allInLow": 92, "availableSeats": 6}, "floor": {"low": 257, "avg": 361, "allInLow": 303, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-celtics-tickets/performer/203/", "estFeePct": 0.21, "tiers": {"100": {"low": 168, "avg": 236, "allInLow": 203, "availableSeats": 2}, "200": {"low": 128, "avg": 178, "allInLow": 155, "availableSeats": 4}, "300": {"low": 84, "avg": 110, "allInLow": 102, "availableSeats": 6}, "floor": {"low": 277, "avg": 389, "allInLow": 335, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Celtics+vs.+Indiana+Pacers", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 170, "avg": 238, "allInLow": 207, "availableSeats": 2}, "200": {"low": 129, "avg": 180, "allInLow": 157, "availableSeats": 4}, "300": {"low": 85, "avg": 111, "allInLow": 104, "availableSeats": 6}, "floor": {"low": 280, "avg": 393, "allInLow": 342, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Courtside / Floor", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Celtics", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "celtics-raptors-2027-01-25", "title": "Boston Celtics vs. Toronto Raptors", "subtitle": "Monday Night Home Game · SeatGeek From $75", "category": "NBA", "hub": "celtics", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2027-01-26T00:00:00Z", "eventDateLabel": "Mon, Jan 25, 2027 · 7:00 PM", "dropDate": "2026-10-01T14:00:00Z", "status": "on_sale", "priorityScore": 80, "preferredTier": "100", "accentColor": "#008348", "priceSource": "verified-partial", "tags": ["TD Garden", "Lowest Celtics", "From $75 SG"], "notes": "Verified game & SeatGeek get-in ($75). Tier breakdowns are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-celtics-tickets/artist/805903?home_away=home", "estFeePct": 0.18, "tiers": {"100": {"low": 154, "avg": 212, "allInLow": 182, "availableSeats": 4}, "200": {"low": 118, "avg": 158, "allInLow": 139, "availableSeats": 6}, "300": {"low": 79, "avg": 104, "allInLow": 93, "availableSeats": 8}, "floor": {"low": 254, "avg": 350, "allInLow": 300, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-celtics-tickets/schedule?schedules=home", "estFeePct": 0.18, "tiers": {"100": {"low": 148, "avg": 204, "allInLow": 175, "availableSeats": 4}, "200": {"low": 112, "avg": 152, "allInLow": 132, "availableSeats": 4}, "300": {"low": 75, "avg": 99, "allInLow": 89, "availableSeats": 6}, "floor": {"low": 244, "avg": 337, "allInLow": 288, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-celtics-tickets/performer/203/", "estFeePct": 0.21, "tiers": {"100": {"low": 159, "avg": 220, "allInLow": 192, "availableSeats": 2}, "200": {"low": 122, "avg": 165, "allInLow": 148, "availableSeats": 4}, "300": {"low": 82, "avg": 108, "allInLow": 99, "availableSeats": 6}, "floor": {"low": 262, "avg": 363, "allInLow": 317, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Celtics+vs.+Toronto+Raptors", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 165, "avg": 229, "allInLow": 201, "availableSeats": 2}, "200": {"low": 127, "avg": 172, "allInLow": 155, "availableSeats": 4}, "300": {"low": 85, "avg": 112, "allInLow": 104, "availableSeats": 6}, "floor": {"low": 272, "avg": 378, "allInLow": 332, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Courtside / Floor", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Celtics", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "bruins-islanders-2026-12-26", "title": "Boston Bruins vs. New York Islanders", "subtitle": "Saturday Night Home Game · TD Garden", "category": "NHL", "hub": "bruins", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2026-12-27T00:00:00Z", "eventDateLabel": "Sat, Dec 26 · 7:00 PM", "dropDate": "2026-09-20T14:00:00Z", "status": "on_sale", "priorityScore": 88, "preferredTier": "100", "accentColor": "#FFB81C", "priceSource": "sample", "tags": ["TD Garden", "Weekend", "Sample Prices"], "notes": "Verified Bruins home game date/time. Prices shown are sample comparison estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-bruins-tickets/artist/805902", "estFeePct": 0.18, "tiers": {"100": {"low": 198, "avg": 272, "allInLow": 234, "availableSeats": 4}, "200": {"low": 148, "avg": 198, "allInLow": 175, "availableSeats": 4}, "300": {"low": 96, "avg": 134, "allInLow": 113, "availableSeats": 6}, "floor": {"low": 307, "avg": 422, "allInLow": 362, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-bruins-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 192, "avg": 265, "allInLow": 227, "availableSeats": 2}, "200": {"low": 144, "avg": 192, "allInLow": 170, "availableSeats": 4}, "300": {"low": 92, "avg": 128, "allInLow": 109, "availableSeats": 6}, "floor": {"low": 298, "avg": 411, "allInLow": 352, "availableSeats": 2, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-bruins-tickets/performer/204/", "estFeePct": 0.21, "tiers": {"100": {"low": 205, "avg": 284, "allInLow": 248, "availableSeats": 4}, "200": {"low": 154, "avg": 206, "allInLow": 186, "availableSeats": 2}, "300": {"low": 99, "avg": 138, "allInLow": 120, "availableSeats": 4}, "floor": {"low": 318, "avg": 440, "allInLow": 385, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Bruins+vs.+New+York+Islanders", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 203, "avg": 281, "allInLow": 248, "availableSeats": 4}, "200": {"low": 152, "avg": 204, "allInLow": 185, "availableSeats": 2}, "300": {"low": 98, "avg": 137, "allInLow": 120, "availableSeats": 4}, "floor": {"low": 315, "avg": 436, "allInLow": 384, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Glass / Ice-Side", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Bruins", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "bruins-oilers-2026-12-30", "title": "Boston Bruins vs. Edmonton Oilers", "subtitle": "Prime Matchup · TD Garden", "category": "NHL", "hub": "bruins", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2026-12-31T00:30:00Z", "eventDateLabel": "Wed, Dec 30 · 7:30 PM", "dropDate": "2026-09-20T14:00:00Z", "status": "on_sale", "priorityScore": 89, "preferredTier": "100", "accentColor": "#FFB81C", "priceSource": "sample", "tags": ["TD Garden", "Marquee", "Sample Prices"], "notes": "Verified Bruins vs. Oilers home date/time. Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-bruins-tickets/artist/805902", "estFeePct": 0.18, "tiers": {"100": {"low": 212, "avg": 292, "allInLow": 250, "availableSeats": 4}, "200": {"low": 158, "avg": 214, "allInLow": 186, "availableSeats": 4}, "300": {"low": 104, "avg": 146, "allInLow": 123, "availableSeats": 6}, "floor": {"low": 329, "avg": 453, "allInLow": 388, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-bruins-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 204, "avg": 282, "allInLow": 241, "availableSeats": 4}, "200": {"low": 152, "avg": 206, "allInLow": 179, "availableSeats": 2}, "300": {"low": 98, "avg": 139, "allInLow": 116, "availableSeats": 6}, "floor": {"low": 316, "avg": 437, "allInLow": 373, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-bruins-tickets/performer/204/", "estFeePct": 0.21, "tiers": {"100": {"low": 219, "avg": 304, "allInLow": 265, "availableSeats": 2}, "200": {"low": 164, "avg": 222, "allInLow": 198, "availableSeats": 4}, "300": {"low": 109, "avg": 152, "allInLow": 132, "availableSeats": 4}, "floor": {"low": 339, "avg": 471, "allInLow": 410, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Bruins+vs.+Edmonton+Oilers", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 223, "avg": 310, "allInLow": 272, "availableSeats": 2}, "200": {"low": 167, "avg": 226, "allInLow": 204, "availableSeats": 4}, "300": {"low": 111, "avg": 155, "allInLow": 135, "availableSeats": 4}, "floor": {"low": 346, "avg": 480, "allInLow": 422, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Glass / Ice-Side", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Bruins", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "bruins-lightning-2027-01-18", "title": "Boston Bruins vs. Tampa Bay Lightning", "subtitle": "MLK Day Matinee · TD Garden", "category": "NHL", "hub": "bruins", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2027-01-18T18:30:00Z", "eventDateLabel": "Mon, Jan 18, 2027 · 1:30 PM", "dropDate": "2026-09-20T14:00:00Z", "status": "on_sale", "priorityScore": 85, "preferredTier": "100", "accentColor": "#FFB81C", "priceSource": "sample", "tags": ["TD Garden", "Matinee", "Sample Prices"], "notes": "Verified Bruins MLK Day matinee date/time. Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-bruins-tickets/artist/805902", "estFeePct": 0.18, "tiers": {"100": {"low": 182, "avg": 252, "allInLow": 215, "availableSeats": 4}, "200": {"low": 136, "avg": 184, "allInLow": 160, "availableSeats": 6}, "300": {"low": 88, "avg": 122, "allInLow": 104, "availableSeats": 6}, "floor": {"low": 282, "avg": 391, "allInLow": 333, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-bruins-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 176, "avg": 244, "allInLow": 208, "availableSeats": 4}, "200": {"low": 131, "avg": 178, "allInLow": 155, "availableSeats": 4}, "300": {"low": 84, "avg": 116, "allInLow": 99, "availableSeats": 6}, "floor": {"low": 273, "avg": 378, "allInLow": 322, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-bruins-tickets/performer/204/", "estFeePct": 0.21, "tiers": {"100": {"low": 189, "avg": 262, "allInLow": 229, "availableSeats": 2}, "200": {"low": 141, "avg": 192, "allInLow": 171, "availableSeats": 4}, "300": {"low": 91, "avg": 126, "allInLow": 110, "availableSeats": 4}, "floor": {"low": 293, "avg": 406, "allInLow": 355, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Bruins+vs.+Tampa+Bay+Lightning", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 183, "avg": 254, "allInLow": 223, "availableSeats": 2}, "200": {"low": 137, "avg": 186, "allInLow": 167, "availableSeats": 4}, "300": {"low": 88, "avg": 122, "allInLow": 107, "availableSeats": 4}, "floor": {"low": 284, "avg": 394, "allInLow": 346, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Glass / Ice-Side", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Bruins", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "bruins-leafs-2027-01-30", "title": "Boston Bruins vs. Toronto Maple Leafs", "subtitle": "Original Six Rivalry · Saturday Night", "category": "NHL", "hub": "bruins", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2027-01-31T00:00:00Z", "eventDateLabel": "Sat, Jan 30, 2027 · 7:00 PM", "dropDate": "2026-09-20T14:00:00Z", "status": "on_sale", "priorityScore": 93, "preferredTier": "100", "accentColor": "#FFB81C", "priceSource": "sample", "tags": ["TD Garden", "Original Six", "Sample Prices"], "notes": "Verified Bruins vs. Leafs home game date/time. Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-bruins-tickets/artist/805902", "estFeePct": 0.18, "tiers": {"100": {"low": 248, "avg": 342, "allInLow": 293, "availableSeats": 4}, "200": {"low": 188, "avg": 258, "allInLow": 222, "availableSeats": 4}, "300": {"low": 128, "avg": 174, "allInLow": 151, "availableSeats": 6}, "floor": {"low": 384, "avg": 530, "allInLow": 453, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-bruins-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 239, "avg": 332, "allInLow": 282, "availableSeats": 2}, "200": {"low": 182, "avg": 248, "allInLow": 215, "availableSeats": 4}, "300": {"low": 122, "avg": 168, "allInLow": 144, "availableSeats": 4}, "floor": {"low": 370, "avg": 515, "allInLow": 437, "availableSeats": 2, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/boston-bruins-tickets/performer/204/", "estFeePct": 0.21, "tiers": {"100": {"low": 258, "avg": 356, "allInLow": 312, "availableSeats": 4}, "200": {"low": 195, "avg": 268, "allInLow": 236, "availableSeats": 2}, "300": {"low": 132, "avg": 182, "allInLow": 160, "availableSeats": 4}, "floor": {"low": 400, "avg": 552, "allInLow": 484, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Bruins+vs.+Toronto+Maple+Leafs", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 258, "avg": 356, "allInLow": 315, "availableSeats": 4}, "200": {"low": 195, "avg": 268, "allInLow": 238, "availableSeats": 2}, "300": {"low": 132, "avg": 182, "allInLow": 161, "availableSeats": 4}, "floor": {"low": 400, "avg": 552, "allInLow": 488, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Glass / Ice-Side", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Boston Bruins", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches (~4\"×6\"×1.5\") only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "magic-of-motown-ppac-2027", "title": "The Magic of Motown", "subtitle": "Saturday Night Concert · PPAC Providence", "category": "Concert", "hub": "concerts", "region": "providence", "venue": "Providence Performing Arts Center", "city": "Providence, RI", "eventDate": "2027-01-17T00:30:00Z", "eventDateLabel": "Sat, Jan 16, 2027", "dropDate": "2026-10-10T15:00:00Z", "status": "on_sale", "priorityScore": 79, "preferredTier": "100", "accentColor": "#ec4899", "priceSource": "sample", "tags": ["Next 30 Days", "Local PVD", "Concert"], "notes": "Verified PPAC concert date (Jan 16, 2027). Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.ppacri.org/events", "estFeePct": 0.15, "tiers": {"100": {"low": 68, "avg": 94, "allInLow": 78, "availableSeats": 4}, "200": {"low": 52, "avg": 74, "allInLow": 60, "availableSeats": 6}, "300": {"low": 38, "avg": 54, "allInLow": 44, "availableSeats": 8}, "floor": {"low": 87, "avg": 120, "allInLow": 100, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/providence-performing-arts-center/tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 72, "avg": 98, "allInLow": 85, "availableSeats": 4}, "200": {"low": 56, "avg": 78, "allInLow": 66, "availableSeats": 4}, "300": {"low": 41, "avg": 58, "allInLow": 48, "availableSeats": 6}, "floor": {"low": 92, "avg": 125, "allInLow": 109, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/", "estFeePct": 0.21, "tiers": {"100": {"low": 75, "avg": 102, "allInLow": 91, "availableSeats": 2}, "200": {"low": 58, "avg": 81, "allInLow": 70, "availableSeats": 4}, "300": {"low": 43, "avg": 60, "allInLow": 52, "availableSeats": 4}, "floor": {"low": 96, "avg": 131, "allInLow": 116, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=The+Magic+of+Motown", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 77, "avg": 105, "allInLow": 94, "availableSeats": 2}, "200": {"low": 60, "avg": 83, "allInLow": 73, "availableSeats": 4}, "300": {"low": 44, "avg": 62, "allInLow": 54, "availableSeats": 4}, "floor": {"low": 99, "avg": 134, "allInLow": 121, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~15 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "The Magic of Motown", "venueUrl": "https://www.ppacri.org/events", "parkingTransitTip": "Weybosset St, downtown PVD (~15 min); nearby garages on Pine/Empire St", "bagPolicy": "Small purses/bags subject to quick search; no large backpacks", "parkingPriceEst": "$12–$25 (nearby garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Providence+Performing+Arts+Center+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Providence+Performing+Arts+Center+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Providence+Performing+Arts+Center+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Providence+Performing+Arts+Center+bag+policy+doors+FAQ", "genre": "hiphop_rnb"}, {"id": "sammy-rae-strand-2027", "title": "Sammy Rae & The Friends — the GET DOWN!", "subtitle": "w/ August Ponthier · Etix GA $45.45 / Mezz $56.55", "category": "Concert", "hub": "concerts", "region": "providence", "venue": "The Strand Ballroom", "city": "Providence, RI", "eventDate": "2027-02-24T01:00:00Z", "eventDateLabel": "Tue, Feb 23, 2027 · 8:00 PM", "dropDate": "2026-11-20T15:00:00Z", "status": "on_sale", "priorityScore": 83, "preferredTier": "100", "accentColor": "#06b6d4", "priceSource": "verified-partial", "tags": ["Local PVD", "Etix Face $45.45", "All Ages"], "notes": "Verified Etix face prices: GA Floor $45.45, Mezzanine $56.55. Resale sites are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.etix.com/ticket/v/2912/the-strand-theatre", "estFeePct": 0.12, "tiers": {"100": {"low": 45, "avg": 45, "allInLow": 51, "availableSeats": 8}, "200": {"low": 57, "avg": 57, "allInLow": 63, "availableSeats": 6}, "300": {"low": 45, "avg": 45, "allInLow": 51, "availableSeats": 8}, "floor": {"low": 58, "avg": 73, "allInLow": 65, "availableSeats": 6, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/", "estFeePct": 0.18, "tiers": {"100": {"low": 56, "avg": 69, "allInLow": 66, "availableSeats": 4}, "200": {"low": 68, "avg": 82, "allInLow": 80, "availableSeats": 2}, "300": {"low": 54, "avg": 66, "allInLow": 64, "availableSeats": 4}, "floor": {"low": 72, "avg": 88, "allInLow": 85, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/", "estFeePct": 0.21, "tiers": {"100": {"low": 59, "avg": 74, "allInLow": 71, "availableSeats": 4}, "200": {"low": 71, "avg": 88, "allInLow": 86, "availableSeats": 2}, "300": {"low": 57, "avg": 70, "allInLow": 69, "availableSeats": 4}, "floor": {"low": 76, "avg": 95, "allInLow": 92, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Sammy+Rae+%26+The+Friends+%E2%80%94+the+GET+DOWN%21", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 58, "avg": 73, "allInLow": 71, "availableSeats": 4}, "200": {"low": 70, "avg": 86, "allInLow": 85, "availableSeats": 2}, "300": {"low": 56, "avg": 69, "allInLow": 68, "availableSeats": 4}, "floor": {"low": 74, "avg": 93, "allInLow": 90, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~15 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "All Ages", "artistName": "Sammy Rae & The Friends", "venueUrl": "https://thestrandri.com/events/", "parkingTransitTip": "Downtown Providence (~15 min from Johnston); street parking & nearby Empire/Convention garages", "bagPolicy": "Standard venue bag check; small bags preferred", "parkingPriceEst": "$10–$25 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Strand+Ballroom+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Strand+Ballroom+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Strand+Ballroom+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Strand+Ballroom+bag+policy+doors+FAQ", "genre": "pop_indie"}, {"id": "blackberry-smoke-strand-2027", "title": "Blackberry Smoke: All Over The Road Tour 2027", "subtitle": "All Ages · Doors 7:00 PM / Show 8:00 PM", "category": "Concert", "hub": "concerts", "region": "providence", "venue": "The Strand Ballroom", "city": "Providence, RI", "eventDate": "2027-03-14T00:00:00Z", "eventDateLabel": "Sat, Mar 13, 2027 · 8:00 PM", "dropDate": "2026-12-20T18:00:00Z", "status": "live", "priorityScore": 86, "preferredTier": "100", "accentColor": "#f97316", "priceSource": "sample", "tags": ["Local PVD", "Rock", "VIP Available"], "notes": "Verified event at The Strand Ballroom in Providence. Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://thestrandri.com/event/blackberry-smoke-all-over-the-road-tour-2027/the-strand/", "estFeePct": 0.16, "tiers": {"100": {"low": 46, "avg": 59, "allInLow": 53, "availableSeats": 6}, "200": {"low": 61, "avg": 78, "allInLow": 71, "availableSeats": 4}, "300": {"low": 42, "avg": 54, "allInLow": 49, "availableSeats": 6}, "floor": {"low": 59, "avg": 76, "allInLow": 68, "availableSeats": 6, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/blackberry-smoke-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 49, "avg": 63, "allInLow": 58, "availableSeats": 4}, "200": {"low": 65, "avg": 82, "allInLow": 77, "availableSeats": 2}, "300": {"low": 44, "avg": 56, "allInLow": 52, "availableSeats": 4}, "floor": {"low": 63, "avg": 81, "allInLow": 74, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/blackberry-smoke-tickets/", "estFeePct": 0.21, "tiers": {"100": {"low": 51, "avg": 67, "allInLow": 62, "availableSeats": 4}, "200": {"low": 68, "avg": 85, "allInLow": 82, "availableSeats": 2}, "300": {"low": 46, "avg": 59, "allInLow": 56, "availableSeats": 4}, "floor": {"low": 65, "avg": 86, "allInLow": 79, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Blackberry+Smoke%3A+All+Over+The+Road+Tour+2027", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 52, "avg": 68, "allInLow": 63, "availableSeats": 4}, "200": {"low": 69, "avg": 86, "allInLow": 84, "availableSeats": 2}, "300": {"low": 46, "avg": 60, "allInLow": 56, "availableSeats": 4}, "floor": {"low": 67, "avg": 87, "allInLow": 82, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~15 min from Johnston, RI", "doorsTime": "7:00 PM doors", "agePolicy": "Check venue age policy", "artistName": "Blackberry Smoke", "venueUrl": "https://thestrandri.com/events/", "parkingTransitTip": "Downtown Providence (~15 min from Johnston); street parking & nearby Empire/Convention garages", "bagPolicy": "Standard venue bag check; small bags preferred", "parkingPriceEst": "$10–$25 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Strand+Ballroom+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Strand+Ballroom+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Strand+Ballroom+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Strand+Ballroom+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "passion-pit-strand-2027", "title": "Passion Pit — Spring Tour 2027", "subtitle": "Just Announced · Doors 7:00 PM / Show 8:00 PM", "category": "Concert", "hub": "concerts", "region": "providence", "venue": "The Strand Ballroom", "city": "Providence, RI", "eventDate": "2027-03-28T00:00:00Z", "eventDateLabel": "Sat, Mar 27, 2027 · 8:00 PM", "dropDate": "2026-12-22T15:00:00Z", "status": "dropping_soon", "priorityScore": 95, "preferredTier": "100", "accentColor": "#ec4899", "priceSource": "sample", "tags": ["Local PVD", "Just Announced", "All Ages"], "notes": "Verified newly announced date at The Strand Ballroom. Prices are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.etix.com/ticket/v/2912/the-strand-theatre", "estFeePct": 0.16, "tiers": {"100": {"low": 49, "avg": 64, "allInLow": 57, "availableSeats": 6}, "200": {"low": 62, "avg": 79, "allInLow": 72, "availableSeats": 4}, "300": {"low": 44, "avg": 58, "allInLow": 51, "availableSeats": 6}, "floor": {"low": 63, "avg": 82, "allInLow": 73, "availableSeats": 6, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/", "estFeePct": 0.18, "tiers": {"100": {"low": 52, "avg": 68, "allInLow": 61, "availableSeats": 4}, "200": {"low": 66, "avg": 82, "allInLow": 78, "availableSeats": 2}, "300": {"low": 47, "avg": 60, "allInLow": 55, "availableSeats": 4}, "floor": {"low": 67, "avg": 87, "allInLow": 79, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/", "estFeePct": 0.21, "tiers": {"100": {"low": 54, "avg": 72, "allInLow": 65, "availableSeats": 4}, "200": {"low": 69, "avg": 86, "allInLow": 83, "availableSeats": 2}, "300": {"low": 48, "avg": 62, "allInLow": 58, "availableSeats": 4}, "floor": {"low": 69, "avg": 92, "allInLow": 83, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Passion+Pit+%E2%80%94+Spring+Tour+2027", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 56, "avg": 75, "allInLow": 68, "availableSeats": 4}, "200": {"low": 72, "avg": 89, "allInLow": 88, "availableSeats": 2}, "300": {"low": 50, "avg": 64, "allInLow": 61, "availableSeats": 4}, "floor": {"low": 72, "avg": 96, "allInLow": 88, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~15 min from Johnston, RI", "doorsTime": "7:00 PM doors", "agePolicy": "All Ages", "artistName": "Passion Pit", "venueUrl": "https://thestrandri.com/events/", "parkingTransitTip": "Downtown Providence (~15 min from Johnston); street parking & nearby Empire/Convention garages", "bagPolicy": "Standard venue bag check; small bags preferred", "parkingPriceEst": "$10–$25 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Strand+Ballroom+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Strand+Ballroom+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Strand+Ballroom+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Strand+Ballroom+bag+policy+doors+FAQ", "genre": "edm_alt"}, {"id": "notebook-ppac-2027", "title": "The Notebook — The Musical", "subtitle": "Broadway Series · SeatGeek From $121", "category": "Concert", "hub": "concerts", "region": "providence", "venue": "Providence Performing Arts Center", "city": "Providence, RI", "eventDate": "2027-02-13T00:30:00Z", "eventDateLabel": "Feb 9–14, 2027 · 7:30 PM", "dropDate": "2026-10-01T15:00:00Z", "status": "on_sale", "priorityScore": 77, "preferredTier": "100", "accentColor": "#e879f9", "priceSource": "verified-partial", "tags": ["Local PVD", "PPAC", "From $121 SG"], "notes": "Verified PPAC run & SeatGeek starting price ($121 Fri / $135 other nights). Other tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ppacri.org/events-tickets/2026-2027-season", "estFeePct": 0.16, "tiers": {"100": {"low": 129, "avg": 175, "allInLow": 150, "availableSeats": 4}, "200": {"low": 98, "avg": 132, "allInLow": 114, "availableSeats": 6}, "300": {"low": 72, "avg": 96, "allInLow": 84, "availableSeats": 6}, "floor": {"low": 165, "avg": 224, "allInLow": 191, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/providence-performing-arts-center/tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 135, "avg": 182, "allInLow": 159, "availableSeats": 4}, "200": {"low": 121, "avg": 148, "allInLow": 143, "availableSeats": 4}, "300": {"low": 121, "avg": 135, "allInLow": 143, "availableSeats": 6}, "floor": {"low": 173, "avg": 233, "allInLow": 204, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/", "estFeePct": 0.21, "tiers": {"100": {"low": 138, "avg": 188, "allInLow": 167, "availableSeats": 2}, "200": {"low": 112, "avg": 150, "allInLow": 136, "availableSeats": 4}, "300": {"low": 88, "avg": 115, "allInLow": 106, "availableSeats": 4}, "floor": {"low": 177, "avg": 241, "allInLow": 214, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=The+Notebook+%E2%80%94+The+Musical", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 137, "avg": 186, "allInLow": 167, "availableSeats": 2}, "200": {"low": 111, "avg": 148, "allInLow": 135, "availableSeats": 4}, "300": {"low": 87, "avg": 114, "allInLow": 106, "availableSeats": 4}, "floor": {"low": 175, "avg": 238, "allInLow": 214, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~15 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "The Notebook", "venueUrl": "https://www.ppacri.org/events", "parkingTransitTip": "Weybosset St, downtown PVD (~15 min); nearby garages on Pine/Empire St", "bagPolicy": "Small purses/bags subject to quick search; no large backpacks", "parkingPriceEst": "$12–$25 (nearby garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Providence+Performing+Arts+Center+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Providence+Performing+Arts+Center+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Providence+Performing+Arts+Center+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Providence+Performing+Arts+Center+bag+policy+doors+FAQ", "genre": "pop_indie"}, {"id": "noah-kahan-fenway-2027", "title": "Noah Kahan: The Last Of The Bugs World Tour", "subtitle": "6-Night Fenway Run (May 29–30, Jun 1–2, Jun 21–22)", "category": "Concert", "hub": "concerts", "region": "boston", "venue": "Fenway Park", "city": "Boston, MA", "eventDate": "2027-05-29T22:00:00Z", "eventDateLabel": "Sat, May 29, 2027 · 6:00 PM", "dropDate": "2026-12-21T15:00:00Z", "status": "presale", "priorityScore": 94, "preferredTier": "100", "accentColor": "#10b981", "priceSource": "sample", "tags": ["Fenway", "6 Nights", "High Demand"], "notes": "Verified Nucar Fenway Concert Series dates. Prices shown are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.mlb.com/redsox/tickets/concerts", "estFeePct": 0.19, "tiers": {"100": {"low": 189, "avg": 265, "allInLow": 225, "availableSeats": 4}, "200": {"low": 142, "avg": 195, "allInLow": 169, "availableSeats": 4}, "300": {"low": 98, "avg": 135, "allInLow": 117, "availableSeats": 6}, "floor": {"low": 242, "avg": 339, "allInLow": 288, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/noah-kahan-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 184, "avg": 258, "allInLow": 217, "availableSeats": 2}, "200": {"low": 138, "avg": 188, "allInLow": 163, "availableSeats": 4}, "300": {"low": 95, "avg": 129, "allInLow": 112, "availableSeats": 4}, "floor": {"low": 236, "avg": 330, "allInLow": 278, "availableSeats": 2, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/noah-kahan-tickets/", "estFeePct": 0.21, "tiers": {"100": {"low": 195, "avg": 274, "allInLow": 236, "availableSeats": 4}, "200": {"low": 146, "avg": 202, "allInLow": 177, "availableSeats": 2}, "300": {"low": 102, "avg": 141, "allInLow": 123, "availableSeats": 4}, "floor": {"low": 250, "avg": 351, "allInLow": 302, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Noah+Kahan%3A+The+Last+Of+The+Bugs+World+Tour", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 199, "avg": 279, "allInLow": 243, "availableSeats": 4}, "200": {"low": 149, "avg": 206, "allInLow": 182, "availableSeats": 2}, "300": {"low": 104, "avg": 144, "allInLow": 127, "availableSeats": 4}, "floor": {"low": 255, "avg": 357, "allInLow": 311, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Noah Kahan", "venueUrl": "https://www.mlb.com/redsox/tickets/concerts", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Commuter Rail to Lansdowne; nearby garages fill early", "bagPolicy": "Single-compartment bags up to 12\"×12\"×6\"; no backpacks", "parkingPriceEst": "$45–$75 (event garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Fenway+Park+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Fenway+Park+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Fenway+Park+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Fenway+Park+bag+policy+doors+FAQ", "genre": "pop_indie"}, {"id": "stick-figure-xfinity-2027", "title": "Stick Figure — Enjoy the Ride Tour", "subtitle": "w/ The Elovaters & Harry Mack · Xfinity Center", "category": "Concert", "hub": "concerts", "region": "mansfield", "venue": "Xfinity Center", "city": "Mansfield, MA", "eventDate": "2027-06-18T22:30:00Z", "eventDateLabel": "Fri, Jun 18, 2027 · 6:30 PM", "dropDate": "2026-12-23T15:00:00Z", "status": "dropping_soon", "priorityScore": 84, "preferredTier": "100", "accentColor": "#22c55e", "priceSource": "sample", "tags": ["Mansfield", "Amphitheater", "Summer"], "notes": "Verified Xfinity Center 2027 date/time. Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "estFeePct": 0.18, "tiers": {"100": {"low": 108, "avg": 148, "allInLow": 127, "availableSeats": 4}, "200": {"low": 74, "avg": 99, "allInLow": 87, "availableSeats": 6}, "300": {"low": 44, "avg": 58, "allInLow": 52, "availableSeats": 10}, "floor": {"low": 138, "avg": 189, "allInLow": 163, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/stick-figure-tickets", "estFeePct": 0.19, "tiers": {"100": {"low": 104, "avg": 142, "allInLow": 124, "availableSeats": 4}, "200": {"low": 71, "avg": 95, "allInLow": 84, "availableSeats": 4}, "300": {"low": 41, "avg": 54, "allInLow": 49, "availableSeats": 8}, "floor": {"low": 133, "avg": 182, "allInLow": 158, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/stick-figure-tickets/", "estFeePct": 0.21, "tiers": {"100": {"low": 112, "avg": 154, "allInLow": 136, "availableSeats": 2}, "200": {"low": 78, "avg": 104, "allInLow": 94, "availableSeats": 4}, "300": {"low": 46, "avg": 61, "allInLow": 56, "availableSeats": 6}, "floor": {"low": 143, "avg": 197, "allInLow": 173, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Stick+Figure+%E2%80%94+Enjoy+the+Ride+Tour", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 109, "avg": 149, "allInLow": 133, "availableSeats": 2}, "200": {"low": 76, "avg": 101, "allInLow": 93, "availableSeats": 4}, "300": {"low": 45, "avg": 59, "allInLow": 55, "availableSeats": 6}, "floor": {"low": 140, "avg": 191, "allInLow": 171, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~40 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Stick Figure", "venueUrl": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "parkingTransitTip": "I-95 N → I-495 S (~40 min from Johnston); prepaid VIP/Premier lots exit much faster", "bagPolicy": "Clear bags up to 12\"×6\"×12\" or small clutch (6\"×9\")", "parkingPriceEst": "$20–$45 (general / VIP lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Xfinity+Center+Mansfield%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Xfinity+Center+bag+policy+doors+FAQ", "genre": "pop_indie"}, {"id": "matchbox-twenty-xfinity-2027", "title": "Matchbox Twenty — 30", "subtitle": "w/ David Gray · Xfinity Center Mansfield", "category": "Concert", "hub": "concerts", "region": "mansfield", "venue": "Xfinity Center", "city": "Mansfield, MA", "eventDate": "2027-07-10T23:30:00Z", "eventDateLabel": "Sat, Jul 10, 2027 · 7:30 PM", "dropDate": "2026-12-15T15:00:00Z", "status": "on_sale", "priorityScore": 81, "preferredTier": "100", "accentColor": "#38bdf8", "priceSource": "sample", "tags": ["Mansfield", "Saturday", "Sample Prices"], "notes": "Verified Xfinity Center 2027 date/time. Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "estFeePct": 0.18, "tiers": {"100": {"low": 116, "avg": 162, "allInLow": 137, "availableSeats": 4}, "200": {"low": 78, "avg": 108, "allInLow": 92, "availableSeats": 6}, "300": {"low": 46, "avg": 62, "allInLow": 54, "availableSeats": 10}, "floor": {"low": 148, "avg": 207, "allInLow": 175, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/matchbox-twenty-tickets", "estFeePct": 0.19, "tiers": {"100": {"low": 112, "avg": 156, "allInLow": 133, "availableSeats": 4}, "200": {"low": 75, "avg": 102, "allInLow": 89, "availableSeats": 4}, "300": {"low": 44, "avg": 59, "allInLow": 52, "availableSeats": 8}, "floor": {"low": 143, "avg": 200, "allInLow": 170, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/matchbox-twenty-tickets/", "estFeePct": 0.21, "tiers": {"100": {"low": 122, "avg": 168, "allInLow": 148, "availableSeats": 2}, "200": {"low": 82, "avg": 112, "allInLow": 99, "availableSeats": 4}, "300": {"low": 49, "avg": 65, "allInLow": 59, "availableSeats": 6}, "floor": {"low": 156, "avg": 215, "allInLow": 189, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Matchbox+Twenty+%E2%80%94+30", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 122, "avg": 168, "allInLow": 149, "availableSeats": 2}, "200": {"low": 82, "avg": 112, "allInLow": 100, "availableSeats": 4}, "300": {"low": 49, "avg": 65, "allInLow": 60, "availableSeats": 6}, "floor": {"low": 156, "avg": 215, "allInLow": 190, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~40 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Matchbox Twenty", "venueUrl": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "parkingTransitTip": "I-95 N → I-495 S (~40 min from Johnston); prepaid VIP/Premier lots exit much faster", "bagPolicy": "Clear bags up to 12\"×6\"×12\" or small clutch (6\"×9\")", "parkingPriceEst": "$20–$45 (general / VIP lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Xfinity+Center+Mansfield%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Xfinity+Center+bag+policy+doors+FAQ", "genre": "pop_indie"}, {"id": "creed-xfinity-2027", "title": "Creed — the ONE tour", "subtitle": "w/ Shinedown & Return to Dust · Xfinity Center", "category": "Concert", "hub": "concerts", "region": "mansfield", "venue": "Xfinity Center", "city": "Mansfield, MA", "eventDate": "2027-07-23T23:00:00Z", "eventDateLabel": "Fri, Jul 23, 2027 · 7:00 PM", "dropDate": "2026-12-10T15:00:00Z", "status": "on_sale", "priorityScore": 82, "preferredTier": "100", "accentColor": "#f59e0b", "priceSource": "sample", "tags": ["Mansfield", "Rock", "Sample Prices"], "notes": "Verified Xfinity Center 2027 lineup & date/time. Comparison prices are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "estFeePct": 0.18, "tiers": {"100": {"low": 124, "avg": 172, "allInLow": 146, "availableSeats": 4}, "200": {"low": 86, "avg": 118, "allInLow": 101, "availableSeats": 6}, "300": {"low": 49, "avg": 66, "allInLow": 58, "availableSeats": 10}, "floor": {"low": 159, "avg": 220, "allInLow": 188, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/creed-tickets", "estFeePct": 0.19, "tiers": {"100": {"low": 119, "avg": 165, "allInLow": 142, "availableSeats": 4}, "200": {"low": 82, "avg": 112, "allInLow": 98, "availableSeats": 4}, "300": {"low": 46, "avg": 62, "allInLow": 55, "availableSeats": 8}, "floor": {"low": 152, "avg": 211, "allInLow": 181, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/creed-tickets/", "estFeePct": 0.21, "tiers": {"100": {"low": 128, "avg": 179, "allInLow": 155, "availableSeats": 2}, "200": {"low": 89, "avg": 124, "allInLow": 108, "availableSeats": 4}, "300": {"low": 51, "avg": 69, "allInLow": 62, "availableSeats": 6}, "floor": {"low": 164, "avg": 229, "allInLow": 198, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Creed+%E2%80%94+the+ONE+tour", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 132, "avg": 184, "allInLow": 161, "availableSeats": 2}, "200": {"low": 92, "avg": 128, "allInLow": 112, "availableSeats": 4}, "300": {"low": 53, "avg": 71, "allInLow": 65, "availableSeats": 6}, "floor": {"low": 169, "avg": 236, "allInLow": 206, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~40 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Creed", "venueUrl": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "parkingTransitTip": "I-95 N → I-495 S (~40 min from Johnston); prepaid VIP/Premier lots exit much faster", "bagPolicy": "Clear bags up to 12\"×6\"×12\" or small clutch (6\"×9\")", "parkingPriceEst": "$20–$45 (general / VIP lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Xfinity+Center+Mansfield%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Xfinity+Center+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "morgan-wallen-gillette-2027", "title": "Morgan Wallen: Last Time I Checked Tour", "subtitle": "Two Nights at Gillette · Fri Jun 25 & Sat Jun 26", "category": "Concert", "hub": "concerts", "region": "foxborough", "venue": "Gillette Stadium", "city": "Foxborough, MA", "eventDate": "2027-06-25T23:00:00Z", "eventDateLabel": "Fri, Jun 25, 2027 · 7:00 PM", "dropDate": "2026-12-21T17:00:00Z", "status": "presale", "priorityScore": 90, "preferredTier": "100", "accentColor": "#8b5cf6", "priceSource": "sample", "tags": ["Gillette", "2 Nights", "Presale"], "notes": "Verified dates at Gillette Stadium. Comparison prices are sample placeholders.", "marketplaces": {"ticketmaster": {"url": "https://www.gillettestadium.com/upcoming-events/special-events-concerts/", "estFeePct": 0.19, "tiers": {"100": {"low": 229, "avg": 318, "allInLow": 273, "availableSeats": 4}, "200": {"low": 178, "avg": 245, "allInLow": 212, "availableSeats": 4}, "300": {"low": 115, "avg": 162, "allInLow": 137, "availableSeats": 6}, "floor": {"low": 293, "avg": 407, "allInLow": 349, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/morgan-wallen-tickets", "estFeePct": 0.19, "tiers": {"100": {"low": 221, "avg": 308, "allInLow": 263, "availableSeats": 2}, "200": {"low": 172, "avg": 236, "allInLow": 205, "availableSeats": 4}, "300": {"low": 112, "avg": 156, "allInLow": 133, "availableSeats": 6}, "floor": {"low": 283, "avg": 394, "allInLow": 337, "availableSeats": 2, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/morgan-wallen-tickets/", "estFeePct": 0.22, "tiers": {"100": {"low": 234, "avg": 329, "allInLow": 285, "availableSeats": 4}, "200": {"low": 184, "avg": 252, "allInLow": 224, "availableSeats": 2}, "300": {"low": 119, "avg": 168, "allInLow": 145, "availableSeats": 4}, "floor": {"low": 300, "avg": 421, "allInLow": 366, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Morgan+Wallen%3A+Last+Time+I+Checked+Tour", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 229, "avg": 322, "allInLow": 279, "availableSeats": 4}, "200": {"low": 180, "avg": 247, "allInLow": 220, "availableSeats": 2}, "300": {"low": 117, "avg": 165, "allInLow": 143, "availableSeats": 4}, "floor": {"low": 293, "avg": 412, "allInLow": 357, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~42 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Morgan Wallen", "venueUrl": "https://www.gillettestadium.com/upcoming-events/", "parkingTransitTip": "I-95/Rt 1 from Johnston (~42 min); Event Rail from Providence/Boston or prepaid lots", "bagPolicy": "Strict NFL clear-bag policy (12\"×6\"×12\" clear bag or small clutch)", "parkingPriceEst": "$40–$60 (general/prepaid est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Gillette+Stadium+Foxborough%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Gillette+Stadium+Foxborough%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Gillette+Stadium+Foxborough%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Gillette+Stadium+bag+policy+doors+FAQ", "genre": "country"}, {"id": "foo-fighters-fenway-2027", "title": "Foo Fighters: TAKE COVER TOUR 2027", "subtitle": "w/ Cage The Elephant & Teen Mortgage", "category": "Concert", "hub": "concerts", "region": "boston", "venue": "Fenway Park", "city": "Boston, MA", "eventDate": "2027-07-27T21:00:00Z", "eventDateLabel": "Tue, Jul 27, 2027 · 5:00 PM", "dropDate": "2026-11-18T15:00:00Z", "status": "on_sale", "priorityScore": 83, "preferredTier": "100", "accentColor": "#ef4444", "priceSource": "sample", "tags": ["Fenway", "Rock", "Sample Prices"], "notes": "Verified Nucar Fenway Concert Series date (Jul 27, 2027, 5:00 PM). Prices are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.livenation.com/event/vv1AvZkpvGkdufiXf/foo-fighters-take-cover-tour-2027", "estFeePct": 0.19, "tiers": {"100": {"low": 154, "avg": 222, "allInLow": 183, "availableSeats": 4}, "200": {"low": 112, "avg": 162, "allInLow": 133, "availableSeats": 6}, "300": {"low": 78, "avg": 110, "allInLow": 93, "availableSeats": 6}, "floor": {"low": 197, "avg": 284, "allInLow": 234, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/foo-fighters-tickets", "estFeePct": 0.19, "tiers": {"100": {"low": 149, "avg": 215, "allInLow": 177, "availableSeats": 2}, "200": {"low": 108, "avg": 156, "allInLow": 129, "availableSeats": 4}, "300": {"low": 74, "avg": 104, "allInLow": 88, "availableSeats": 6}, "floor": {"low": 191, "avg": 275, "allInLow": 227, "availableSeats": 2, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/foo-fighters-tickets/", "estFeePct": 0.21, "tiers": {"100": {"low": 159, "avg": 230, "allInLow": 192, "availableSeats": 4}, "200": {"low": 116, "avg": 168, "allInLow": 140, "availableSeats": 2}, "300": {"low": 81, "avg": 115, "allInLow": 98, "availableSeats": 4}, "floor": {"low": 204, "avg": 294, "allInLow": 247, "availableSeats": 4, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Foo+Fighters%3A+TAKE+COVER+TOUR+2027", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 161, "avg": 232, "allInLow": 196, "availableSeats": 4}, "200": {"low": 117, "avg": 170, "allInLow": 143, "availableSeats": 2}, "300": {"low": 82, "avg": 116, "allInLow": 100, "availableSeats": 4}, "floor": {"low": 206, "avg": 297, "allInLow": 251, "availableSeats": 4, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Foo Fighters", "venueUrl": "https://www.mlb.com/redsox/tickets/concerts", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Commuter Rail to Lansdowne; nearby garages fill early", "bagPolicy": "Single-compartment bags up to 12\"×12\"×6\"; no backpacks", "parkingPriceEst": "$45–$75 (event garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Fenway+Park+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Fenway+Park+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Fenway+Park+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Fenway+Park+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "p-bruins-hartford-jan16-2027", "title": "Providence Bruins vs. Hartford Wolf Pack", "subtitle": "Saturday Night Local Hockey · Amica Mutual Pavilion", "category": "AHL", "hub": "other", "region": "providence", "venue": "Amica Mutual Pavilion", "city": "Providence, RI", "eventDate": "2027-01-17T00:05:00Z", "eventDateLabel": "Sat, Jan 16, 2027", "dropDate": "2026-10-15T15:00:00Z", "status": "on_sale", "priorityScore": 76, "preferredTier": "100", "accentColor": "#facc15", "priceSource": "sample", "tags": ["Local PVD", "Next 30 Days", "Best Value"], "notes": "Verified Amica Mutual Pavilion date. Prices shown are sample comparison estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.amicamutualpavilion.com/events", "estFeePct": 0.16, "tiers": {"100": {"low": 38, "avg": 54, "allInLow": 44, "availableSeats": 6}, "200": {"low": 29, "avg": 41, "allInLow": 34, "availableSeats": 8}, "300": {"low": 21, "avg": 29, "allInLow": 24, "availableSeats": 10}, "floor": {"low": 54, "avg": 77, "allInLow": 63, "availableSeats": 6, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/providence-bruins-tickets", "estFeePct": 0.17, "tiers": {"100": {"low": 36, "avg": 51, "allInLow": 42, "availableSeats": 4}, "200": {"low": 28, "avg": 39, "allInLow": 33, "availableSeats": 6}, "300": {"low": 20, "avg": 27, "allInLow": 23, "availableSeats": 6}, "floor": {"low": 51, "avg": 72, "allInLow": 60, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/providence-bruins-tickets/performer/14636/", "estFeePct": 0.2, "tiers": {"100": {"low": 41, "avg": 57, "allInLow": 49, "availableSeats": 2}, "200": {"low": 31, "avg": 43, "allInLow": 37, "availableSeats": 4}, "300": {"low": 22, "avg": 31, "allInLow": 26, "availableSeats": 4}, "floor": {"low": 58, "avg": 81, "allInLow": 70, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Providence+Bruins+vs.+Hartford+Wolf+Pack", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 43, "avg": 59, "allInLow": 52, "availableSeats": 2}, "200": {"low": 32, "avg": 45, "allInLow": 39, "availableSeats": 4}, "300": {"low": 23, "avg": 33, "allInLow": 28, "availableSeats": 4}, "floor": {"low": 61, "avg": 84, "allInLow": 74, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Glass / Lower Bowl", "driveFromJohnston": "~15 min from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "artistName": "Providence Bruins", "venueUrl": "https://www.amicamutualpavilion.com/events", "parkingTransitTip": "Downtown PVD (~15 min); Convention Center Garage attached via walkway", "bagPolicy": "Clear-bag / small clutch policy (~12\"×12\"×6\" max)", "parkingPriceEst": "$12–$25 (attached garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Amica+Mutual+Pavilion+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Amica+Mutual+Pavilion+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Amica+Mutual+Pavilion+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Amica+Mutual+Pavilion+bag+policy+doors+FAQ", "genre": "sports"}, {"id": "slipknot-fenway-2027", "title": "Slipknot — (sic)est Stadium Tour 2027", "subtitle": "w/ Bring Me The Horizon & Lorna Shore · SeatGeek From $136", "category": "Metal / Rock", "hub": "concerts", "region": "boston", "venue": "Fenway Park", "city": "Boston, MA", "eventDate": "2027-07-31T21:30:00Z", "eventDateLabel": "Sat, Jul 31, 2027 · 5:30 PM", "dropDate": "2026-10-02T14:00:00Z", "status": "on_sale", "priorityScore": 96, "preferredTier": "100", "accentColor": "#ef4444", "priceSource": "verified-partial", "tags": ["Slipknot", "Fenway", "From $136 SG"], "notes": "Verified Fenway stop on Slipknot's 2027 (sic)est Stadium Tour (SeatGeek from $136; USA Today noted $118+ at drop). TM lists 5:30 PM / SG lists 6:30 PM; other tiers are sample estimates.", "apiQuery": "Slipknot Fenway Park", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/slipknot-tickets/artist/763913", "estFeePct": 0.19, "tiers": {"100": {"low": 225, "avg": 310, "allInLow": 268, "availableSeats": 4}, "200": {"low": 165, "avg": 228, "allInLow": 196, "availableSeats": 4}, "300": {"low": 139, "avg": 185, "allInLow": 165, "availableSeats": 6}, "floor": {"low": 288, "avg": 397, "allInLow": 343, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/tours/slipknot-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 218, "avg": 298, "allInLow": 257, "availableSeats": 4}, "200": {"low": 159, "avg": 218, "allInLow": 188, "availableSeats": 4}, "300": {"low": 136, "avg": 178, "allInLow": 160, "availableSeats": 6}, "floor": {"low": 279, "avg": 381, "allInLow": 329, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Slipknot+Fenway+Park", "estFeePct": 0.21, "tiers": {"100": {"low": 232, "avg": 322, "allInLow": 281, "availableSeats": 2}, "200": {"low": 172, "avg": 236, "allInLow": 208, "availableSeats": 4}, "300": {"low": 144, "avg": 194, "allInLow": 174, "availableSeats": 4}, "floor": {"low": 297, "avg": 412, "allInLow": 359, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Slipknot+Fenway+Park", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 230, "avg": 319, "allInLow": 281, "availableSeats": 2}, "200": {"low": 170, "avg": 234, "allInLow": 207, "availableSeats": 4}, "300": {"low": 143, "avg": 192, "allInLow": 174, "availableSeats": 4}, "floor": {"low": 294, "avg": 408, "allInLow": 359, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Slipknot", "venueUrl": "https://www.mlb.com/redsox/tickets/concerts", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Commuter Rail to Lansdowne; nearby garages fill early", "bagPolicy": "Single-compartment bags up to 12\"×12\"×6\"; no backpacks", "parkingPriceEst": "$45–$75 (event garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Fenway+Park+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Fenway+Park+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Fenway+Park+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Fenway+Park+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "slipknot-citifield-2027", "title": "Slipknot — (sic)est Stadium Tour (NYC)", "subtitle": "w/ Bring Me The Horizon & Acid Bath · SeatGeek From $95", "category": "Metal / Rock", "hub": "concerts", "region": "national", "venue": "Citi Field", "city": "Queens, NY", "eventDate": "2027-07-18T22:30:00Z", "eventDateLabel": "Sun, Jul 18, 2027 · 6:30 PM", "dropDate": "2026-10-02T14:00:00Z", "status": "on_sale", "priorityScore": 87, "preferredTier": "100", "accentColor": "#dc2626", "priceSource": "verified-partial", "tags": ["Slipknot", "National", "From $95 SG"], "notes": "Verified non-local NYC stop (SeatGeek from $95). Lower/club tiers and other sites are sample estimates.", "apiQuery": "Slipknot Citi Field", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/slipknot-tickets/artist/763913", "estFeePct": 0.19, "tiers": {"100": {"low": 182, "avg": 255, "allInLow": 217, "availableSeats": 4}, "200": {"low": 132, "avg": 184, "allInLow": 157, "availableSeats": 4}, "300": {"low": 99, "avg": 138, "allInLow": 118, "availableSeats": 6}, "floor": {"low": 233, "avg": 326, "allInLow": 277, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/tours/slipknot-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 176, "avg": 245, "allInLow": 208, "availableSeats": 4}, "200": {"low": 128, "avg": 178, "allInLow": 151, "availableSeats": 4}, "300": {"low": 95, "avg": 132, "allInLow": 112, "availableSeats": 6}, "floor": {"low": 225, "avg": 314, "allInLow": 266, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Slipknot+Citi+Field", "estFeePct": 0.21, "tiers": {"100": {"low": 189, "avg": 265, "allInLow": 229, "availableSeats": 2}, "200": {"low": 138, "avg": 192, "allInLow": 167, "availableSeats": 4}, "300": {"low": 102, "avg": 144, "allInLow": 123, "availableSeats": 4}, "floor": {"low": 242, "avg": 339, "allInLow": 293, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Slipknot+Citi+Field", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 193, "avg": 270, "allInLow": 235, "availableSeats": 2}, "200": {"low": 141, "avg": 196, "allInLow": 172, "availableSeats": 4}, "300": {"low": 104, "avg": 147, "allInLow": 127, "availableSeats": 4}, "floor": {"low": 247, "avg": 346, "allInLow": 301, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "Travel / flight or road trip", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Slipknot", "venueUrl": "https://www.mlb.com/mets/tickets/concerts", "parkingTransitTip": "7 Train / LIRR Mets-Willets Point; large stadium lots", "bagPolicy": "MLB bag policy (max 16\"×16\"×8\", no backpacks)", "parkingPriceEst": "$40–$60 (stadium lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Citi+Field+Queens%2C+NY", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Citi+Field+Queens%2C+NY", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Citi+Field+Queens%2C+NY&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Citi+Field+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "slipknot-chicago-2027", "title": "Slipknot — (sic)est Stadium Tour (Chicago)", "subtitle": "w/ Bring Me The Horizon & Lamb of God · SeatGeek From $103", "category": "Metal / Rock", "hub": "concerts", "region": "national", "venue": "Soldier Field", "city": "Chicago, IL", "eventDate": "2027-07-25T23:30:00Z", "eventDateLabel": "Sun, Jul 25, 2027 · 6:30 PM", "dropDate": "2026-10-02T14:00:00Z", "status": "on_sale", "priorityScore": 84, "preferredTier": "100", "accentColor": "#dc2626", "priceSource": "verified-partial", "tags": ["Slipknot", "National", "From $103 SG"], "notes": "Verified Chicago stop (SeatGeek from $103–$105). Other tiers and marketplaces are sample estimates.", "apiQuery": "Slipknot Soldier Field", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/slipknot-tickets/artist/763913", "estFeePct": 0.19, "tiers": {"100": {"low": 192, "avg": 268, "allInLow": 228, "availableSeats": 4}, "200": {"low": 139, "avg": 194, "allInLow": 165, "availableSeats": 4}, "300": {"low": 107, "avg": 148, "allInLow": 127, "availableSeats": 6}, "floor": {"low": 246, "avg": 343, "allInLow": 293, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/tours/slipknot-tickets", "estFeePct": 0.18, "tiers": {"100": {"low": 186, "avg": 258, "allInLow": 219, "availableSeats": 4}, "200": {"low": 135, "avg": 188, "allInLow": 159, "availableSeats": 4}, "300": {"low": 103, "avg": 142, "allInLow": 122, "availableSeats": 6}, "floor": {"low": 238, "avg": 330, "allInLow": 281, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Slipknot+Soldier+Field", "estFeePct": 0.21, "tiers": {"100": {"low": 199, "avg": 278, "allInLow": 241, "availableSeats": 2}, "200": {"low": 144, "avg": 202, "allInLow": 174, "availableSeats": 4}, "300": {"low": 111, "avg": 154, "allInLow": 134, "availableSeats": 4}, "floor": {"low": 255, "avg": 356, "allInLow": 309, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Slipknot+Soldier+Field", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 193, "avg": 270, "allInLow": 235, "availableSeats": 2}, "200": {"low": 140, "avg": 196, "allInLow": 171, "availableSeats": 4}, "300": {"low": 108, "avg": 149, "allInLow": 132, "availableSeats": 4}, "floor": {"low": 247, "avg": 346, "allInLow": 301, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "Travel / flight or road trip", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Slipknot", "venueUrl": "https://www.soldierfield.com/events", "parkingTransitTip": "CTA Green/Red/Orange to Roosevelt + short walk; Waldron/North Garage", "bagPolicy": "Clear-bag policy (12\"×6\"×12\" clear bag or small clutch)", "parkingPriceEst": "$35–$65 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Soldier+Field+Chicago%2C+IL", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Soldier+Field+Chicago%2C+IL", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Soldier+Field+Chicago%2C+IL&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Soldier+Field+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "joe-gatto-wilbur-2026", "title": "Joe Gatto & Drew Lynch", "subtitle": "Stand-Up Comedy · The Wilbur Boston", "category": "Comedy", "hub": "comedy", "region": "boston", "venue": "The Wilbur", "city": "Boston, MA", "eventDate": "2026-12-28T00:00:00Z", "eventDateLabel": "Sun, Dec 27, 2026 · 7:00 PM", "dropDate": "2026-09-15T14:00:00Z", "status": "on_sale", "priorityScore": 84, "preferredTier": "100", "accentColor": "#f59e0b", "priceSource": "sample", "tags": ["Comedy", "Next 30 Days", "The Wilbur"], "notes": "Verified date/time at The Wilbur (bostonmaconcerts.com/comedy). Comparison prices are sample estimates.", "apiQuery": "Joe Gatto Drew Lynch Boston", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Joe+Gatto+The+Wilbur", "estFeePct": 0.17, "tiers": {"100": {"low": 64, "avg": 88, "allInLow": 75, "availableSeats": 4}, "200": {"low": 48, "avg": 66, "allInLow": 56, "availableSeats": 4}, "300": {"low": 39, "avg": 52, "allInLow": 46, "availableSeats": 6}, "floor": {"low": 84, "avg": 116, "allInLow": 98, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Joe+Gatto+Boston", "estFeePct": 0.18, "tiers": {"100": {"low": 61, "avg": 84, "allInLow": 72, "availableSeats": 4}, "200": {"low": 46, "avg": 62, "allInLow": 54, "availableSeats": 4}, "300": {"low": 37, "avg": 50, "allInLow": 44, "availableSeats": 6}, "floor": {"low": 81, "avg": 111, "allInLow": 96, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Joe+Gatto+Boston", "estFeePct": 0.21, "tiers": {"100": {"low": 68, "avg": 92, "allInLow": 82, "availableSeats": 2}, "200": {"low": 51, "avg": 69, "allInLow": 62, "availableSeats": 4}, "300": {"low": 41, "avg": 55, "allInLow": 50, "availableSeats": 4}, "floor": {"low": 90, "avg": 121, "allInLow": 109, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Joe+Gatto+Drew+Lynch+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 68, "avg": 92, "allInLow": 83, "availableSeats": 2}, "200": {"low": 51, "avg": 69, "allInLow": 62, "availableSeats": 4}, "300": {"low": 41, "avg": 55, "allInLow": 50, "availableSeats": 4}, "floor": {"low": 90, "avg": 121, "allInLow": 110, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Front Floor / Orch", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Joe Gatto & Drew Lynch", "venueUrl": "https://thewilbur.com/events/", "parkingTransitTip": "Theater District, Boston (Orange Line Tufts Medical / Green Line Boylston); Tremont garages", "bagPolicy": "Small bags only; strict phone pouch policy on select comedy sets", "parkingPriceEst": "$25–$45 (Tremont garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Wilbur+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Wilbur+bag+policy+doors+FAQ", "genre": "comedy"}, {"id": "anthony-jeselnik-wilbur-2027", "title": "Anthony Jeselnik", "subtitle": "3-Night Run (Jan 14–16) · The Wilbur Boston", "category": "Comedy", "hub": "comedy", "region": "boston", "venue": "The Wilbur", "city": "Boston, MA", "eventDate": "2027-01-15T00:30:00Z", "eventDateLabel": "Thu, Jan 14, 2027 · 7:30 PM", "dropDate": "2026-10-10T14:00:00Z", "status": "on_sale", "priorityScore": 86, "preferredTier": "100", "accentColor": "#a855f7", "priceSource": "sample", "tags": ["Comedy", "Next 30 Days", "3 Nights"], "notes": "Verified Wilbur dates (Jan 14 7:30 PM, Jan 15 10 PM, Jan 16 9:45 PM). Prices are sample estimates.", "apiQuery": "Anthony Jeselnik Boston", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Anthony+Jeselnik+Boston", "estFeePct": 0.17, "tiers": {"100": {"low": 78, "avg": 108, "allInLow": 91, "availableSeats": 4}, "200": {"low": 58, "avg": 79, "allInLow": 68, "availableSeats": 4}, "300": {"low": 44, "avg": 61, "allInLow": 51, "availableSeats": 6}, "floor": {"low": 103, "avg": 143, "allInLow": 121, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Anthony+Jeselnik+Boston", "estFeePct": 0.18, "tiers": {"100": {"low": 74, "avg": 102, "allInLow": 87, "availableSeats": 4}, "200": {"low": 55, "avg": 75, "allInLow": 65, "availableSeats": 4}, "300": {"low": 42, "avg": 58, "allInLow": 50, "availableSeats": 6}, "floor": {"low": 98, "avg": 135, "allInLow": 116, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Anthony+Jeselnik+Boston", "estFeePct": 0.21, "tiers": {"100": {"low": 82, "avg": 114, "allInLow": 99, "availableSeats": 2}, "200": {"low": 61, "avg": 84, "allInLow": 74, "availableSeats": 4}, "300": {"low": 46, "avg": 64, "allInLow": 56, "availableSeats": 4}, "floor": {"low": 108, "avg": 150, "allInLow": 131, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Anthony+Jeselnik+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 84, "avg": 117, "allInLow": 102, "availableSeats": 2}, "200": {"low": 63, "avg": 87, "allInLow": 77, "availableSeats": 4}, "300": {"low": 47, "avg": 66, "allInLow": 57, "availableSeats": 4}, "floor": {"low": 111, "avg": 154, "allInLow": 135, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Front Floor / Orch", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Anthony Jeselnik", "venueUrl": "https://thewilbur.com/events/", "parkingTransitTip": "Theater District, Boston (Orange Line Tufts Medical / Green Line Boylston); Tremont garages", "bagPolicy": "Small bags only; strict phone pouch policy on select comedy sets", "parkingPriceEst": "$25–$45 (Tremont garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Wilbur+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Wilbur+bag+policy+doors+FAQ", "genre": "comedy"}, {"id": "big-jay-oakerson-wilbur-2027", "title": "Big Jay Oakerson", "subtitle": "Stand-Up Comedy · The Wilbur Boston", "category": "Comedy", "hub": "comedy", "region": "boston", "venue": "The Wilbur", "city": "Boston, MA", "eventDate": "2027-01-24T00:00:00Z", "eventDateLabel": "Sat, Jan 23, 2027 · 7:00 PM", "dropDate": "2026-10-15T14:00:00Z", "status": "on_sale", "priorityScore": 78, "preferredTier": "100", "accentColor": "#f97316", "priceSource": "sample", "tags": ["Comedy", "Saturday", "The Wilbur"], "notes": "Verified Wilbur date/time (Sat Jan 23, 2027). Comparison prices are sample estimates.", "apiQuery": "Big Jay Oakerson Boston", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Big+Jay+Oakerson+Boston", "estFeePct": 0.17, "tiers": {"100": {"low": 58, "avg": 79, "allInLow": 68, "availableSeats": 4}, "200": {"low": 44, "avg": 59, "allInLow": 51, "availableSeats": 4}, "300": {"low": 34, "avg": 46, "allInLow": 40, "availableSeats": 6}, "floor": {"low": 77, "avg": 104, "allInLow": 90, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Big+Jay+Oakerson+Boston", "estFeePct": 0.18, "tiers": {"100": {"low": 55, "avg": 76, "allInLow": 65, "availableSeats": 4}, "200": {"low": 42, "avg": 57, "allInLow": 50, "availableSeats": 4}, "300": {"low": 32, "avg": 44, "allInLow": 38, "availableSeats": 6}, "floor": {"low": 73, "avg": 100, "allInLow": 86, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Big+Jay+Oakerson+Boston", "estFeePct": 0.21, "tiers": {"100": {"low": 61, "avg": 83, "allInLow": 74, "availableSeats": 2}, "200": {"low": 46, "avg": 63, "allInLow": 56, "availableSeats": 4}, "300": {"low": 36, "avg": 49, "allInLow": 44, "availableSeats": 4}, "floor": {"low": 81, "avg": 110, "allInLow": 98, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Big+Jay+Oakerson+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 60, "avg": 81, "allInLow": 73, "availableSeats": 2}, "200": {"low": 45, "avg": 62, "allInLow": 55, "availableSeats": 4}, "300": {"low": 35, "avg": 48, "allInLow": 43, "availableSeats": 4}, "floor": {"low": 79, "avg": 107, "allInLow": 96, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Front Floor / Orch", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Big Jay Oakerson", "venueUrl": "https://thewilbur.com/events/", "parkingTransitTip": "Theater District, Boston (Orange Line Tufts Medical / Green Line Boylston); Tremont garages", "bagPolicy": "Small bags only; strict phone pouch policy on select comedy sets", "parkingPriceEst": "$25–$45 (Tremont garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Wilbur+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Wilbur+bag+policy+doors+FAQ", "genre": "comedy"}, {"id": "leslie-jones-wilbur-2027", "title": "Leslie Jones", "subtitle": "Stand-Up Comedy · The Wilbur Boston", "category": "Comedy", "hub": "comedy", "region": "boston", "venue": "The Wilbur", "city": "Boston, MA", "eventDate": "2027-01-30T00:30:00Z", "eventDateLabel": "Fri, Jan 29, 2027 · 7:30 PM", "dropDate": "2026-10-18T14:00:00Z", "status": "on_sale", "priorityScore": 77, "preferredTier": "100", "accentColor": "#ec4899", "priceSource": "sample", "tags": ["Comedy", "Friday", "The Wilbur"], "notes": "Verified Wilbur date/time (Fri Jan 29, 2027). Comparison prices are sample estimates.", "apiQuery": "Leslie Jones Boston", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Leslie+Jones+Boston", "estFeePct": 0.17, "tiers": {"100": {"low": 69, "avg": 96, "allInLow": 81, "availableSeats": 4}, "200": {"low": 52, "avg": 72, "allInLow": 61, "availableSeats": 4}, "300": {"low": 41, "avg": 56, "allInLow": 48, "availableSeats": 6}, "floor": {"low": 91, "avg": 127, "allInLow": 106, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Leslie+Jones+Boston", "estFeePct": 0.18, "tiers": {"100": {"low": 66, "avg": 91, "allInLow": 78, "availableSeats": 4}, "200": {"low": 49, "avg": 68, "allInLow": 58, "availableSeats": 4}, "300": {"low": 39, "avg": 53, "allInLow": 46, "availableSeats": 6}, "floor": {"low": 87, "avg": 120, "allInLow": 103, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Leslie+Jones+Boston", "estFeePct": 0.21, "tiers": {"100": {"low": 73, "avg": 101, "allInLow": 88, "availableSeats": 2}, "200": {"low": 55, "avg": 76, "allInLow": 67, "availableSeats": 4}, "300": {"low": 43, "avg": 59, "allInLow": 52, "availableSeats": 4}, "floor": {"low": 96, "avg": 133, "allInLow": 116, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Leslie+Jones+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 74, "avg": 102, "allInLow": 90, "availableSeats": 2}, "200": {"low": 56, "avg": 77, "allInLow": 68, "availableSeats": 4}, "300": {"low": 43, "avg": 60, "allInLow": 52, "availableSeats": 4}, "floor": {"low": 98, "avg": 135, "allInLow": 120, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Front Floor / Orch", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Leslie Jones", "venueUrl": "https://thewilbur.com/events/", "parkingTransitTip": "Theater District, Boston (Orange Line Tufts Medical / Green Line Boylston); Tremont garages", "bagPolicy": "Small bags only; strict phone pouch policy on select comedy sets", "parkingPriceEst": "$25–$45 (Tremont garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Wilbur+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+Wilbur+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Wilbur+bag+policy+doors+FAQ", "genre": "comedy"}, {"id": "lil-rhody-laugh-riot-2027", "title": "Lil Rhody Laugh Riot Comedy Festival", "subtitle": "40+ Events & 60 Comedians · The VETS & PPAC", "category": "Comedy", "hub": "comedy", "region": "providence", "venue": "The VETS & PPAC", "city": "Providence, RI", "eventDate": "2027-03-19T00:00:00Z", "eventDateLabel": "Mar 18–21, 2027", "dropDate": "2026-12-01T15:00:00Z", "status": "on_sale", "priorityScore": 88, "preferredTier": "100", "accentColor": "#06b6d4", "priceSource": "sample", "tags": ["Local PVD", "Festival", "Comedy"], "notes": "Verified Providence comedy festival dates (lilrhodylaughriot.com). Ticket prices vary by show; sample estimates shown.", "apiQuery": "Lil Rhody Laugh Riot", "marketplaces": {"ticketmaster": {"url": "https://www.thevetsri.com/events/lil-rhody-laugh-riot", "estFeePct": 0.15, "tiers": {"100": {"low": 54, "avg": 78, "allInLow": 62, "availableSeats": 6}, "200": {"low": 42, "avg": 59, "allInLow": 48, "availableSeats": 6}, "300": {"low": 32, "avg": 45, "allInLow": 37, "availableSeats": 8}, "floor": {"low": 71, "avg": 103, "allInLow": 82, "availableSeats": 6, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Lil+Rhody+Laugh+Riot", "estFeePct": 0.18, "tiers": {"100": {"low": 57, "avg": 82, "allInLow": 67, "availableSeats": 4}, "200": {"low": 45, "avg": 62, "allInLow": 53, "availableSeats": 4}, "300": {"low": 34, "avg": 48, "allInLow": 40, "availableSeats": 6}, "floor": {"low": 75, "avg": 108, "allInLow": 88, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Lil+Rhody+Laugh+Riot", "estFeePct": 0.21, "tiers": {"100": {"low": 61, "avg": 88, "allInLow": 74, "availableSeats": 2}, "200": {"low": 48, "avg": 66, "allInLow": 58, "availableSeats": 4}, "300": {"low": 36, "avg": 51, "allInLow": 44, "availableSeats": 4}, "floor": {"low": 81, "avg": 116, "allInLow": 98, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Lil+Rhody+Laugh+Riot", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 63, "avg": 92, "allInLow": 77, "availableSeats": 2}, "200": {"low": 50, "avg": 69, "allInLow": 61, "availableSeats": 4}, "300": {"low": 37, "avg": 53, "allInLow": 45, "availableSeats": 4}, "floor": {"low": 83, "avg": 121, "allInLow": 101, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Front Floor / Orch", "driveFromJohnston": "~15 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Lil Rhody Laugh Riot Comedy Festival", "venueUrl": "https://www.thevetsri.com/events", "parkingTransitTip": "Downtown PVD (~15 min); State House / Convention Center garages nearby", "bagPolicy": "Small bags subject to screening; verify per-show comedy rules", "parkingPriceEst": "$12–$25 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+VETS+%26+PPAC+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+VETS+%26+PPAC+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=The+VETS+%26+PPAC+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+VETS+%26+PPAC+bag+policy+doors+FAQ", "genre": "comedy"}, {"id": "megadeth-xfinity-2027", "title": "Megadeth — Farewell Tour", "subtitle": "w/ Anthrax · Xfinity Center Mansfield", "category": "Metal / Rock", "hub": "concerts", "region": "mansfield", "venue": "Xfinity Center", "city": "Mansfield, MA", "eventDate": "2027-06-12T23:00:00Z", "eventDateLabel": "Sat, Jun 12, 2027 · 7:00 PM", "dropDate": "2026-11-12T15:00:00Z", "status": "on_sale", "priorityScore": 86, "preferredTier": "100", "accentColor": "#f97316", "priceSource": "sample", "tags": ["Mansfield", "Metal", "Sample Prices"], "notes": "Verified Xfinity Center 2027 date/time (Ticketmaster venue page). Comparison prices are sample estimates.", "apiQuery": "Megadeth Xfinity Center", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "estFeePct": 0.18, "tiers": {"100": {"low": 118, "avg": 164, "allInLow": 139, "availableSeats": 4}, "200": {"low": 82, "avg": 112, "allInLow": 97, "availableSeats": 6}, "300": {"low": 48, "avg": 64, "allInLow": 57, "availableSeats": 8}, "floor": {"low": 151, "avg": 210, "allInLow": 178, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Megadeth+Mansfield", "estFeePct": 0.18, "tiers": {"100": {"low": 112, "avg": 156, "allInLow": 132, "availableSeats": 4}, "200": {"low": 78, "avg": 108, "allInLow": 92, "availableSeats": 4}, "300": {"low": 45, "avg": 61, "allInLow": 53, "availableSeats": 8}, "floor": {"low": 143, "avg": 200, "allInLow": 169, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Megadeth+Mansfield", "estFeePct": 0.21, "tiers": {"100": {"low": 124, "avg": 172, "allInLow": 150, "availableSeats": 2}, "200": {"low": 86, "avg": 118, "allInLow": 104, "availableSeats": 4}, "300": {"low": 51, "avg": 68, "allInLow": 62, "availableSeats": 6}, "floor": {"low": 159, "avg": 220, "allInLow": 192, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Megadeth+Xfinity+Center", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 123, "avg": 170, "allInLow": 150, "availableSeats": 2}, "200": {"low": 85, "avg": 117, "allInLow": 104, "availableSeats": 4}, "300": {"low": 50, "avg": 67, "allInLow": 61, "availableSeats": 6}, "floor": {"low": 157, "avg": 218, "allInLow": 192, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "~40 min from Johnston, RI", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Megadeth", "venueUrl": "https://www.ticketmaster.com/xfinity-center-tickets-mansfield/venue/8213", "parkingTransitTip": "I-95 N → I-495 S (~40 min from Johnston); prepaid VIP/Premier lots exit much faster", "bagPolicy": "Clear bags up to 12\"×6\"×12\" or small clutch (6\"×9\")", "parkingPriceEst": "$20–$45 (general / VIP lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Xfinity+Center+Mansfield%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=Xfinity+Center+Mansfield%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Xfinity+Center+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "metallica-buffalo-2027", "title": "Metallica — M72 World Tour 2027", "subtitle": "Highmark Stadium · National Tour Stop", "category": "Metal / Rock", "hub": "concerts", "region": "national", "venue": "Highmark Stadium", "city": "Orchard Park, NY", "eventDate": "2027-06-08T22:30:00Z", "eventDateLabel": "Tue, Jun 8, 2027", "dropDate": "2026-11-05T15:00:00Z", "status": "on_sale", "priorityScore": 85, "preferredTier": "100", "accentColor": "#38bdf8", "priceSource": "sample", "tags": ["Metallica", "National", "Sample Prices"], "notes": "Verified 2027 M72 World Tour stop (Highmark Stadium, Buffalo area). Prices are sample estimates.", "apiQuery": "Metallica Buffalo 2027", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Metallica+2027", "estFeePct": 0.19, "tiers": {"100": {"low": 225, "avg": 315, "allInLow": 268, "availableSeats": 4}, "200": {"low": 165, "avg": 228, "allInLow": 196, "availableSeats": 4}, "300": {"low": 112, "avg": 155, "allInLow": 133, "availableSeats": 6}, "floor": {"low": 288, "avg": 403, "allInLow": 343, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Metallica+Buffalo", "estFeePct": 0.18, "tiers": {"100": {"low": 218, "avg": 305, "allInLow": 257, "availableSeats": 4}, "200": {"low": 159, "avg": 219, "allInLow": 188, "availableSeats": 4}, "300": {"low": 108, "avg": 149, "allInLow": 127, "availableSeats": 6}, "floor": {"low": 279, "avg": 390, "allInLow": 329, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Metallica+Buffalo", "estFeePct": 0.21, "tiers": {"100": {"low": 236, "avg": 329, "allInLow": 286, "availableSeats": 2}, "200": {"low": 172, "avg": 238, "allInLow": 208, "availableSeats": 4}, "300": {"low": 118, "avg": 162, "allInLow": 143, "availableSeats": 4}, "floor": {"low": 302, "avg": 421, "allInLow": 365, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Metallica+Buffalo+2027", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 241, "avg": 336, "allInLow": 294, "availableSeats": 2}, "200": {"low": 175, "avg": 243, "allInLow": 214, "availableSeats": 4}, "300": {"low": 120, "avg": 165, "allInLow": 146, "availableSeats": 4}, "floor": {"low": 308, "avg": 430, "allInLow": 376, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "Travel / flight or road trip", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Metallica", "venueUrl": "https://www.buffalobills.com/stadium/events", "parkingTransitTip": "Stadium lots & express shuttles from Buffalo/Orchard Park", "bagPolicy": "Strict NFL clear-bag policy (12\"×6\"×12\" clear bag)", "parkingPriceEst": "$40–$60 (lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Highmark+Stadium+Orchard+Park%2C+NY", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Highmark+Stadium+Orchard+Park%2C+NY", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Highmark+Stadium+Orchard+Park%2C+NY&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Highmark+Stadium+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "deftones-ny-2027", "title": "Deftones w/ Knocked Loose", "subtitle": "Forest Hills Stadium · National Tour Stop", "category": "Metal / Rock", "hub": "concerts", "region": "national", "venue": "Forest Hills Stadium", "city": "Queens, NY", "eventDate": "2027-06-17T22:30:00Z", "eventDateLabel": "Thu, Jun 17, 2027", "dropDate": "2026-11-20T15:00:00Z", "status": "on_sale", "priorityScore": 84, "preferredTier": "100", "accentColor": "#8b5cf6", "priceSource": "sample", "tags": ["Deftones", "National", "Sample Prices"], "notes": "Verified 2027 tour stop (Forest Hills Stadium, NY). Comparison prices are sample estimates.", "apiQuery": "Deftones Forest Hills", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Deftones+Forest+Hills", "estFeePct": 0.19, "tiers": {"100": {"low": 142, "avg": 198, "allInLow": 169, "availableSeats": 4}, "200": {"low": 108, "avg": 149, "allInLow": 129, "availableSeats": 4}, "300": {"low": 79, "avg": 112, "allInLow": 94, "availableSeats": 6}, "floor": {"low": 182, "avg": 253, "allInLow": 217, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Deftones+Forest+Hills", "estFeePct": 0.18, "tiers": {"100": {"low": 136, "avg": 189, "allInLow": 160, "availableSeats": 4}, "200": {"low": 104, "avg": 142, "allInLow": 123, "availableSeats": 4}, "300": {"low": 76, "avg": 108, "allInLow": 90, "availableSeats": 6}, "floor": {"low": 174, "avg": 242, "allInLow": 205, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Deftones+Forest+Hills", "estFeePct": 0.21, "tiers": {"100": {"low": 148, "avg": 208, "allInLow": 179, "availableSeats": 2}, "200": {"low": 112, "avg": 156, "allInLow": 136, "availableSeats": 4}, "300": {"low": 82, "avg": 118, "allInLow": 99, "availableSeats": 4}, "floor": {"low": 189, "avg": 266, "allInLow": 229, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Deftones+Forest+Hills", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 144, "avg": 202, "allInLow": 176, "availableSeats": 2}, "200": {"low": 109, "avg": 151, "allInLow": 133, "availableSeats": 4}, "300": {"low": 80, "avg": 114, "allInLow": 98, "availableSeats": 4}, "floor": {"low": 184, "avg": 259, "allInLow": 224, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "Travel / flight or road trip", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Deftones", "venueUrl": "https://www.foresthillsstadium.com/events/", "parkingTransitTip": "E/F/M/R subway or LIRR Forest Hills; very limited street parking", "bagPolicy": "Small bags only; no backpacks (12\"×12\"×6\" max)", "parkingPriceEst": "$25–$50 (limited / transit best)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Forest+Hills+Stadium+Queens%2C+NY", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Forest+Hills+Stadium+Queens%2C+NY", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Forest+Hills+Stadium+Queens%2C+NY&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Forest+Hills+Stadium+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "rush-sphere-2027", "title": "Rush — Sphere Las Vegas Residency", "subtitle": "13-Show Run (May 21–Jul 3, 2027) · National", "category": "Rock", "hub": "concerts", "region": "national", "venue": "Sphere", "city": "Las Vegas, NV", "eventDate": "2027-05-21T03:00:00Z", "eventDateLabel": "Fri, May 21, 2027 (Opening Night)", "dropDate": "2026-11-18T17:00:00Z", "status": "on_sale", "priorityScore": 82, "preferredTier": "100", "accentColor": "#22d3ee", "priceSource": "sample", "tags": ["Rush", "Las Vegas", "Residency"], "notes": "Verified 2027 residency dates at Sphere, Las Vegas. Prices are sample estimates.", "apiQuery": "Rush Sphere Las Vegas", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Rush+Sphere+Las+Vegas", "estFeePct": 0.19, "tiers": {"100": {"low": 340, "avg": 480, "allInLow": 405, "availableSeats": 4}, "200": {"low": 265, "avg": 360, "allInLow": 315, "availableSeats": 4}, "300": {"low": 195, "avg": 270, "allInLow": 232, "availableSeats": 6}, "floor": {"low": 435, "avg": 614, "allInLow": 518, "availableSeats": 4, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Rush+Sphere+Las+Vegas", "estFeePct": 0.18, "tiers": {"100": {"low": 328, "avg": 465, "allInLow": 387, "availableSeats": 4}, "200": {"low": 255, "avg": 348, "allInLow": 301, "availableSeats": 4}, "300": {"low": 188, "avg": 258, "allInLow": 222, "availableSeats": 6}, "floor": {"low": 420, "avg": 595, "allInLow": 496, "availableSeats": 4, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Rush+Sphere+Las+Vegas", "estFeePct": 0.21, "tiers": {"100": {"low": 355, "avg": 505, "allInLow": 430, "availableSeats": 2}, "200": {"low": 278, "avg": 378, "allInLow": 336, "availableSeats": 4}, "300": {"low": 204, "avg": 282, "allInLow": 247, "availableSeats": 4}, "floor": {"low": 454, "avg": 646, "allInLow": 549, "availableSeats": 2, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Rush+Sphere+Las+Vegas", "estFeePct": 0.22, "isEstimate": true, "tiers": {"100": {"low": 355, "avg": 505, "allInLow": 433, "availableSeats": 2}, "200": {"low": 278, "avg": 378, "allInLow": 339, "availableSeats": 4}, "300": {"low": 204, "avg": 282, "allInLow": 249, "availableSeats": 4}, "floor": {"low": 454, "avg": 646, "allInLow": 554, "availableSeats": 2, "isEstimate": true}}}}, "floorLabel": "Floor / Pit", "driveFromJohnston": "Travel / flight or road trip", "doorsTime": "Doors typically 60–90 min prior", "agePolicy": "Check venue age policy", "artistName": "Rush", "venueUrl": "https://www.thesphere.com/shows", "parkingTransitTip": "Venetian/Palazzo parking & pedestrian bridge from Strip", "bagPolicy": "No backpacks; small clutches/bags (~6\"×6\"×2\" typical)", "parkingPriceEst": "$20–$50 (Venetian/Palazzo est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Sphere+Las+Vegas%2C+NV", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Sphere+Las+Vegas%2C+NV", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Sphere+Las+Vegas%2C+NV&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Sphere+bag+policy+doors+FAQ", "genre": "rock_metal"}, {"id": "emo-night-palladium-2027", "title": "Emo Night Brooklyn (18+)", "artistName": "Emo Night Brooklyn", "subtitle": "Dance Party · The Palladium Worcester · SeatGeek From $45", "category": "EDM / Alt", "genre": "edm_alt", "eventDate": "2027-01-17T01:30:00Z", "eventDateLabel": "Sat, Jan 16, 2027 · 8:30 PM", "dropDate": "2026-11-01T15:00:00Z", "status": "on_sale", "priorityScore": 78, "preferredTier": "floor", "accentColor": "#ec4899", "priceSource": "verified-partial", "agePolicy": "18+", "tags": ["The Palladium", "Worcester", "From $45 SG"], "notes": "Verified The Palladium date (SeatGeek from $45). Floor/other marketplace tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 57, "avg": 70, "allInLow": 67, "availableSeats": 4, "isEstimate": true}, "100": {"low": 48, "avg": 60, "allInLow": 57, "availableSeats": 6, "isEstimate": true}, "200": {"low": 54, "avg": 66, "allInLow": 63, "availableSeats": 4, "isEstimate": true}, "300": {"low": 44, "avg": 55, "allInLow": 52, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 53, "avg": 65, "allInLow": 63, "availableSeats": 4, "isEstimate": true}, "100": {"low": 45, "avg": 56, "allInLow": 53, "availableSeats": 6, "isEstimate": false}, "200": {"low": 50, "avg": 62, "allInLow": 59, "availableSeats": 4, "isEstimate": true}, "300": {"low": 41, "avg": 52, "allInLow": 49, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Emo+Night+Brooklyn+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 59, "avg": 72, "allInLow": 71, "availableSeats": 4, "isEstimate": true}, "100": {"low": 50, "avg": 62, "allInLow": 60, "availableSeats": 6, "isEstimate": true}, "200": {"low": 56, "avg": 69, "allInLow": 68, "availableSeats": 4, "isEstimate": true}, "300": {"low": 46, "avg": 57, "allInLow": 56, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Emo+Night+Brooklyn+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 58, "avg": 71, "allInLow": 71, "availableSeats": 4, "isEstimate": true}, "100": {"low": 49, "avg": 61, "allInLow": 60, "availableSeats": 6, "isEstimate": true}, "200": {"low": 55, "avg": 68, "allInLow": 67, "availableSeats": 4, "isEstimate": true}, "300": {"low": 45, "avg": 56, "allInLow": 55, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "four-horsemen-palladium-2027", "title": "The Four Horsemen w/ Meccadeth", "artistName": "The Four Horsemen", "subtitle": "Metallica & Megadeth Tribute · SeatGeek From $52", "category": "Metal / Rock", "genre": "rock_metal", "eventDate": "2027-01-31T01:00:00Z", "eventDateLabel": "Sat, Jan 30, 2027 · 8:00 PM", "dropDate": "2026-11-10T15:00:00Z", "status": "on_sale", "priorityScore": 81, "preferredTier": "floor", "accentColor": "#f97316", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["The Palladium", "Metal Tribute", "From $52 SG"], "notes": "Verified The Palladium show (SeatGeek from $52). Other marketplace tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 65, "avg": 80, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "100": {"low": 55, "avg": 69, "allInLow": 65, "availableSeats": 6, "isEstimate": true}, "200": {"low": 62, "avg": 76, "allInLow": 73, "availableSeats": 4, "isEstimate": true}, "300": {"low": 51, "avg": 63, "allInLow": 60, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 61, "avg": 75, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "100": {"low": 52, "avg": 65, "allInLow": 61, "availableSeats": 6, "isEstimate": false}, "200": {"low": 58, "avg": 72, "allInLow": 69, "availableSeats": 4, "isEstimate": true}, "300": {"low": 48, "avg": 60, "allInLow": 56, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=The+Four+Horsemen+Meccadeth+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 67, "avg": 83, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "100": {"low": 57, "avg": 71, "allInLow": 69, "availableSeats": 6, "isEstimate": true}, "200": {"low": 64, "avg": 79, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 66, "allInLow": 63, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=The+Four+Horsemen+Meccadeth+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 66, "avg": 81, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "100": {"low": 56, "avg": 70, "allInLow": 68, "availableSeats": 6, "isEstimate": true}, "200": {"low": 63, "avg": 77, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 64, "allInLow": 63, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "caskets-palladium-2027", "title": "Caskets w/ Nerv & True North", "artistName": "Caskets", "subtitle": "North America Tour 2027 · SeatGeek From $52", "category": "Punk / Hardcore", "genre": "punk_hardcore", "eventDate": "2027-02-11T00:30:00Z", "eventDateLabel": "Wed, Feb 10, 2027 · 7:30 PM", "dropDate": "2026-11-15T15:00:00Z", "status": "on_sale", "priorityScore": 80, "preferredTier": "floor", "accentColor": "#8b5cf6", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["The Palladium", "Post-Hardcore", "From $52 SG"], "notes": "Verified The Palladium tour stop (SeatGeek from $52). Other tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 65, "avg": 80, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "100": {"low": 55, "avg": 69, "allInLow": 65, "availableSeats": 6, "isEstimate": true}, "200": {"low": 62, "avg": 76, "allInLow": 73, "availableSeats": 4, "isEstimate": true}, "300": {"low": 51, "avg": 63, "allInLow": 60, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 61, "avg": 75, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "100": {"low": 52, "avg": 65, "allInLow": 61, "availableSeats": 6, "isEstimate": false}, "200": {"low": 58, "avg": 72, "allInLow": 69, "availableSeats": 4, "isEstimate": true}, "300": {"low": 48, "avg": 60, "allInLow": 56, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Caskets+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 67, "avg": 83, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "100": {"low": 57, "avg": 71, "allInLow": 69, "availableSeats": 6, "isEstimate": true}, "200": {"low": 64, "avg": 79, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 66, "allInLow": 63, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Caskets+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 66, "avg": 81, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "100": {"low": 56, "avg": 70, "allInLow": 68, "availableSeats": 6, "isEstimate": true}, "200": {"low": 63, "avg": 77, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 64, "allInLow": 63, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "iloverb-palladium-2027", "title": "I Love R&B Party (21+)", "artistName": "I Love R&B Party", "subtitle": "R&B Throwback Night · SeatGeek From $39", "category": "Hip-Hop / R&B", "genre": "hiphop_rnb", "eventDate": "2027-02-27T02:00:00Z", "eventDateLabel": "Fri, Feb 26, 2027 · 9:00 PM", "dropDate": "2026-11-20T15:00:00Z", "status": "on_sale", "priorityScore": 76, "preferredTier": "floor", "accentColor": "#06b6d4", "priceSource": "verified-partial", "agePolicy": "21+", "tags": ["The Palladium", "R&B", "From $39 SG"], "notes": "Verified The Palladium show (SeatGeek from $39). Other tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 50, "avg": 61, "allInLow": 58, "availableSeats": 4, "isEstimate": true}, "100": {"low": 42, "avg": 52, "allInLow": 50, "availableSeats": 6, "isEstimate": true}, "200": {"low": 47, "avg": 58, "allInLow": 56, "availableSeats": 4, "isEstimate": true}, "300": {"low": 39, "avg": 48, "allInLow": 46, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 46, "avg": 57, "allInLow": 54, "availableSeats": 4, "isEstimate": true}, "100": {"low": 39, "avg": 49, "allInLow": 46, "availableSeats": 6, "isEstimate": false}, "200": {"low": 44, "avg": 54, "allInLow": 52, "availableSeats": 4, "isEstimate": true}, "300": {"low": 36, "avg": 45, "allInLow": 42, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=I+Love+R%26B+Party+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 52, "avg": 64, "allInLow": 63, "availableSeats": 4, "isEstimate": true}, "100": {"low": 44, "avg": 55, "allInLow": 53, "availableSeats": 6, "isEstimate": true}, "200": {"low": 49, "avg": 61, "allInLow": 60, "availableSeats": 4, "isEstimate": true}, "300": {"low": 40, "avg": 51, "allInLow": 49, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=I+Love+R%26B+Party+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 51, "avg": 62, "allInLow": 62, "availableSeats": 4, "isEstimate": true}, "100": {"low": 43, "avg": 54, "allInLow": 52, "availableSeats": 6, "isEstimate": true}, "200": {"low": 48, "avg": 59, "allInLow": 59, "availableSeats": 4, "isEstimate": true}, "300": {"low": 40, "avg": 49, "allInLow": 48, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "beast-in-black-palladium-2027", "title": "Beast In Black w/ Gloryhammer", "artistName": "Beast In Black", "subtitle": "North American Tour 2027 · SeatGeek From $60", "category": "Metal / Rock", "genre": "rock_metal", "eventDate": "2027-03-27T00:00:00Z", "eventDateLabel": "Fri, Mar 26, 2027 · 8:00 PM", "dropDate": "2026-11-25T15:00:00Z", "status": "on_sale", "priorityScore": 83, "preferredTier": "floor", "accentColor": "#ef4444", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["The Palladium", "Power Metal", "From $60 SG"], "notes": "Verified The Palladium show (SeatGeek from $60). Other tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 74, "avg": 91, "allInLow": 88, "availableSeats": 4, "isEstimate": true}, "100": {"low": 63, "avg": 79, "allInLow": 74, "availableSeats": 6, "isEstimate": true}, "200": {"low": 71, "avg": 87, "allInLow": 83, "availableSeats": 4, "isEstimate": true}, "300": {"low": 58, "avg": 72, "allInLow": 68, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 71, "avg": 87, "allInLow": 84, "availableSeats": 4, "isEstimate": true}, "100": {"low": 60, "avg": 75, "allInLow": 71, "availableSeats": 6, "isEstimate": false}, "200": {"low": 67, "avg": 83, "allInLow": 79, "availableSeats": 4, "isEstimate": true}, "300": {"low": 55, "avg": 69, "allInLow": 65, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Beast+In+Black+Gloryhammer+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 77, "avg": 94, "allInLow": 93, "availableSeats": 4, "isEstimate": true}, "100": {"low": 65, "avg": 81, "allInLow": 79, "availableSeats": 6, "isEstimate": true}, "200": {"low": 73, "avg": 90, "allInLow": 88, "availableSeats": 4, "isEstimate": true}, "300": {"low": 60, "avg": 75, "allInLow": 72, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Beast+In+Black+Gloryhammer+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 76, "avg": 93, "allInLow": 92, "availableSeats": 4, "isEstimate": true}, "100": {"low": 64, "avg": 80, "allInLow": 78, "availableSeats": 6, "isEstimate": true}, "200": {"low": 72, "avg": 88, "allInLow": 87, "availableSeats": 4, "isEstimate": true}, "300": {"low": 59, "avg": 74, "allInLow": 72, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "boundaries-palladium-2027", "title": "Boundaries w/ Spite", "artistName": "Boundaries", "subtitle": "Metalcore / Deathcore · SeatGeek From $59", "category": "Punk / Hardcore", "genre": "punk_hardcore", "eventDate": "2027-03-27T23:00:00Z", "eventDateLabel": "Sat, Mar 27, 2027 · 7:00 PM", "dropDate": "2026-12-01T15:00:00Z", "status": "on_sale", "priorityScore": 85, "preferredTier": "floor", "accentColor": "#dc2626", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["The Palladium", "Hardcore", "From $59 SG"], "notes": "Verified The Palladium show (SeatGeek from $59). Other tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "100": {"low": 62, "avg": 78, "allInLow": 73, "availableSeats": 6, "isEstimate": true}, "200": {"low": 69, "avg": 86, "allInLow": 82, "availableSeats": 4, "isEstimate": true}, "300": {"low": 57, "avg": 71, "allInLow": 67, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 70, "avg": 86, "allInLow": 82, "availableSeats": 4, "isEstimate": true}, "100": {"low": 59, "avg": 74, "allInLow": 70, "availableSeats": 6, "isEstimate": false}, "200": {"low": 66, "avg": 81, "allInLow": 78, "availableSeats": 4, "isEstimate": true}, "300": {"low": 54, "avg": 68, "allInLow": 64, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Boundaries+Spite+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 76, "avg": 93, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "100": {"low": 64, "avg": 80, "allInLow": 77, "availableSeats": 6, "isEstimate": true}, "200": {"low": 72, "avg": 88, "allInLow": 87, "availableSeats": 4, "isEstimate": true}, "300": {"low": 59, "avg": 74, "allInLow": 71, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boundaries+Spite+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 74, "avg": 91, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "100": {"low": 63, "avg": 79, "allInLow": 77, "availableSeats": 6, "isEstimate": true}, "200": {"low": 71, "avg": 87, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "300": {"low": 58, "avg": 72, "allInLow": 71, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "sevendust-palladium-2027", "title": "Sevendust — 30 Years of Dust Tour", "artistName": "Sevendust", "subtitle": "w/ Soil & Drift Mothership · SeatGeek From $71", "category": "Metal / Rock", "genre": "rock_metal", "eventDate": "2027-04-07T23:00:00Z", "eventDateLabel": "Wed, Apr 7, 2027 · 7:00 PM", "dropDate": "2026-12-05T15:00:00Z", "status": "on_sale", "priorityScore": 88, "preferredTier": "floor", "accentColor": "#f59e0b", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["The Palladium", "Rock / Metal", "From $71 SG"], "notes": "Verified The Palladium tour stop (SeatGeek from $71). Other tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 87, "avg": 107, "allInLow": 103, "availableSeats": 4, "isEstimate": true}, "100": {"low": 74, "avg": 92, "allInLow": 87, "availableSeats": 6, "isEstimate": true}, "200": {"low": 83, "avg": 102, "allInLow": 98, "availableSeats": 4, "isEstimate": true}, "300": {"low": 68, "avg": 85, "allInLow": 80, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 84, "avg": 103, "allInLow": 99, "availableSeats": 4, "isEstimate": true}, "100": {"low": 71, "avg": 89, "allInLow": 84, "availableSeats": 6, "isEstimate": false}, "200": {"low": 80, "avg": 98, "allInLow": 94, "availableSeats": 4, "isEstimate": true}, "300": {"low": 65, "avg": 82, "allInLow": 77, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Sevendust+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 90, "avg": 110, "allInLow": 109, "availableSeats": 4, "isEstimate": true}, "100": {"low": 76, "avg": 95, "allInLow": 92, "availableSeats": 6, "isEstimate": true}, "200": {"low": 85, "avg": 105, "allInLow": 103, "availableSeats": 4, "isEstimate": true}, "300": {"low": 70, "avg": 87, "allInLow": 85, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Sevendust+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 88, "avg": 109, "allInLow": 108, "availableSeats": 4, "isEstimate": true}, "100": {"low": 75, "avg": 94, "allInLow": 92, "availableSeats": 6, "isEstimate": true}, "200": {"low": 84, "avg": 103, "allInLow": 102, "availableSeats": 4, "isEstimate": true}, "300": {"low": 69, "avg": 86, "allInLow": 84, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "movements-palladium-2027", "title": "Movements", "artistName": "Movements", "subtitle": "Alternative / Post-Hardcore · The Palladium Worcester", "category": "Punk / Hardcore", "genre": "punk_hardcore", "eventDate": "2027-04-30T23:30:00Z", "eventDateLabel": "Fri, Apr 30, 2027 · 7:30 PM", "dropDate": "2026-12-10T15:00:00Z", "status": "on_sale", "priorityScore": 82, "preferredTier": "floor", "accentColor": "#38bdf8", "priceSource": "sample", "agePolicy": "All Ages", "tags": ["The Palladium", "Friday", "Sample Prices"], "notes": "Verified The Palladium date (Apr 30, 2027). Comparison prices are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 61, "avg": 75, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "100": {"low": 52, "avg": 65, "allInLow": 61, "availableSeats": 6, "isEstimate": true}, "200": {"low": 58, "avg": 72, "allInLow": 69, "availableSeats": 4, "isEstimate": true}, "300": {"low": 48, "avg": 60, "allInLow": 56, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 58, "avg": 71, "allInLow": 68, "availableSeats": 4, "isEstimate": true}, "100": {"low": 49, "avg": 61, "allInLow": 58, "availableSeats": 6, "isEstimate": true}, "200": {"low": 55, "avg": 68, "allInLow": 65, "availableSeats": 4, "isEstimate": true}, "300": {"low": 45, "avg": 56, "allInLow": 53, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Movements+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 64, "avg": 78, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "100": {"low": 54, "avg": 68, "allInLow": 65, "availableSeats": 6, "isEstimate": true}, "200": {"low": 60, "avg": 75, "allInLow": 73, "availableSeats": 4, "isEstimate": true}, "300": {"low": 50, "avg": 62, "allInLow": 60, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Movements+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 63, "avg": 77, "allInLow": 76, "availableSeats": 4, "isEstimate": true}, "100": {"low": 53, "avg": 66, "allInLow": 65, "availableSeats": 6, "isEstimate": true}, "200": {"low": 59, "avg": 73, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "300": {"low": 49, "avg": 61, "allInLow": 59, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "shadow-of-intent-palladium-2027", "title": "Shadow of Intent w/ Archspire", "artistName": "Shadow of Intent", "subtitle": "North American Tour 2027 · The Palladium Worcester", "category": "Metal / Rock", "genre": "rock_metal", "eventDate": "2027-05-22T23:00:00Z", "eventDateLabel": "Sat, May 22, 2027 · 7:00 PM", "dropDate": "2026-12-12T15:00:00Z", "status": "on_sale", "priorityScore": 84, "preferredTier": "floor", "accentColor": "#a855f7", "priceSource": "sample", "agePolicy": "All Ages", "tags": ["The Palladium", "Deathcore", "Sample Prices"], "notes": "Verified The Palladium tour stop (May 22, 2027). Comparison prices are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "estFeePct": 0.18, "tiers": {"floor": {"low": 67, "avg": 83, "allInLow": 79, "availableSeats": 4, "isEstimate": true}, "100": {"low": 57, "avg": 71, "allInLow": 67, "availableSeats": 6, "isEstimate": true}, "200": {"low": 64, "avg": 79, "allInLow": 75, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 66, "allInLow": 62, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/the-palladium/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 64, "avg": 78, "allInLow": 75, "availableSeats": 4, "isEstimate": true}, "100": {"low": 54, "avg": 68, "allInLow": 64, "availableSeats": 6, "isEstimate": true}, "200": {"low": 60, "avg": 75, "allInLow": 71, "availableSeats": 4, "isEstimate": true}, "300": {"low": 50, "avg": 62, "allInLow": 59, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Shadow+of+Intent+Archspire+Worcester", "estFeePct": 0.21, "tiers": {"floor": {"low": 70, "avg": 86, "allInLow": 84, "availableSeats": 4, "isEstimate": true}, "100": {"low": 59, "avg": 74, "allInLow": 71, "availableSeats": 6, "isEstimate": true}, "200": {"low": 66, "avg": 81, "allInLow": 80, "availableSeats": 4, "isEstimate": true}, "300": {"low": 54, "avg": 68, "allInLow": 66, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Shadow+of+Intent+Archspire+Worcester", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 68, "avg": 84, "allInLow": 83, "availableSeats": 4, "isEstimate": true}, "100": {"low": 58, "avg": 72, "allInLow": 71, "availableSeats": 6, "isEstimate": true}, "200": {"low": 65, "avg": 80, "allInLow": 79, "availableSeats": 4, "isEstimate": true}, "300": {"low": 53, "avg": 67, "allInLow": 65, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "worcester", "venue": "The Palladium", "city": "Worcester, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~50 min from Johnston, RI", "doorsTime": "Doors typically 60 min prior", "venueUrl": "https://www.ticketmaster.com/palladium-tickets-worcester/venue/8513", "parkingTransitTip": "Rt 146 N from Johnston (~50 min); Main St garages & street parking nearby", "bagPolicy": "Small bags/clutches preferred; no large backpacks or outside items", "parkingPriceEst": "$15–$30 (garage / street est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=The+Palladium+Worcester%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=261+Main+St+Worcester%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=The+Palladium+Worcester+bag+policy+doors+FAQ"}, {"id": "backyard-boys-podcast-watch-2027", "title": "Backyard Boys Podcast — Live Tour Watch", "artistName": "Backyard Boys Podcast", "subtitle": "Tour Watch Placeholder · No 2027 Dates Announced Yet", "category": "Podcasts", "hub": "podcasts", "genre": "podcasts", "region": "national", "venue": "TBD (Tour Watch)", "city": "US / New England", "eventDate": "2027-09-01T23:00:00Z", "eventDateLabel": "TBD (Watching 2027)", "dropDate": "2027-02-01T15:00:00Z", "status": "dropping_soon", "priorityScore": 94, "preferredTier": "floor", "accentColor": "#f43f5e", "priceSource": "sample", "floorLabel": "Front Row / VIP", "driveFromJohnston": "TBD (Watching RI/MA/National)", "doorsTime": "TBD", "agePolicy": "Typically 18+/21+", "venueUrl": "https://www.google.com/search?q=Backyard+Boys+Podcast+live+tour+tickets+2027", "parkingTransitTip": "Check venue upon tour announcement", "bagPolicy": "Standard venue rules", "parkingPriceEst": "TBD", "parkingUrl": "https://spothero.com/", "directionsUrl": "https://www.google.com/search?q=Backyard+Boys+Podcast+live+show+Boston+Providence", "transitUrl": "https://www.google.com/search?q=Backyard+Boys+Podcast+live+tour", "policyUrl": "https://www.google.com/search?q=Backyard+Boys+Podcast+tour+2027", "tags": ["Podcast", "Tour Watch", "Placeholder"], "notes": "No confirmed live tour dates found publicly yet for Backyard Boys Podcast. Use Full Tour ↗ to check Ticketmaster, SeatGeek, StubHub, Vivid Seats, and Bandsintown instantly.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Backyard+Boys+Podcast", "estFeePct": 0.18, "tiers": {"floor": {"low": 68, "avg": 84, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "100": {"low": 58, "avg": 72, "allInLow": 68, "availableSeats": 6, "isEstimate": true}, "200": {"low": 65, "avg": 80, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "300": {"low": 53, "avg": 67, "allInLow": 63, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Backyard+Boys+Podcast", "estFeePct": 0.18, "tiers": {"floor": {"low": 65, "avg": 80, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "100": {"low": 55, "avg": 69, "allInLow": 65, "availableSeats": 6, "isEstimate": true}, "200": {"low": 62, "avg": 76, "allInLow": 73, "availableSeats": 4, "isEstimate": true}, "300": {"low": 51, "avg": 63, "allInLow": 60, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Backyard+Boys+Podcast", "estFeePct": 0.21, "tiers": {"floor": {"low": 71, "avg": 87, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "100": {"low": 60, "avg": 75, "allInLow": 73, "availableSeats": 6, "isEstimate": true}, "200": {"low": 67, "avg": 83, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "300": {"low": 55, "avg": 69, "allInLow": 67, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Backyard+Boys+Podcast", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 70, "avg": 86, "allInLow": 85, "availableSeats": 4, "isEstimate": true}, "100": {"low": 59, "avg": 74, "allInLow": 72, "availableSeats": 6, "isEstimate": true}, "200": {"low": 66, "avg": 81, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "300": {"low": 54, "avg": 68, "allInLow": 66, "availableSeats": 8, "isEstimate": true}}}}}, {"id": "kill-tony-boston-2027", "title": "Killers of Kill Tony (Boston)", "artistName": "Kill Tony", "subtitle": "Live Comedy Podcast Tour · Boch Center Wang Theatre", "category": "Podcasts", "hub": "podcasts", "genre": "podcasts", "region": "boston", "venue": "Boch Center - Wang Theatre", "city": "Boston, MA", "eventDate": "2027-04-24T23:00:00Z", "eventDateLabel": "Sat, Apr 24, 2027 · 7:00 PM", "dropDate": "2026-11-15T15:00:00Z", "status": "on_sale", "priorityScore": 91, "preferredTier": "floor", "accentColor": "#f59e0b", "priceSource": "verified-partial", "floorLabel": "Orchestra / Floor", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min prior", "agePolicy": "18+ / 21+ check venue", "venueUrl": "https://www.bochcenter.org/events", "parkingTransitTip": "Theater District Boston (Orange Line Tufts Medical / Green Line Boylston)", "bagPolicy": "Small clutches/bags only; possible phone pouch policy", "parkingPriceEst": "$25–$45 (Tremont garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Wang+Theatre+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=270+Tremont+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=270+Tremont+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Boch+Center+Wang+Theatre+bag+policy", "tags": ["Podcast", "Local Boston", "From $86"], "notes": "Verified Killers of Kill Tony Boston stop (from $86 listing). Other marketplace tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Killers+of+Kill+Tony+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 105, "avg": 129, "allInLow": 124, "availableSeats": 4, "isEstimate": true}, "100": {"low": 89, "avg": 111, "allInLow": 105, "availableSeats": 6, "isEstimate": true}, "200": {"low": 100, "avg": 123, "allInLow": 118, "availableSeats": 4, "isEstimate": true}, "300": {"low": 82, "avg": 102, "allInLow": 97, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Killers+of+Kill+Tony+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 101, "avg": 125, "allInLow": 120, "availableSeats": 4, "isEstimate": true}, "100": {"low": 86, "avg": 108, "allInLow": 101, "availableSeats": 6, "isEstimate": false}, "200": {"low": 96, "avg": 119, "allInLow": 114, "availableSeats": 4, "isEstimate": true}, "300": {"low": 79, "avg": 99, "allInLow": 93, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Killers+of+Kill+Tony+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 107, "avg": 132, "allInLow": 130, "availableSeats": 4, "isEstimate": true}, "100": {"low": 91, "avg": 114, "allInLow": 110, "availableSeats": 6, "isEstimate": true}, "200": {"low": 102, "avg": 126, "allInLow": 123, "availableSeats": 4, "isEstimate": true}, "300": {"low": 84, "avg": 105, "allInLow": 101, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Killers+of+Kill+Tony+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 106, "avg": 130, "allInLow": 130, "availableSeats": 4, "isEstimate": true}, "100": {"low": 90, "avg": 112, "allInLow": 110, "availableSeats": 6, "isEstimate": true}, "200": {"low": 101, "avg": 124, "allInLow": 123, "availableSeats": 4, "isEstimate": true}, "300": {"low": 83, "avg": 103, "allInLow": 101, "availableSeats": 8, "isEstimate": true}}}}}, {"id": "kill-tony-austin-nye-2026", "title": "Kill Tony — NYE Live (Austin)", "artistName": "Kill Tony", "subtitle": "Live Comedy Podcast · Moody Center ATX", "category": "Podcasts", "hub": "podcasts", "genre": "podcasts", "region": "national", "venue": "Moody Center", "city": "Austin, TX", "eventDate": "2027-01-01T01:00:00Z", "eventDateLabel": "Thu, Dec 31, 2026 · 7:00 PM", "dropDate": "2026-10-01T15:00:00Z", "status": "on_sale", "priorityScore": 87, "preferredTier": "floor", "accentColor": "#f59e0b", "priceSource": "verified-partial", "floorLabel": "Floor / Lower", "driveFromJohnston": "Travel / flight", "doorsTime": "Doors ~60 min prior", "agePolicy": "18+", "venueUrl": "https://moodycenteratx.com/events/", "parkingTransitTip": "Campus garages / rideshare drop-off near Moody Center", "bagPolicy": "Clear bag / small clutch policy", "parkingPriceEst": "$25–$50 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Moody+Center+Austin%2C+TX", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Moody+Center+Austin%2C+TX", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Moody+Center+Austin%2C+TX&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Moody+Center+Austin+bag+policy", "tags": ["Podcast", "National", "From $89"], "notes": "Verified NYE Kill Tony live taping at Moody Center (from $89 listing).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Kill+Tony+Austin", "estFeePct": 0.18, "tiers": {"floor": {"low": 109, "avg": 133, "allInLow": 128, "availableSeats": 4, "isEstimate": true}, "100": {"low": 92, "avg": 115, "allInLow": 109, "availableSeats": 6, "isEstimate": true}, "200": {"low": 103, "avg": 127, "allInLow": 122, "availableSeats": 4, "isEstimate": true}, "300": {"low": 85, "avg": 106, "allInLow": 100, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Kill+Tony+Austin", "estFeePct": 0.18, "tiers": {"floor": {"low": 105, "avg": 129, "allInLow": 124, "availableSeats": 4, "isEstimate": true}, "100": {"low": 89, "avg": 111, "allInLow": 105, "availableSeats": 6, "isEstimate": false}, "200": {"low": 100, "avg": 123, "allInLow": 118, "availableSeats": 4, "isEstimate": true}, "300": {"low": 82, "avg": 102, "allInLow": 97, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Kill+Tony+Austin+Moody+Center", "estFeePct": 0.21, "tiers": {"floor": {"low": 111, "avg": 136, "allInLow": 134, "availableSeats": 4, "isEstimate": true}, "100": {"low": 94, "avg": 118, "allInLow": 114, "availableSeats": 6, "isEstimate": true}, "200": {"low": 105, "avg": 130, "allInLow": 127, "availableSeats": 4, "isEstimate": true}, "300": {"low": 86, "avg": 108, "allInLow": 105, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Kill+Tony+Austin+Moody+Center", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 110, "avg": 135, "allInLow": 134, "availableSeats": 4, "isEstimate": true}, "100": {"low": 93, "avg": 116, "allInLow": 113, "availableSeats": 6, "isEstimate": true}, "200": {"low": 104, "avg": 128, "allInLow": 127, "availableSeats": 4, "isEstimate": true}, "300": {"low": 86, "avg": 107, "allInLow": 104, "availableSeats": 8, "isEstimate": true}}}}}, {"id": "kill-tony-orlando-2027", "title": "Killers of Kill Tony (Orlando)", "artistName": "Kill Tony", "subtitle": "Live Comedy Podcast Tour · Hard Rock Live Orlando", "category": "Podcasts", "hub": "podcasts", "genre": "podcasts", "region": "national", "venue": "Hard Rock Live", "city": "Orlando, FL", "eventDate": "2027-01-24T01:00:00Z", "eventDateLabel": "Sat, Jan 23, 2027 · 8:00 PM", "dropDate": "2026-10-15T15:00:00Z", "status": "on_sale", "priorityScore": 80, "preferredTier": "floor", "accentColor": "#f59e0b", "priceSource": "verified-partial", "floorLabel": "Floor / Pit", "driveFromJohnston": "Travel / flight", "doorsTime": "Doors ~60 min prior", "agePolicy": "18+", "venueUrl": "https://www.hardrock.com/live/locations/orlando/", "parkingTransitTip": "Universal CityWalk garage parking", "bagPolicy": "Small bags only", "parkingPriceEst": "$30–$45 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Hard+Rock+Live+Orlando%2C+FL", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Hard+Rock+Live+Orlando%2C+FL", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Hard+Rock+Live+Orlando%2C+FL&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Hard+Rock+Live+Orlando+bag+policy", "tags": ["Podcast", "National", "From $109"], "notes": "Verified Killers of Kill Tony tour stop (from $109 listing).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Killers+of+Kill+Tony+Orlando", "estFeePct": 0.18, "tiers": {"floor": {"low": 132, "avg": 162, "allInLow": 156, "availableSeats": 4, "isEstimate": true}, "100": {"low": 112, "avg": 140, "allInLow": 132, "availableSeats": 6, "isEstimate": true}, "200": {"low": 125, "avg": 155, "allInLow": 148, "availableSeats": 4, "isEstimate": true}, "300": {"low": 103, "avg": 129, "allInLow": 122, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Killers+of+Kill+Tony+Orlando", "estFeePct": 0.18, "tiers": {"floor": {"low": 129, "avg": 158, "allInLow": 152, "availableSeats": 4, "isEstimate": true}, "100": {"low": 109, "avg": 136, "allInLow": 129, "availableSeats": 6, "isEstimate": false}, "200": {"low": 122, "avg": 150, "allInLow": 144, "availableSeats": 4, "isEstimate": true}, "300": {"low": 100, "avg": 125, "allInLow": 118, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Killers+of+Kill+Tony+Orlando", "estFeePct": 0.21, "tiers": {"floor": {"low": 135, "avg": 165, "allInLow": 163, "availableSeats": 4, "isEstimate": true}, "100": {"low": 114, "avg": 142, "allInLow": 138, "availableSeats": 6, "isEstimate": true}, "200": {"low": 128, "avg": 157, "allInLow": 154, "availableSeats": 4, "isEstimate": true}, "300": {"low": 105, "avg": 131, "allInLow": 127, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Killers+of+Kill+Tony+Orlando", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 133, "avg": 164, "allInLow": 163, "availableSeats": 4, "isEstimate": true}, "100": {"low": 113, "avg": 141, "allInLow": 138, "availableSeats": 6, "isEstimate": true}, "200": {"low": 127, "avg": 156, "allInLow": 154, "availableSeats": 4, "isEstimate": true}, "300": {"low": 104, "avg": 130, "allInLow": 127, "availableSeats": 8, "isEstimate": true}}}}}, {"id": "kill-tony-oakland-2027", "title": "Killers of Kill Tony (Oakland)", "artistName": "Kill Tony", "subtitle": "Live Comedy Podcast Tour · Paramount Theatre Oakland", "category": "Podcasts", "hub": "podcasts", "genre": "podcasts", "region": "national", "venue": "Paramount Theatre", "city": "Oakland, CA", "eventDate": "2027-02-14T03:00:00Z", "eventDateLabel": "Sat, Feb 13, 2027 · 7:00 PM", "dropDate": "2026-10-15T15:00:00Z", "status": "on_sale", "priorityScore": 79, "preferredTier": "floor", "accentColor": "#f59e0b", "priceSource": "verified-partial", "floorLabel": "Orchestra / Floor", "driveFromJohnston": "Travel / flight", "doorsTime": "Doors ~60 min prior", "agePolicy": "18+", "venueUrl": "https://www.paramountoakland.org/", "parkingTransitTip": "BART 19th St Oakland station right outside", "bagPolicy": "Small bags only", "parkingPriceEst": "$20–$35 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Paramount+Theatre+Oakland%2C+CA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&destination=Paramount+Theatre+Oakland%2C+CA", "transitUrl": "https://www.google.com/maps/dir/?api=1&destination=Paramount+Theatre+Oakland%2C+CA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=Paramount+Theatre+Oakland+bag+policy", "tags": ["Podcast", "National", "From $56"], "notes": "Verified Killers of Kill Tony tour stop (from $56 listing).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Killers+of+Kill+Tony+Oakland", "estFeePct": 0.18, "tiers": {"floor": {"low": 70, "avg": 86, "allInLow": 82, "availableSeats": 4, "isEstimate": true}, "100": {"low": 59, "avg": 74, "allInLow": 70, "availableSeats": 6, "isEstimate": true}, "200": {"low": 66, "avg": 81, "allInLow": 78, "availableSeats": 4, "isEstimate": true}, "300": {"low": 54, "avg": 68, "allInLow": 64, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Killers+of+Kill+Tony+Oakland", "estFeePct": 0.18, "tiers": {"floor": {"low": 66, "avg": 81, "allInLow": 78, "availableSeats": 4, "isEstimate": true}, "100": {"low": 56, "avg": 70, "allInLow": 66, "availableSeats": 6, "isEstimate": false}, "200": {"low": 63, "avg": 77, "allInLow": 74, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 64, "allInLow": 61, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Killers+of+Kill+Tony+Oakland", "estFeePct": 0.21, "tiers": {"floor": {"low": 72, "avg": 88, "allInLow": 87, "availableSeats": 4, "isEstimate": true}, "100": {"low": 61, "avg": 76, "allInLow": 74, "availableSeats": 6, "isEstimate": true}, "200": {"low": 68, "avg": 84, "allInLow": 83, "availableSeats": 4, "isEstimate": true}, "300": {"low": 56, "avg": 70, "allInLow": 68, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Killers+of+Kill+Tony+Oakland", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 71, "avg": 87, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "100": {"low": 60, "avg": 75, "allInLow": 73, "availableSeats": 6, "isEstimate": true}, "200": {"low": 67, "avg": 83, "allInLow": 82, "availableSeats": 4, "isEstimate": true}, "300": {"low": 55, "avg": 69, "allInLow": 67, "availableSeats": 8, "isEstimate": true}}}}}, {"id": "thursday-fete-2027", "title": "Thursday w/ Titus Andronicus", "artistName": "Thursday", "subtitle": "All Ages · Fete Music Hall · $30 ADV Face", "category": "Punk / Hardcore", "genre": "punk_hardcore", "eventDate": "2027-01-24T00:30:00Z", "eventDateLabel": "Sat, Jan 23, 2027 · 7:30 PM", "dropDate": "2026-11-01T15:00:00Z", "status": "on_sale", "priorityScore": 84, "preferredTier": "floor", "accentColor": "#f43f5e", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["Local PVD", "Fete", "From $30 ADV"], "notes": "Verified Fete Music Hall face price ($30 ADV / $35). Resale tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.fetemusic.com/all-shows", "estFeePct": 0.18, "tiers": {"floor": {"low": 41, "avg": 51, "allInLow": 49, "availableSeats": 4, "isEstimate": true}, "100": {"low": 34, "avg": 43, "allInLow": 40, "availableSeats": 6, "isEstimate": true}, "200": {"low": 39, "avg": 48, "allInLow": 46, "availableSeats": 4, "isEstimate": true}, "300": {"low": 32, "avg": 39, "allInLow": 38, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Thursday+Providence", "estFeePct": 0.18, "tiers": {"floor": {"low": 37, "avg": 45, "allInLow": 43, "availableSeats": 4, "isEstimate": true}, "100": {"low": 30, "avg": 38, "allInLow": 35, "availableSeats": 6, "isEstimate": false}, "200": {"low": 34, "avg": 42, "allInLow": 40, "availableSeats": 4, "isEstimate": true}, "300": {"low": 28, "avg": 35, "allInLow": 33, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Thursday+Titus+Andronicus+Providence", "estFeePct": 0.21, "tiers": {"floor": {"low": 44, "avg": 54, "allInLow": 53, "availableSeats": 4, "isEstimate": true}, "100": {"low": 36, "avg": 45, "allInLow": 44, "availableSeats": 6, "isEstimate": true}, "200": {"low": 41, "avg": 50, "allInLow": 50, "availableSeats": 4, "isEstimate": true}, "300": {"low": 34, "avg": 42, "allInLow": 41, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Thursday+Titus+Andronicus+Providence", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 43, "avg": 52, "allInLow": 52, "availableSeats": 4, "isEstimate": true}, "100": {"low": 35, "avg": 44, "allInLow": 43, "availableSeats": 6, "isEstimate": true}, "200": {"low": 40, "avg": 49, "allInLow": 49, "availableSeats": 4, "isEstimate": true}, "300": {"low": 33, "avg": 41, "allInLow": 40, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "providence", "venue": "Fete Music Hall", "city": "Providence, RI", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~10 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.fetemusic.com/all-shows", "parkingTransitTip": "Olneyville Square, ~10 min from Johnston; free street & nearby lot parking", "bagPolicy": "Small bags subject to check; no backpacks", "parkingPriceEst": "Free–$10 (street / lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Fete+Music+Hall+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=103+Dike+St+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=103+Dike+St+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.fetemusic.com/all-shows"}, {"id": "ty-segall-fete-2027", "title": "Ty Segall", "artistName": "Ty Segall", "subtitle": "All Ages · Fete Music Hall · $35 ADV Face", "category": "Rock / Metal", "genre": "rock_metal", "eventDate": "2027-04-18T01:00:00Z", "eventDateLabel": "Sat, Apr 17, 2027 · 8:00 PM", "dropDate": "2026-11-20T15:00:00Z", "status": "on_sale", "priorityScore": 80, "preferredTier": "floor", "accentColor": "#f97316", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["Local PVD", "Fete", "From $35 ADV"], "notes": "Verified Fete Music Hall face price ($35 ADV / $40 DOS). Resale tiers are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.fetemusic.com/all-shows", "estFeePct": 0.18, "tiers": {"floor": {"low": 48, "avg": 58, "allInLow": 56, "availableSeats": 4, "isEstimate": true}, "100": {"low": 39, "avg": 49, "allInLow": 46, "availableSeats": 6, "isEstimate": true}, "200": {"low": 44, "avg": 55, "allInLow": 52, "availableSeats": 4, "isEstimate": true}, "300": {"low": 37, "avg": 45, "allInLow": 43, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/search?search=Ty+Segall+Providence", "estFeePct": 0.18, "tiers": {"floor": {"low": 43, "avg": 52, "allInLow": 50, "availableSeats": 4, "isEstimate": true}, "100": {"low": 35, "avg": 44, "allInLow": 41, "availableSeats": 6, "isEstimate": false}, "200": {"low": 40, "avg": 49, "allInLow": 47, "availableSeats": 4, "isEstimate": true}, "300": {"low": 33, "avg": 41, "allInLow": 39, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Ty+Segall+Providence", "estFeePct": 0.21, "tiers": {"floor": {"low": 50, "avg": 62, "allInLow": 61, "availableSeats": 4, "isEstimate": true}, "100": {"low": 41, "avg": 52, "allInLow": 50, "availableSeats": 6, "isEstimate": true}, "200": {"low": 47, "avg": 57, "allInLow": 57, "availableSeats": 4, "isEstimate": true}, "300": {"low": 39, "avg": 48, "allInLow": 47, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Ty+Segall+Providence", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 49, "avg": 60, "allInLow": 60, "availableSeats": 4, "isEstimate": true}, "100": {"low": 40, "avg": 50, "allInLow": 49, "availableSeats": 6, "isEstimate": true}, "200": {"low": 46, "avg": 56, "allInLow": 56, "availableSeats": 4, "isEstimate": true}, "300": {"low": 38, "avg": 46, "allInLow": 46, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "providence", "venue": "Fete Music Hall", "city": "Providence, RI", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~10 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.fetemusic.com/all-shows", "parkingTransitTip": "Olneyville Square, ~10 min from Johnston; free street & nearby lot parking", "bagPolicy": "Small bags subject to check; no backpacks", "parkingPriceEst": "Free–$10 (street / lot est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Fete+Music+Hall+Providence%2C+RI", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=103+Dike+St+Providence%2C+RI&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=103+Dike+St+Providence%2C+RI&travelmode=transit", "policyUrl": "https://www.fetemusic.com/all-shows"}, {"id": "govt-mule-mgm-2026", "title": "Gov't Mule — NYE (18+)", "artistName": "Gov't Mule", "subtitle": "New Year’s Eve · SeatGeek From $46", "category": "Rock / Metal", "genre": "rock_metal", "eventDate": "2027-01-01T01:00:00Z", "eventDateLabel": "Thu, Dec 31, 2026 · 8:00 PM", "dropDate": "2026-10-01T15:00:00Z", "status": "on_sale", "priorityScore": 82, "preferredTier": "floor", "accentColor": "#f59e0b", "priceSource": "verified-partial", "agePolicy": "18+", "tags": ["MGM Fenway", "NYE", "From $46 SG"], "notes": "Verified MGM Music Hall NYE show (SeatGeek from $46).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 61, "avg": 75, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "100": {"low": 50, "avg": 63, "allInLow": 59, "availableSeats": 6, "isEstimate": true}, "200": {"low": 57, "avg": 70, "allInLow": 67, "availableSeats": 4, "isEstimate": true}, "300": {"low": 47, "avg": 58, "allInLow": 55, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 56, "avg": 69, "allInLow": 66, "availableSeats": 4, "isEstimate": true}, "100": {"low": 46, "avg": 58, "allInLow": 54, "availableSeats": 6, "isEstimate": false}, "200": {"low": 52, "avg": 64, "allInLow": 62, "availableSeats": 4, "isEstimate": true}, "300": {"low": 43, "avg": 53, "allInLow": 51, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Govt+Mule+Boston+MGM", "estFeePct": 0.21, "tiers": {"floor": {"low": 63, "avg": 78, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "100": {"low": 52, "avg": 66, "allInLow": 63, "availableSeats": 6, "isEstimate": true}, "200": {"low": 59, "avg": 73, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "300": {"low": 49, "avg": 60, "allInLow": 59, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Govt+Mule+Boston+MGM", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 62, "avg": 76, "allInLow": 76, "availableSeats": 4, "isEstimate": true}, "100": {"low": 51, "avg": 64, "allInLow": 62, "availableSeats": 6, "isEstimate": true}, "200": {"low": 58, "avg": 71, "allInLow": 71, "availableSeats": 4, "isEstimate": true}, "300": {"low": 48, "avg": 59, "allInLow": 58, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "xscape-mgm-2027", "title": "The Xscape Room Tour", "artistName": "Xscape", "subtitle": "w/ Lloyd & Eric Benet · SeatGeek From $60", "category": "Hip-Hop / R&B", "genre": "hiphop_rnb", "eventDate": "2027-01-24T01:00:00Z", "eventDateLabel": "Sat, Jan 23, 2027 · 8:00 PM", "dropDate": "2026-11-01T15:00:00Z", "status": "on_sale", "priorityScore": 81, "preferredTier": "floor", "accentColor": "#a855f7", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "R&B", "From $60 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $60).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 78, "avg": 96, "allInLow": 92, "availableSeats": 4, "isEstimate": true}, "100": {"low": 64, "avg": 81, "allInLow": 76, "availableSeats": 6, "isEstimate": true}, "200": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "300": {"low": 60, "avg": 74, "allInLow": 71, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "100": {"low": 60, "avg": 76, "allInLow": 71, "availableSeats": 6, "isEstimate": false}, "200": {"low": 68, "avg": 84, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "300": {"low": 56, "avg": 70, "allInLow": 67, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Xscape+Lloyd+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 81, "avg": 99, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 66, "avg": 83, "allInLow": 80, "availableSeats": 6, "isEstimate": true}, "200": {"low": 75, "avg": 92, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "300": {"low": 62, "avg": 77, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Xscape+Lloyd+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 79, "avg": 98, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 65, "avg": 82, "allInLow": 79, "availableSeats": 6, "isEstimate": true}, "200": {"low": 74, "avg": 91, "allInLow": 90, "availableSeats": 4, "isEstimate": true}, "300": {"low": 61, "avg": 75, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "boyz-ii-men-mgm-2027", "title": "Boyz II Men", "artistName": "Boyz II Men", "subtitle": "Friday Night · SeatGeek From $82", "category": "Hip-Hop / R&B", "genre": "hiphop_rnb", "eventDate": "2027-02-06T01:00:00Z", "eventDateLabel": "Fri, Feb 5, 2027 · 8:00 PM", "dropDate": "2026-11-05T15:00:00Z", "status": "on_sale", "priorityScore": 85, "preferredTier": "floor", "accentColor": "#ec4899", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "R&B", "From $82 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $82).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 105, "avg": 129, "allInLow": 124, "availableSeats": 4, "isEstimate": true}, "100": {"low": 86, "avg": 108, "allInLow": 101, "availableSeats": 6, "isEstimate": true}, "200": {"low": 98, "avg": 120, "allInLow": 116, "availableSeats": 4, "isEstimate": true}, "300": {"low": 81, "avg": 100, "allInLow": 95, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 100, "avg": 123, "allInLow": 118, "availableSeats": 4, "isEstimate": true}, "100": {"low": 82, "avg": 103, "allInLow": 97, "availableSeats": 6, "isEstimate": false}, "200": {"low": 93, "avg": 115, "allInLow": 110, "availableSeats": 4, "isEstimate": true}, "300": {"low": 77, "avg": 95, "allInLow": 91, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Boyz+II+Men+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 107, "avg": 132, "allInLow": 130, "availableSeats": 4, "isEstimate": true}, "100": {"low": 88, "avg": 111, "allInLow": 106, "availableSeats": 6, "isEstimate": true}, "200": {"low": 100, "avg": 123, "allInLow": 121, "availableSeats": 4, "isEstimate": true}, "300": {"low": 83, "avg": 102, "allInLow": 100, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boyz+II+Men+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 106, "avg": 130, "allInLow": 129, "availableSeats": 4, "isEstimate": true}, "100": {"low": 87, "avg": 110, "allInLow": 106, "availableSeats": 6, "isEstimate": true}, "200": {"low": 99, "avg": 122, "allInLow": 121, "availableSeats": 4, "isEstimate": true}, "300": {"low": 82, "avg": 101, "allInLow": 100, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "dylan-scott-mgm-2027", "title": "Dylan Scott w/ Graham Barham", "artistName": "Dylan Scott", "subtitle": "Country Night · SeatGeek From $50", "category": "Country", "genre": "country", "eventDate": "2027-02-07T01:00:00Z", "eventDateLabel": "Sat, Feb 6, 2027 · 8:00 PM", "dropDate": "2026-11-10T15:00:00Z", "status": "on_sale", "priorityScore": 80, "preferredTier": "floor", "accentColor": "#22c55e", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "Country", "From $50 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $50).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 66, "avg": 81, "allInLow": 78, "availableSeats": 4, "isEstimate": true}, "100": {"low": 54, "avg": 68, "allInLow": 64, "availableSeats": 6, "isEstimate": true}, "200": {"low": 62, "avg": 76, "allInLow": 73, "availableSeats": 4, "isEstimate": true}, "300": {"low": 51, "avg": 63, "allInLow": 60, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 61, "avg": 75, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "100": {"low": 50, "avg": 63, "allInLow": 59, "availableSeats": 6, "isEstimate": false}, "200": {"low": 57, "avg": 70, "allInLow": 67, "availableSeats": 4, "isEstimate": true}, "300": {"low": 47, "avg": 58, "allInLow": 55, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Dylan+Scott+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 68, "avg": 84, "allInLow": 83, "availableSeats": 4, "isEstimate": true}, "100": {"low": 56, "avg": 71, "allInLow": 68, "availableSeats": 6, "isEstimate": true}, "200": {"low": 64, "avg": 78, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "300": {"low": 53, "avg": 65, "allInLow": 64, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Dylan+Scott+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 67, "avg": 82, "allInLow": 82, "availableSeats": 4, "isEstimate": true}, "100": {"low": 55, "avg": 69, "allInLow": 67, "availableSeats": 6, "isEstimate": true}, "200": {"low": 63, "avg": 77, "allInLow": 76, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 64, "allInLow": 63, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "alan-walker-mgm-2027", "title": "Alan Walker: Legend of Atlantis", "artistName": "Alan Walker", "subtitle": "w/ TELYKAST · SeatGeek From $60", "category": "EDM / Alt", "genre": "edm_alt", "eventDate": "2027-02-11T00:00:00Z", "eventDateLabel": "Wed, Feb 10, 2027 · 7:00 PM", "dropDate": "2026-11-12T15:00:00Z", "status": "on_sale", "priorityScore": 83, "preferredTier": "floor", "accentColor": "#06b6d4", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "EDM", "From $60 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $60).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 78, "avg": 96, "allInLow": 92, "availableSeats": 4, "isEstimate": true}, "100": {"low": 64, "avg": 81, "allInLow": 76, "availableSeats": 6, "isEstimate": true}, "200": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "300": {"low": 60, "avg": 74, "allInLow": 71, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "100": {"low": 60, "avg": 76, "allInLow": 71, "availableSeats": 6, "isEstimate": false}, "200": {"low": 68, "avg": 84, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "300": {"low": 56, "avg": 70, "allInLow": 67, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Alan+Walker+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 81, "avg": 99, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 66, "avg": 83, "allInLow": 80, "availableSeats": 6, "isEstimate": true}, "200": {"low": 75, "avg": 92, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "300": {"low": 62, "avg": 77, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Alan+Walker+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 79, "avg": 98, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 65, "avg": 82, "allInLow": 79, "availableSeats": 6, "isEstimate": true}, "200": {"low": 74, "avg": 91, "allInLow": 90, "availableSeats": 4, "isEstimate": true}, "300": {"low": 61, "avg": 75, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "flo-mgm-2027", "title": "FLO — Therapy At The Club Tour", "artistName": "FLO", "subtitle": "MGM Music Hall · SeatGeek From $49", "category": "Hip-Hop / R&B", "genre": "hiphop_rnb", "eventDate": "2027-02-13T01:00:00Z", "eventDateLabel": "Fri, Feb 12, 2027 · 8:00 PM", "dropDate": "2026-11-14T15:00:00Z", "status": "on_sale", "priorityScore": 78, "preferredTier": "floor", "accentColor": "#f43f5e", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "R&B", "From $49 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $49).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 65, "avg": 80, "allInLow": 76, "availableSeats": 4, "isEstimate": true}, "100": {"low": 53, "avg": 67, "allInLow": 63, "availableSeats": 6, "isEstimate": true}, "200": {"low": 60, "avg": 74, "allInLow": 71, "availableSeats": 4, "isEstimate": true}, "300": {"low": 50, "avg": 61, "allInLow": 59, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 60, "avg": 74, "allInLow": 71, "availableSeats": 4, "isEstimate": true}, "100": {"low": 49, "avg": 62, "allInLow": 58, "availableSeats": 6, "isEstimate": false}, "200": {"low": 56, "avg": 69, "allInLow": 66, "availableSeats": 4, "isEstimate": true}, "300": {"low": 46, "avg": 57, "allInLow": 54, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=FLO+Boston+MGM", "estFeePct": 0.21, "tiers": {"floor": {"low": 67, "avg": 82, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "100": {"low": 55, "avg": 69, "allInLow": 67, "availableSeats": 6, "isEstimate": true}, "200": {"low": 63, "avg": 77, "allInLow": 76, "availableSeats": 4, "isEstimate": true}, "300": {"low": 52, "avg": 64, "allInLow": 63, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=FLO+Boston+MGM", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 66, "avg": 81, "allInLow": 80, "availableSeats": 4, "isEstimate": true}, "100": {"low": 54, "avg": 68, "allInLow": 66, "availableSeats": 6, "isEstimate": true}, "200": {"low": 62, "avg": 76, "allInLow": 75, "availableSeats": 4, "isEstimate": true}, "300": {"low": 51, "avg": 63, "allInLow": 62, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "state-radio-mgm-2027", "title": "State Radio", "artistName": "State Radio", "subtitle": "Saturday Night · SeatGeek From $47", "category": "Pop / Indie", "genre": "pop_indie", "eventDate": "2027-02-14T01:00:00Z", "eventDateLabel": "Sat, Feb 13, 2027 · 8:00 PM", "dropDate": "2026-11-15T15:00:00Z", "status": "on_sale", "priorityScore": 79, "preferredTier": "floor", "accentColor": "#38bdf8", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "Indie", "From $47 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $47).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 62, "avg": 76, "allInLow": 73, "availableSeats": 4, "isEstimate": true}, "100": {"low": 51, "avg": 64, "allInLow": 60, "availableSeats": 6, "isEstimate": true}, "200": {"low": 58, "avg": 71, "allInLow": 69, "availableSeats": 4, "isEstimate": true}, "300": {"low": 48, "avg": 59, "allInLow": 57, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 57, "avg": 70, "allInLow": 68, "availableSeats": 4, "isEstimate": true}, "100": {"low": 47, "avg": 59, "allInLow": 55, "availableSeats": 6, "isEstimate": false}, "200": {"low": 54, "avg": 66, "allInLow": 63, "availableSeats": 4, "isEstimate": true}, "300": {"low": 44, "avg": 55, "allInLow": 52, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=State+Radio+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 65, "avg": 80, "allInLow": 78, "availableSeats": 4, "isEstimate": true}, "100": {"low": 53, "avg": 67, "allInLow": 64, "availableSeats": 6, "isEstimate": true}, "200": {"low": 60, "avg": 74, "allInLow": 73, "availableSeats": 4, "isEstimate": true}, "300": {"low": 50, "avg": 61, "allInLow": 60, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=State+Radio+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 63, "avg": 78, "allInLow": 77, "availableSeats": 4, "isEstimate": true}, "100": {"low": 52, "avg": 66, "allInLow": 63, "availableSeats": 6, "isEstimate": true}, "200": {"low": 59, "avg": 73, "allInLow": 72, "availableSeats": 4, "isEstimate": true}, "300": {"low": 49, "avg": 60, "allInLow": 60, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "2hollis-mgm-2027", "title": "2hollis: The Pirouette Tour", "artistName": "2hollis", "subtitle": "w/ Lucy Bedroque · SeatGeek From $60", "category": "EDM / Alt", "genre": "edm_alt", "eventDate": "2027-02-16T01:00:00Z", "eventDateLabel": "Mon, Feb 15, 2027 · 8:00 PM", "dropDate": "2026-11-16T15:00:00Z", "status": "on_sale", "priorityScore": 79, "preferredTier": "floor", "accentColor": "#8b5cf6", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "Alt", "From $60 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $60).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 78, "avg": 96, "allInLow": 92, "availableSeats": 4, "isEstimate": true}, "100": {"low": 64, "avg": 81, "allInLow": 76, "availableSeats": 6, "isEstimate": true}, "200": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "300": {"low": 60, "avg": 74, "allInLow": 71, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "100": {"low": 60, "avg": 76, "allInLow": 71, "availableSeats": 6, "isEstimate": false}, "200": {"low": 68, "avg": 84, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "300": {"low": 56, "avg": 70, "allInLow": 67, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=2hollis+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 81, "avg": 99, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 66, "avg": 83, "allInLow": 80, "availableSeats": 6, "isEstimate": true}, "200": {"low": 75, "avg": 92, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "300": {"low": 62, "avg": 77, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=2hollis+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 79, "avg": 98, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 65, "avg": 82, "allInLow": 79, "availableSeats": 6, "isEstimate": true}, "200": {"low": 74, "avg": 91, "allInLow": 90, "availableSeats": 4, "isEstimate": true}, "300": {"low": 61, "avg": 75, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "styx-mgm-2027", "title": "Styx", "artistName": "Styx", "subtitle": "Classic Rock · SeatGeek From $67", "category": "Rock / Metal", "genre": "rock_metal", "eventDate": "2027-02-22T01:00:00Z", "eventDateLabel": "Sun, Feb 21, 2027 · 8:00 PM", "dropDate": "2026-11-18T15:00:00Z", "status": "on_sale", "priorityScore": 81, "preferredTier": "floor", "accentColor": "#f59e0b", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "Classic Rock", "From $67 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $67).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 87, "avg": 106, "allInLow": 102, "availableSeats": 4, "isEstimate": true}, "100": {"low": 71, "avg": 89, "allInLow": 84, "availableSeats": 6, "isEstimate": true}, "200": {"low": 81, "avg": 99, "allInLow": 96, "availableSeats": 4, "isEstimate": true}, "300": {"low": 67, "avg": 82, "allInLow": 79, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 82, "avg": 100, "allInLow": 96, "availableSeats": 4, "isEstimate": true}, "100": {"low": 67, "avg": 84, "allInLow": 79, "availableSeats": 6, "isEstimate": false}, "200": {"low": 76, "avg": 94, "allInLow": 90, "availableSeats": 4, "isEstimate": true}, "300": {"low": 63, "avg": 78, "allInLow": 74, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Styx+Boston+MGM", "estFeePct": 0.21, "tiers": {"floor": {"low": 89, "avg": 110, "allInLow": 108, "availableSeats": 4, "isEstimate": true}, "100": {"low": 73, "avg": 92, "allInLow": 88, "availableSeats": 6, "isEstimate": true}, "200": {"low": 83, "avg": 102, "allInLow": 101, "availableSeats": 4, "isEstimate": true}, "300": {"low": 69, "avg": 85, "allInLow": 83, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Styx+Boston+MGM", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 88, "avg": 108, "allInLow": 107, "availableSeats": 4, "isEstimate": true}, "100": {"low": 72, "avg": 91, "allInLow": 88, "availableSeats": 6, "isEstimate": true}, "200": {"low": 82, "avg": 101, "allInLow": 100, "availableSeats": 4, "isEstimate": true}, "300": {"low": 68, "avg": 84, "allInLow": 83, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "guster-mgm-2027", "title": "Guster", "artistName": "Guster", "subtitle": "Hometown Favorite · SeatGeek From $60", "category": "Pop / Indie", "genre": "pop_indie", "eventDate": "2027-02-28T01:00:00Z", "eventDateLabel": "Sat, Feb 27, 2027 · 8:00 PM", "dropDate": "2026-11-22T15:00:00Z", "status": "on_sale", "priorityScore": 82, "preferredTier": "floor", "accentColor": "#10b981", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "Indie", "From $60 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $60).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 78, "avg": 96, "allInLow": 92, "availableSeats": 4, "isEstimate": true}, "100": {"low": 64, "avg": 81, "allInLow": 76, "availableSeats": 6, "isEstimate": true}, "200": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "300": {"low": 60, "avg": 74, "allInLow": 71, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "100": {"low": 60, "avg": 76, "allInLow": 71, "availableSeats": 6, "isEstimate": false}, "200": {"low": 68, "avg": 84, "allInLow": 81, "availableSeats": 4, "isEstimate": true}, "300": {"low": 56, "avg": 70, "allInLow": 67, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Guster+Boston+MGM", "estFeePct": 0.21, "tiers": {"floor": {"low": 81, "avg": 99, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 66, "avg": 83, "allInLow": 80, "availableSeats": 6, "isEstimate": true}, "200": {"low": 75, "avg": 92, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "300": {"low": 62, "avg": 77, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Guster+Boston+MGM", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 79, "avg": 98, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "100": {"low": 65, "avg": 82, "allInLow": 79, "availableSeats": 6, "isEstimate": true}, "200": {"low": 74, "avg": 91, "allInLow": 90, "availableSeats": 4, "isEstimate": true}, "300": {"low": 61, "avg": 75, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "dashboard-confessional-mgm-2027", "title": "Dashboard Confessional", "artistName": "Dashboard Confessional", "subtitle": "Friday Night · SeatGeek From $73", "category": "Punk / Hardcore", "genre": "punk_hardcore", "eventDate": "2027-03-20T00:00:00Z", "eventDateLabel": "Fri, Mar 19, 2027 · 8:00 PM", "dropDate": "2026-12-01T15:00:00Z", "status": "on_sale", "priorityScore": 86, "preferredTier": "floor", "accentColor": "#ec4899", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["MGM Fenway", "Emo / Alt", "From $73 SG"], "notes": "Verified MGM Music Hall show (SeatGeek from $73).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "estFeePct": 0.18, "tiers": {"floor": {"low": 94, "avg": 116, "allInLow": 111, "availableSeats": 4, "isEstimate": true}, "100": {"low": 77, "avg": 97, "allInLow": 91, "availableSeats": 6, "isEstimate": true}, "200": {"low": 88, "avg": 108, "allInLow": 104, "availableSeats": 4, "isEstimate": true}, "300": {"low": 72, "avg": 89, "allInLow": 85, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/mgm-music-hall-at-fenway/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 89, "avg": 110, "allInLow": 105, "availableSeats": 4, "isEstimate": true}, "100": {"low": 73, "avg": 92, "allInLow": 86, "availableSeats": 6, "isEstimate": false}, "200": {"low": 83, "avg": 102, "allInLow": 98, "availableSeats": 4, "isEstimate": true}, "300": {"low": 69, "avg": 85, "allInLow": 81, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Dashboard+Confessional+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 96, "avg": 118, "allInLow": 117, "availableSeats": 4, "isEstimate": true}, "100": {"low": 79, "avg": 100, "allInLow": 96, "availableSeats": 6, "isEstimate": true}, "200": {"low": 90, "avg": 111, "allInLow": 109, "availableSeats": 4, "isEstimate": true}, "300": {"low": 74, "avg": 92, "allInLow": 90, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Dashboard+Confessional+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 95, "avg": 117, "allInLow": 116, "availableSeats": 4, "isEstimate": true}, "100": {"low": 78, "avg": 98, "allInLow": 95, "availableSeats": 6, "isEstimate": true}, "200": {"low": 89, "avg": 109, "allInLow": 108, "availableSeats": 4, "isEstimate": true}, "300": {"low": 73, "avg": 90, "allInLow": 89, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "MGM Music Hall at Fenway", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://www.ticketmaster.com/mgm-music-hall-at-fenway-tickets-boston/venue/9407", "parkingTransitTip": "Green Line (Kenmore / Fenway) or Lansdowne Commuter Rail; garages on Lansdowne/Boylston", "bagPolicy": "Max 12\"×6\"×12\" bags; no lighters/vaping", "parkingPriceEst": "$35–$55 (Fenway garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=MGM+Music+Hall+at+Fenway+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=2+Lansdowne+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://crossroadspresents.com/pages/mgm-fenway-music-hall"}, {"id": "chelsea-cutler-roadrunner-2027", "title": "Chelsea Cutler", "artistName": "Chelsea Cutler", "subtitle": "Roadrunner Boston · SeatGeek From $62", "category": "Pop / Indie", "genre": "pop_indie", "eventDate": "2027-02-14T01:00:00Z", "eventDateLabel": "Sat, Feb 13, 2027", "dropDate": "2026-11-15T15:00:00Z", "status": "on_sale", "priorityScore": 79, "preferredTier": "floor", "accentColor": "#ec4899", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["Roadrunner", "Pop", "From $62 SG"], "notes": "Verified Roadrunner Boston show (SeatGeek from $62).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Chelsea+Cutler+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 81, "avg": 99, "allInLow": 95, "availableSeats": 4, "isEstimate": true}, "100": {"low": 66, "avg": 83, "allInLow": 78, "availableSeats": 6, "isEstimate": true}, "200": {"low": 75, "avg": 92, "allInLow": 89, "availableSeats": 4, "isEstimate": true}, "300": {"low": 62, "avg": 77, "allInLow": 73, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 76, "avg": 93, "allInLow": 89, "availableSeats": 4, "isEstimate": true}, "100": {"low": 62, "avg": 78, "allInLow": 73, "availableSeats": 6, "isEstimate": false}, "200": {"low": 71, "avg": 87, "allInLow": 83, "availableSeats": 4, "isEstimate": true}, "300": {"low": 58, "avg": 72, "allInLow": 69, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Chelsea+Cutler+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 83, "avg": 102, "allInLow": 100, "availableSeats": 4, "isEstimate": true}, "100": {"low": 68, "avg": 86, "allInLow": 82, "availableSeats": 6, "isEstimate": true}, "200": {"low": 78, "avg": 95, "allInLow": 94, "availableSeats": 4, "isEstimate": true}, "300": {"low": 64, "avg": 79, "allInLow": 77, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Chelsea+Cutler+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 82, "avg": 100, "allInLow": 100, "availableSeats": 4, "isEstimate": true}, "100": {"low": 67, "avg": 84, "allInLow": 82, "availableSeats": 6, "isEstimate": true}, "200": {"low": 76, "avg": 94, "allInLow": 93, "availableSeats": 4, "isEstimate": true}, "300": {"low": 63, "avg": 78, "allInLow": 77, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "cory-wong-roadrunner-2027", "title": "Cory Wong", "artistName": "Cory Wong", "subtitle": "Funk / Indie · SeatGeek From $71", "category": "Pop / Indie", "genre": "pop_indie", "eventDate": "2027-02-28T00:30:00Z", "eventDateLabel": "Sat, Feb 27, 2027 · 7:30 PM", "dropDate": "2026-11-20T15:00:00Z", "status": "on_sale", "priorityScore": 80, "preferredTier": "floor", "accentColor": "#38bdf8", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["Roadrunner", "Funk", "From $71 SG"], "notes": "Verified Roadrunner Boston show (SeatGeek from $71).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Cory+Wong+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 92, "avg": 112, "allInLow": 108, "availableSeats": 4, "isEstimate": true}, "100": {"low": 75, "avg": 94, "allInLow": 88, "availableSeats": 6, "isEstimate": true}, "200": {"low": 85, "avg": 105, "allInLow": 101, "availableSeats": 4, "isEstimate": true}, "300": {"low": 70, "avg": 87, "allInLow": 83, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 87, "avg": 106, "allInLow": 102, "availableSeats": 4, "isEstimate": true}, "100": {"low": 71, "avg": 89, "allInLow": 84, "availableSeats": 6, "isEstimate": false}, "200": {"low": 81, "avg": 99, "allInLow": 96, "availableSeats": 4, "isEstimate": true}, "300": {"low": 67, "avg": 82, "allInLow": 79, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Cory+Wong+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 94, "avg": 116, "allInLow": 114, "availableSeats": 4, "isEstimate": true}, "100": {"low": 77, "avg": 97, "allInLow": 93, "availableSeats": 6, "isEstimate": true}, "200": {"low": 88, "avg": 108, "allInLow": 106, "availableSeats": 4, "isEstimate": true}, "300": {"low": 72, "avg": 89, "allInLow": 88, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Cory+Wong+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 93, "avg": 114, "allInLow": 113, "availableSeats": 4, "isEstimate": true}, "100": {"low": 76, "avg": 96, "allInLow": 93, "availableSeats": 6, "isEstimate": true}, "200": {"low": 87, "avg": 106, "allInLow": 106, "availableSeats": 4, "isEstimate": true}, "300": {"low": 71, "avg": 88, "allInLow": 87, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "sullivan-king-roadrunner-2027", "title": "Sullivan King (18+)", "artistName": "Sullivan King", "subtitle": "Bass / Metal EDM · SeatGeek From $64", "category": "EDM / Alt", "genre": "edm_alt", "eventDate": "2027-03-06T01:30:00Z", "eventDateLabel": "Fri, Mar 5, 2027 · 8:30 PM", "dropDate": "2026-11-25T15:00:00Z", "status": "on_sale", "priorityScore": 81, "preferredTier": "floor", "accentColor": "#ef4444", "priceSource": "verified-partial", "agePolicy": "18+", "tags": ["Roadrunner", "EDM", "From $64 SG"], "notes": "Verified Roadrunner Boston show (SeatGeek from $64).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Sullivan+King+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 83, "avg": 102, "allInLow": 98, "availableSeats": 4, "isEstimate": true}, "100": {"low": 68, "avg": 86, "allInLow": 80, "availableSeats": 6, "isEstimate": true}, "200": {"low": 78, "avg": 95, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "300": {"low": 64, "avg": 79, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 78, "avg": 96, "allInLow": 92, "availableSeats": 4, "isEstimate": true}, "100": {"low": 64, "avg": 81, "allInLow": 76, "availableSeats": 6, "isEstimate": false}, "200": {"low": 73, "avg": 90, "allInLow": 86, "availableSeats": 4, "isEstimate": true}, "300": {"low": 60, "avg": 74, "allInLow": 71, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Sullivan+King+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 85, "avg": 105, "allInLow": 103, "availableSeats": 4, "isEstimate": true}, "100": {"low": 70, "avg": 88, "allInLow": 85, "availableSeats": 6, "isEstimate": true}, "200": {"low": 80, "avg": 98, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "300": {"low": 66, "avg": 81, "allInLow": 80, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Sullivan+King+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 84, "avg": 104, "allInLow": 103, "availableSeats": 4, "isEstimate": true}, "100": {"low": 69, "avg": 87, "allInLow": 84, "availableSeats": 6, "isEstimate": true}, "200": {"low": 79, "avg": 97, "allInLow": 96, "availableSeats": 4, "isEstimate": true}, "300": {"low": 65, "avg": 80, "allInLow": 79, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "lsdream-roadrunner-2027", "title": "LSDREAM (18+)", "artistName": "LSDREAM", "subtitle": "Electronic · SeatGeek From $68", "category": "EDM / Alt", "genre": "edm_alt", "eventDate": "2027-03-21T02:00:00Z", "eventDateLabel": "Sat, Mar 20, 2027 · 10:00 PM", "dropDate": "2026-12-01T15:00:00Z", "status": "on_sale", "priorityScore": 80, "preferredTier": "floor", "accentColor": "#a855f7", "priceSource": "verified-partial", "agePolicy": "18+", "tags": ["Roadrunner", "EDM", "From $68 SG"], "notes": "Verified Roadrunner Boston show (SeatGeek from $68).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=LSDREAM+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 88, "avg": 108, "allInLow": 104, "availableSeats": 4, "isEstimate": true}, "100": {"low": 72, "avg": 91, "allInLow": 85, "availableSeats": 6, "isEstimate": true}, "200": {"low": 82, "avg": 101, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "300": {"low": 68, "avg": 84, "allInLow": 80, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 83, "avg": 102, "allInLow": 98, "availableSeats": 4, "isEstimate": true}, "100": {"low": 68, "avg": 86, "allInLow": 80, "availableSeats": 6, "isEstimate": false}, "200": {"low": 78, "avg": 95, "allInLow": 91, "availableSeats": 4, "isEstimate": true}, "300": {"low": 64, "avg": 79, "allInLow": 75, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=LSDREAM+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 90, "avg": 111, "allInLow": 109, "availableSeats": 4, "isEstimate": true}, "100": {"low": 74, "avg": 93, "allInLow": 90, "availableSeats": 6, "isEstimate": true}, "200": {"low": 84, "avg": 104, "allInLow": 102, "availableSeats": 4, "isEstimate": true}, "300": {"low": 70, "avg": 86, "allInLow": 84, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=LSDREAM+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 89, "avg": 110, "allInLow": 109, "availableSeats": 4, "isEstimate": true}, "100": {"low": 73, "avg": 92, "allInLow": 89, "availableSeats": 6, "isEstimate": true}, "200": {"low": 83, "avg": 102, "allInLow": 102, "availableSeats": 4, "isEstimate": true}, "300": {"low": 69, "avg": 85, "allInLow": 84, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "dayseeker-roadrunner-2027", "title": "Dayseeker", "artistName": "Dayseeker", "subtitle": "Post-Hardcore · SeatGeek From $84", "category": "Punk / Hardcore", "genre": "punk_hardcore", "eventDate": "2027-03-21T23:00:00Z", "eventDateLabel": "Sun, Mar 21, 2027 · 7:00 PM", "dropDate": "2026-12-02T15:00:00Z", "status": "on_sale", "priorityScore": 83, "preferredTier": "floor", "accentColor": "#06b6d4", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["Roadrunner", "Post-Hardcore", "From $84 SG"], "notes": "Verified Roadrunner Boston show (SeatGeek from $84).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Dayseeker+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 107, "avg": 132, "allInLow": 127, "availableSeats": 4, "isEstimate": true}, "100": {"low": 88, "avg": 111, "allInLow": 104, "availableSeats": 6, "isEstimate": true}, "200": {"low": 100, "avg": 123, "allInLow": 118, "availableSeats": 4, "isEstimate": true}, "300": {"low": 83, "avg": 102, "allInLow": 98, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 102, "avg": 126, "allInLow": 121, "availableSeats": 4, "isEstimate": true}, "100": {"low": 84, "avg": 106, "allInLow": 99, "availableSeats": 6, "isEstimate": false}, "200": {"low": 96, "avg": 118, "allInLow": 113, "availableSeats": 4, "isEstimate": true}, "300": {"low": 79, "avg": 97, "allInLow": 93, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Dayseeker+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 110, "avg": 135, "allInLow": 133, "availableSeats": 4, "isEstimate": true}, "100": {"low": 90, "avg": 113, "allInLow": 109, "availableSeats": 6, "isEstimate": true}, "200": {"low": 103, "avg": 126, "allInLow": 124, "availableSeats": 4, "isEstimate": true}, "300": {"low": 85, "avg": 104, "allInLow": 102, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Dayseeker+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 109, "avg": 134, "allInLow": 132, "availableSeats": 4, "isEstimate": true}, "100": {"low": 89, "avg": 112, "allInLow": 109, "availableSeats": 6, "isEstimate": true}, "200": {"low": 101, "avg": 125, "allInLow": 124, "availableSeats": 4, "isEstimate": true}, "300": {"low": 84, "avg": 103, "allInLow": 102, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "plot-in-you-roadrunner-2027", "title": "The Plot in You — World Tour Pt. 1", "artistName": "The Plot in You", "subtitle": "Metalcore · SeatGeek From $71", "category": "Punk / Hardcore", "genre": "punk_hardcore", "eventDate": "2027-04-03T23:00:00Z", "eventDateLabel": "Sat, Apr 3, 2027 · 7:00 PM", "dropDate": "2026-12-05T15:00:00Z", "status": "on_sale", "priorityScore": 84, "preferredTier": "floor", "accentColor": "#dc2626", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["Roadrunner", "Metalcore", "From $71 SG"], "notes": "Verified Roadrunner Boston show (SeatGeek from $71).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=The+Plot+in+You+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 92, "avg": 112, "allInLow": 108, "availableSeats": 4, "isEstimate": true}, "100": {"low": 75, "avg": 94, "allInLow": 88, "availableSeats": 6, "isEstimate": true}, "200": {"low": 85, "avg": 105, "allInLow": 101, "availableSeats": 4, "isEstimate": true}, "300": {"low": 70, "avg": 87, "allInLow": 83, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 87, "avg": 106, "allInLow": 102, "availableSeats": 4, "isEstimate": true}, "100": {"low": 71, "avg": 89, "allInLow": 84, "availableSeats": 6, "isEstimate": false}, "200": {"low": 81, "avg": 99, "allInLow": 96, "availableSeats": 4, "isEstimate": true}, "300": {"low": 67, "avg": 82, "allInLow": 79, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=The+Plot+in+You+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 94, "avg": 116, "allInLow": 114, "availableSeats": 4, "isEstimate": true}, "100": {"low": 77, "avg": 97, "allInLow": 93, "availableSeats": 6, "isEstimate": true}, "200": {"low": 88, "avg": 108, "allInLow": 106, "availableSeats": 4, "isEstimate": true}, "300": {"low": 72, "avg": 89, "allInLow": 88, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=The+Plot+in+You+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 93, "avg": 114, "allInLow": 113, "availableSeats": 4, "isEstimate": true}, "100": {"low": 76, "avg": 96, "allInLow": 93, "availableSeats": 6, "isEstimate": true}, "200": {"low": 87, "avg": 106, "allInLow": 106, "availableSeats": 4, "isEstimate": true}, "300": {"low": 71, "avg": 88, "allInLow": 87, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "beirut-roadrunner-2027", "title": "Beirut — Spring Tour 2027", "artistName": "Beirut", "subtitle": "Indie Folk · SeatGeek From $73", "category": "Pop / Indie", "genre": "pop_indie", "eventDate": "2027-04-05T23:00:00Z", "eventDateLabel": "Mon, Apr 5, 2027 · 7:00 PM", "dropDate": "2026-12-06T15:00:00Z", "status": "on_sale", "priorityScore": 78, "preferredTier": "floor", "accentColor": "#22c55e", "priceSource": "verified-partial", "agePolicy": "All Ages", "tags": ["Roadrunner", "Indie", "From $73 SG"], "notes": "Verified Roadrunner Boston show (SeatGeek from $73).", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Beirut+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 94, "avg": 116, "allInLow": 111, "availableSeats": 4, "isEstimate": true}, "100": {"low": 77, "avg": 97, "allInLow": 91, "availableSeats": 6, "isEstimate": true}, "200": {"low": 88, "avg": 108, "allInLow": 104, "availableSeats": 4, "isEstimate": true}, "300": {"low": 72, "avg": 89, "allInLow": 85, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 89, "avg": 110, "allInLow": 105, "availableSeats": 4, "isEstimate": true}, "100": {"low": 73, "avg": 92, "allInLow": 86, "availableSeats": 6, "isEstimate": false}, "200": {"low": 83, "avg": 102, "allInLow": 98, "availableSeats": 4, "isEstimate": true}, "300": {"low": 69, "avg": 85, "allInLow": 81, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Beirut+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 96, "avg": 118, "allInLow": 117, "availableSeats": 4, "isEstimate": true}, "100": {"low": 79, "avg": 100, "allInLow": 96, "availableSeats": 6, "isEstimate": true}, "200": {"low": 90, "avg": 111, "allInLow": 109, "availableSeats": 4, "isEstimate": true}, "300": {"low": 74, "avg": 92, "allInLow": 90, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Beirut+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 95, "avg": 117, "allInLow": 116, "availableSeats": 4, "isEstimate": true}, "100": {"low": 78, "avg": 98, "allInLow": 95, "availableSeats": 6, "isEstimate": true}, "200": {"low": 89, "avg": 109, "allInLow": 108, "availableSeats": 4, "isEstimate": true}, "300": {"low": 73, "avg": 90, "allInLow": 89, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "tove-lo-roadrunner-2027", "title": "Tove Lo w/ Coco and Clair Clair", "artistName": "Tove Lo", "subtitle": "Pop · Roadrunner Boston", "category": "Pop / Indie", "genre": "pop_indie", "eventDate": "2027-04-28T00:00:00Z", "eventDateLabel": "Tue, Apr 27, 2027 · 8:00 PM", "dropDate": "2026-12-10T15:00:00Z", "status": "on_sale", "priorityScore": 81, "preferredTier": "floor", "accentColor": "#f43f5e", "priceSource": "sample", "agePolicy": "All Ages", "tags": ["Roadrunner", "Pop", "Sample Prices"], "notes": "Verified Roadrunner Boston date (Apr 27, 2027). Comparison prices are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/search?q=Tove+Lo+Boston", "estFeePct": 0.18, "tiers": {"floor": {"low": 84, "avg": 104, "allInLow": 99, "availableSeats": 4, "isEstimate": true}, "100": {"low": 69, "avg": 87, "allInLow": 81, "availableSeats": 6, "isEstimate": true}, "200": {"low": 79, "avg": 97, "allInLow": 93, "availableSeats": 4, "isEstimate": true}, "300": {"low": 65, "avg": 80, "allInLow": 77, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/venues/roadrunner-boston/tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 79, "avg": 98, "allInLow": 94, "availableSeats": 4, "isEstimate": true}, "100": {"low": 65, "avg": 82, "allInLow": 77, "availableSeats": 6, "isEstimate": true}, "200": {"low": 74, "avg": 91, "allInLow": 87, "availableSeats": 4, "isEstimate": true}, "300": {"low": 61, "avg": 75, "allInLow": 72, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Tove+Lo+Boston", "estFeePct": 0.21, "tiers": {"floor": {"low": 87, "avg": 106, "allInLow": 105, "availableSeats": 4, "isEstimate": true}, "100": {"low": 71, "avg": 89, "allInLow": 86, "availableSeats": 6, "isEstimate": true}, "200": {"low": 81, "avg": 99, "allInLow": 98, "availableSeats": 4, "isEstimate": true}, "300": {"low": 67, "avg": 82, "allInLow": 81, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Tove+Lo+Boston", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 85, "avg": 105, "allInLow": 104, "availableSeats": 4, "isEstimate": true}, "100": {"low": 70, "avg": 88, "allInLow": 85, "availableSeats": 6, "isEstimate": true}, "200": {"low": 80, "avg": 98, "allInLow": 97, "availableSeats": 4, "isEstimate": true}, "300": {"low": 66, "avg": 81, "allInLow": 80, "availableSeats": 8, "isEstimate": true}}}}, "hub": "concerts", "region": "boston", "venue": "Roadrunner", "city": "Boston, MA", "floorLabel": "GA Floor / Pit", "driveFromJohnston": "~55 min from Johnston, RI", "doorsTime": "Doors 60 min prior", "venueUrl": "https://roadrunnerboston.com/calendar/", "parkingTransitTip": "Boston Landing Commuter Rail right across the street; Guest St garages", "bagPolicy": "Small clutches/bags only; no large backpacks", "parkingPriceEst": "$20–$35 (Guest St garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=Roadrunner+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=89+Guest+St+Boston%2C+MA&travelmode=transit", "policyUrl": "https://roadrunnerboston.com/calendar/"}, {"id": "bruins-redwings-2027-02-27", "title": "Boston Bruins vs. Detroit Red Wings", "artistName": "Boston Bruins", "subtitle": "Original Six Saturday Matinee · TD Garden", "category": "NHL", "hub": "bruins", "genre": "sports", "region": "boston", "venue": "TD Garden", "city": "Boston, MA", "eventDate": "2027-02-27T17:30:00Z", "eventDateLabel": "Sat, Feb 27, 2027 · 12:30 PM", "dropDate": "2026-09-20T14:00:00Z", "status": "on_sale", "priorityScore": 89, "preferredTier": "100", "accentColor": "#FFB81C", "priceSource": "sample", "floorLabel": "Glass / Ice-Side", "driveFromJohnston": "~1 hr from Johnston, RI", "doorsTime": "Doors ~60 min before start", "agePolicy": "All Ages", "venueUrl": "https://www.tdgarden.com/events", "parkingTransitTip": "Commuter Rail to North Station / Green & Orange Lines; North Station Garage on-site", "bagPolicy": "No large bags/backpacks; small clutches only", "parkingPriceEst": "$40–$60 (garage est.)", "parkingUrl": "https://spothero.com/search?kind=destination&q=TD+Garden+Boston%2C+MA", "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=driving", "transitUrl": "https://www.google.com/maps/dir/?api=1&origin=Johnston%2C+RI&destination=TD+Garden+Boston%2C+MA&travelmode=transit", "policyUrl": "https://www.google.com/search?q=TD+Garden+bag+policy+doors+FAQ", "tags": ["TD Garden", "Original Six", "Matinee"], "notes": "Verified Bruins vs. Red Wings home matinee (Sat Feb 27, 2027, 12:30 PM). Prices are sample estimates.", "marketplaces": {"ticketmaster": {"url": "https://www.ticketmaster.com/boston-bruins-vs-detroit-red-wings-boston-massachusetts-02-27-2027/event/010064EDC4AF7830", "estFeePct": 0.18, "tiers": {"floor": {"low": 137, "avg": 168, "allInLow": 161, "availableSeats": 4, "isEstimate": true}, "100": {"low": 112, "avg": 141, "allInLow": 132, "availableSeats": 6, "isEstimate": true}, "200": {"low": 128, "avg": 157, "allInLow": 151, "availableSeats": 4, "isEstimate": true}, "300": {"low": 105, "avg": 130, "allInLow": 124, "availableSeats": 8, "isEstimate": true}}}, "seatgeek": {"url": "https://seatgeek.com/boston-bruins-tickets", "estFeePct": 0.18, "tiers": {"floor": {"low": 132, "avg": 162, "allInLow": 155, "availableSeats": 4, "isEstimate": true}, "100": {"low": 108, "avg": 136, "allInLow": 127, "availableSeats": 6, "isEstimate": true}, "200": {"low": 123, "avg": 151, "allInLow": 145, "availableSeats": 4, "isEstimate": true}, "300": {"low": 102, "avg": 125, "allInLow": 120, "availableSeats": 8, "isEstimate": true}}}, "stubhub": {"url": "https://www.stubhub.com/secure/search?q=Boston+Bruins+vs+Detroit+Red+Wings", "estFeePct": 0.21, "tiers": {"floor": {"low": 139, "avg": 171, "allInLow": 168, "availableSeats": 4, "isEstimate": true}, "100": {"low": 114, "avg": 144, "allInLow": 138, "availableSeats": 6, "isEstimate": true}, "200": {"low": 130, "avg": 160, "allInLow": 157, "availableSeats": 4, "isEstimate": true}, "300": {"low": 107, "avg": 132, "allInLow": 130, "availableSeats": 8, "isEstimate": true}}}, "vividseats": {"url": "https://www.vividseats.com/search?searchTerm=Boston+Bruins+vs+Detroit+Red+Wings", "estFeePct": 0.22, "isEstimate": true, "tiers": {"floor": {"low": 138, "avg": 170, "allInLow": 168, "availableSeats": 4, "isEstimate": true}, "100": {"low": 113, "avg": 142, "allInLow": 138, "availableSeats": 6, "isEstimate": true}, "200": {"low": 129, "avg": 158, "allInLow": 157, "availableSeats": 4, "isEstimate": true}, "300": {"low": 106, "avg": 131, "allInLow": 130, "availableSeats": 8, "isEstimate": true}}}}}]};

  const state = {
    meta: {},
    baseEvents: [],
    customEvents: [],
    watchlist: new Set(),
    alerts: {},
    collapsed: {},
    compact: false,
    prefs: { ...DEFAULT_PREFS },
    activeHub: 'all',
    windowDays: 180,
    filterRegion: 'all',
    search: '',
    tier: 'floor',
    minSeats: 2,
    sort: 'event',
    weekendOnly: false,
    maxPrice: 'all',
    driveFilter: 'all',
    genres: new Set(),
    alertsOnly: false,
    activeAlertEventId: null,
    sgClientId: '',
    activeDetailEventId: null,
    priceMode: 'per',
    groupMode: 'hub',
    flashPrices: false,
    compareIds: [],
    liveSearch: { query: '', loading: false, results: [], error: '' }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  const HAPTIC_PATTERNS = {
    tap: 8,
    confirm: [10, 28, 16],
    open: 12,
    close: 6,
    warn: [18, 35, 18],
      heavy: [16, 18, 22]
  };

  let _audioCtx = null;
  function playUITick(kind = 'tap') {
    if (!state.prefs || !state.prefs.uiSound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!_audioCtx) _audioCtx = new Ctx();
      if (_audioCtx.state === 'suspended') _audioCtx.resume();
      const now = _audioCtx.currentTime;
      const osc = _audioCtx.createOscillator();
      const gain = _audioCtx.createGain();
      osc.type = 'sine';
      const freq = kind === 'confirm' ? 760 : kind === 'warn' ? 320 : kind === 'open' ? 580 : 480;
      const dur = kind === 'confirm' ? 0.045 : 0.028;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(_audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch {}
  }

  function triggerHaptic(kind = 'tap') {
    if (state.prefs && state.prefs.haptics === false) return;
    playUITick(kind);
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    const pattern = HAPTIC_PATTERNS[kind] !== undefined ? HAPTIC_PATTERNS[kind] : kind;
    try { navigator.vibrate(pattern); } catch {}
  }

  function vibrate(ms = 10) {
    triggerHaptic(ms);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtUSD(val) {
    if (typeof val !== 'number' || Number.isNaN(val)) return '—';
    return `$${Math.round(val).toLocaleString('en-US')}`;
  }

  function priceMult() {
    return state.priceMode === 'total' ? Math.max(1, state.minSeats) : 1;
  }

  function fmtModePrice(val) {
    if (typeof val !== 'number' || Number.isNaN(val)) return '—';
    return fmtUSD(val * priceMult());
  }

  function modeSuffix() {
    return state.priceMode === 'total' ? ` (${Math.max(1, state.minSeats)} tkts)` : '/ea';
  }

  function applyAppearance() {
    const root = document.documentElement;
    root.setAttribute('data-mode', state.prefs.mode);
    root.setAttribute('data-theme', state.prefs.theme);
    root.setAttribute('data-anim', state.prefs.anim || 'full');
    root.style.setProperty('--glass-blur', `${state.prefs.blur}px`);
    root.style.setProperty('--mesh-opacity', String((state.prefs.mesh / 100).toFixed(2)));
    root.style.setProperty('--card-alpha', String((state.prefs.alpha / 100).toFixed(2)));

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', state.prefs.mode === 'light' ? '#eef3fb' : '#070a12');
    }

    document.querySelectorAll('[data-mode-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.modeBtn === state.prefs.mode);
    });
    document.querySelectorAll('[data-anim-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.animBtn === (state.prefs.anim || 'full'));
    });
    document.querySelectorAll('[data-haptics-btn]').forEach((b) => {
      const on = state.prefs.haptics !== false;
      b.classList.toggle('active', b.dataset.hapticsBtn === (on ? 'on' : 'off'));
    });
    document.querySelectorAll('[data-sound-btn]').forEach((b) => {
      const on = Boolean(state.prefs.uiSound);
      b.classList.toggle('active', b.dataset.soundBtn === (on ? 'on' : 'off'));
    });
    document.querySelectorAll('[data-theme-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeBtn === state.prefs.theme);
    });

    const blurSlider = document.getElementById('blurSlider');
    const meshSlider = document.getElementById('meshSlider');
    const alphaSlider = document.getElementById('alphaSlider');
    if (blurSlider) {
      blurSlider.value = String(state.prefs.blur);
      document.getElementById('blurValue').textContent = `${state.prefs.blur}px`;
    }
    if (meshSlider) {
      meshSlider.value = String(state.prefs.mesh);
      document.getElementById('meshValue').textContent = `${state.prefs.mesh}%`;
    }
    if (alphaSlider) {
      alphaSlider.value = String(state.prefs.alpha);
      document.getElementById('alphaValue').textContent = `${state.prefs.alpha}%`;
    }

    document.body.classList.toggle('compact', state.compact);
    const compactBtn = document.getElementById('compactToggle');
    if (compactBtn) {
      compactBtn.textContent = `Compact Cards: ${state.compact ? 'On' : 'Off'}`;
      compactBtn.classList.toggle('active', state.compact);
    }
  }

  function getAllEvents() {
    return [...state.baseEvents, ...state.customEvents];
  }

  function isWithinDays(ev, days) {
    if (days === 'all') return true;
    const limitMs = Number(days) * 86400 * 1000;
    const now = Date.now();
    const evMs = Date.parse(ev.eventDate);
    const dropMs = Date.parse(ev.dropDate);
    const inRange = (ms) => !Number.isNaN(ms) && ms >= now - 6 * 3600 * 1000 && ms <= now + limitMs;
    if (inRange(evMs) || inRange(dropMs)) return true;
    return Number.isNaN(evMs) && Number.isNaN(dropMs);
  }

  function getTierMetrics(mpEntry, tierKey) {
    if (!mpEntry || !mpEntry.tiers) return null;
    if (tierKey === 'floor') return mpEntry.tiers.floor || mpEntry.tiers['100'] || null;
    if (tierKey !== 'all') return mpEntry.tiers[tierKey] || null;
    const candidates = Object.entries(mpEntry.tiers)
      .map(([tier, data]) => ({ tier, ...data }))
      .filter((d) => typeof d.allInLow === 'number');
    if (!candidates.length) return null;
    candidates.sort((a, b) => a.allInLow - b.allInLow);
    return candidates[0];
  }

  function evaluateEvent(ev) {
    const offers = MARKETPLACES.map((mp) => {
      const entry = ev.marketplaces?.[mp.id];
      const tierData = getTierMetrics(entry, state.tier);
      const seats = tierData?.availableSeats ?? 0;
      const eligible = Boolean(tierData && seats >= state.minSeats);
      return {
        id: mp.id,
        label: mp.label,
        url: entry?.url || '#',
        estFeePct: entry?.estFeePct ?? 0,
        tier: tierData?.tier || state.tier,
        low: tierData?.low ?? null,
        avg: tierData?.avg ?? null,
        allInLow: tierData?.allInLow ?? null,
        availableSeats: seats,
        eligible
      };
    });

    const eligibleOffers = offers.filter((o) => o.eligible && typeof o.allInLow === 'number');
    const bestOffer = eligibleOffers.length
      ? eligibleOffers.reduce((best, cur) => (cur.allInLow < best.allInLow ? cur : best))
      : null;

    const target = state.alerts[ev.id];
    const alertHit = Boolean(bestOffer && typeof target === 'number' && bestOffer.allInLow <= target);
    return { offers, bestOffer, target, alertHit };
  }

  function formatCountdown(ev) {
    if (ev.status === 'live') return { text: 'LIVE / TONIGHT', cls: 'live' };
    const targetMs = ev.status === 'dropping_soon' || ev.status === 'presale'
      ? Date.parse(ev.dropDate)
      : Date.parse(ev.eventDate);
    if (Number.isNaN(targetMs)) return { text: 'Date TBD', cls: '' };
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      return { text: ev.status === 'on_sale' ? 'On Sale Now' : 'Window Open', cls: 'done' };
    }
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    const prefix = ev.status === 'dropping_soon' ? 'Drop in ' : ev.status === 'presale' ? 'Presale in ' : 'In ';
    if (days >= 1) return { text: `${prefix}${days}d ${pad(hrs)}h`, cls: '' };
    return { text: `${prefix}${pad(hrs)}h ${pad(mins)}m ${pad(secs)}s`, cls: 'live' };
  }

  const OUTDOOR_VENUES = new Set([
    'Fenway Park',
    'Gillette Stadium',
    'Xfinity Center',
    'Citi Field',
    'Soldier Field',
    'Highmark Stadium',
    'Forest Hills Stadium'
  ]);

  function getDriveMinutes(ev) {
    if (!ev) return 9999;
    if (ev.region === 'national') return 9999;
    const raw = String(ev.driveFromJohnston || '');
    const hrMatch = raw.match(/(\d+)\s*hr/i);
    const minMatch = raw.match(/(\d+)\s*min/i);
    if (hrMatch && minMatch) return parseInt(hrMatch[1], 10) * 60 + parseInt(minMatch[1], 10);
    if (hrMatch) return parseInt(hrMatch[1], 10) * 60;
    if (minMatch) return parseInt(minMatch[1], 10);
    if (ev.region === 'providence') return 15;
    if (ev.region === 'worcester') return 50;
    if (ev.region === 'mansfield' || ev.region === 'foxborough') return 42;
    if (ev.region === 'boston') return 60;
    return 9999;
  }

  function isWeekendEvent(ev) {
    const label = String(ev.eventDateLabel || '');
    if (/\b(Fri|Sat|Sun)\b/i.test(label)) return true;
    const ts = Date.parse(ev.eventDate);
    if (Number.isNaN(ts)) return false;
    const day = new Date(ts).getDay();
    return day === 5 || day === 6 || day === 0;
  }

  function getEventSavings(ev) {
    const { offers } = evaluateEvent(ev);
    const eligible = offers.filter((o) => o.eligible && typeof o.allInLow === 'number').map((o) => o.allInLow);
    if (eligible.length < 2) return 0;
    return Math.max(...eligible) - Math.min(...eligible);
  }

  function getAnyTierLow(ev) {
    let best = Infinity;
    MARKETPLACES.forEach((mp) => {
      const tiers = ev.marketplaces?.[mp.id]?.tiers || {};
      Object.values(tiers).forEach((t) => {
        if (t && (t.availableSeats || 0) >= state.minSeats && typeof t.allInLow === 'number') {
          best = Math.min(best, t.allInLow);
        }
      });
    });
    return Number.isFinite(best) ? best : null;
  }

  function copyEventShare(ev) {
    const bo = evaluateEvent(ev).bestOffer;
    const priceTxt = bo ? `${fmtModePrice(bo.allInLow)}${modeSuffix()} (${bo.label})` : 'Check sites';
    const text = `${ev.title} — ${ev.eventDateLabel || 'TBD'} @ ${ev.venue || ''}${ev.city ? `, ${ev.city}` : ''} · ${priceTxt}${bo?.url ? `\n${bo.url}` : ''}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => { triggerHaptic('confirm'); showToast('Event details copied to clipboard!'); },
        () => { triggerHaptic('warn'); showToast('Copy unavailable — use detail drawer link'); }
      );
    } else {
      showToast('Share text ready in detail drawer');
    }
  }

  function getFilteredEvents() {
    const q = state.search.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return getAllEvents().filter((ev) => {
      // When the user actively searches, search across ALL hubs, ALL areas (incl. National), and ALL dates.
      if (q) {
        const hay = `${ev.title} ${ev.subtitle || ''} ${ev.venue || ''} ${ev.city || ''} ${ev.category || ''} ${ev.hub || ''} ${ev.notes || ''} ${(ev.tags || []).join(' ')}`.toLowerCase();
        return tokens.every((tok) => hay.includes(tok));
      }
      if (state.activeHub === 'watchlist') {
        if (!state.watchlist.has(ev.id)) return false;
      } else if (state.activeHub !== 'all' && ev.hub !== state.activeHub) {
        return false;
      }
      if (!isWithinDays(ev, state.windowDays)) return false;
      if (state.alertsOnly && !evaluateEvent(ev).alertHit) return false;
      if (state.genres.size > 0 && !state.genres.has(ev.genre)) return false;
      if (state.filterRegion !== 'all' && ev.region !== state.filterRegion) return false;
      if (state.weekendOnly && !isWeekendEvent(ev)) return false;
      if (state.driveFilter !== 'all') {
        const mins = getDriveMinutes(ev);
        if (state.driveFilter === 'national') {
          if (ev.region !== 'national') return false;
        } else {
          const cap = Number(state.driveFilter);
          if (mins > cap) return false;
        }
      }
      if (state.maxPrice !== 'all') {
        const cap = Number(state.maxPrice);
        const bo = evaluateEvent(ev).bestOffer;
        if (!bo) return false;
        const displayed = state.priceMode === 'total' ? bo.allInLow * state.minSeats : bo.allInLow;
        if (displayed > cap) return false;
      }
      return true;
    });
  }

  function sortEvents(list) {
    return [...list].sort((a, b) => {
      if (state.sort === 'priority') {
        return (b.priorityScore || 0) - (a.priorityScore || 0);
      }
      if (state.sort === 'drop') {
        return (Date.parse(a.dropDate) || Infinity) - (Date.parse(b.dropDate) || Infinity);
      }
      if (state.sort === 'price') {
        const pa = evaluateEvent(a).bestOffer?.allInLow ?? Infinity;
        const pb = evaluateEvent(b).bestOffer?.allInLow ?? Infinity;
        return pa - pb;
      }
      if (state.sort === 'overall') {
        const pa = getAnyTierLow(a) ?? Infinity;
        const pb = getAnyTierLow(b) ?? Infinity;
        return pa - pb;
      }
      if (state.sort === 'savings') {
        return getEventSavings(b) - getEventSavings(a);
      }
      if (state.sort === 'drive') {
        return getDriveMinutes(a) - getDriveMinutes(b);
      }
      return (Date.parse(a.eventDate) || Infinity) - (Date.parse(b.eventDate) || Infinity);
    });
  }

  function renderHubPills() {
    const container = document.getElementById('hubPills');
    if (!container) return;
    const all = getAllEvents();
    const items = [
      { key: 'all', label: 'All', count: all.length },
      { key: 'concerts', label: '🎵 Concerts', count: all.filter((e) => e.hub === 'concerts').length },
      { key: 'comedy', label: '😂 Comedy', count: all.filter((e) => e.hub === 'comedy').length },
      { key: 'podcasts', label: '🎙️ Podcasts', count: all.filter((e) => e.hub === 'podcasts').length },
      { key: 'celtics', label: '☘️ Celtics', count: all.filter((e) => e.hub === 'celtics').length },
      { key: 'bruins', label: '🐻 Bruins', count: all.filter((e) => e.hub === 'bruins').length },
      { key: 'other', label: '🏈 Patriots & Local', count: all.filter((e) => e.hub === 'other').length },
      { key: 'watchlist', label: '★ Favorites', count: all.filter((e) => state.watchlist.has(e.id)).length }
    ];

    container.innerHTML = items
      .map(
        (it) => `
        <button type="button" class="pill ${state.activeHub === it.key ? 'active' : ''}" data-hub="${it.key}" role="tab" aria-selected="${state.activeHub === it.key}">
          <span>${escapeHtml(it.label)}</span>
          <span class="pill-count tabular">${it.count}</span>
        </button>`
      )
      .join('');

    document.querySelectorAll('[data-window]').forEach((b) => {
      b.classList.toggle('active', String(state.windowDays) === b.dataset.window);
    });
    renderGenrePills();
  }

  const GENRE_OPTIONS = [
    { key: 'all', label: 'All Genres' },
    { key: 'rock_metal', label: '🎸 Rock / Metal' },
    { key: 'punk_hardcore', label: '🔥 Punk / Hardcore' },
    { key: 'pop_indie', label: '✨ Pop / Indie' },
    { key: 'country', label: '🤠 Country' },
    { key: 'hiphop_rnb', label: '🎤 Hip-Hop / R&B' },
    { key: 'edm_alt', label: '⚡ EDM / Alt' },
    { key: 'comedy', label: '😂 Comedy' },
    { key: 'podcasts', label: '🎙️ Podcasts' }
  ];

  function renderGenrePills() {
    const el = document.getElementById('genrePills');
    if (!el) return;
    const all = getAllEvents();
    const selCount = state.genres.size;
    el.innerHTML = GENRE_OPTIONS.map((g) => {
      const isAll = g.key === 'all';
      const isActive = isAll ? selCount === 0 : state.genres.has(g.key);
      const count = isAll ? (selCount > 0 ? `${selCount} on` : all.length) : all.filter((e) => e.genre === g.key).length;
      const cls = ['genre-pill', isActive ? 'active' : '', (!isAll && isActive && selCount > 1) ? 'active-multi' : ''].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-genre="${g.key}" role="tab" aria-selected="${isActive}">
        <span>${escapeHtml(g.label)}</span>
        <span class="pill-count tabular">${count}</span>
      </button>`;
    }).join('');
  }

  function renderKPIs(filtered) {
    const all = getAllEvents();
    const soon180 = all.filter((e) => isWithinDays(e, 180)).length;
    const soon30 = all.filter((e) => isWithinDays(e, 30)).length;
    const watchlistCount = all.filter((e) => state.watchlist.has(e.id)).length;
    const alertHitCount = all.filter((e) => evaluateEvent(e).alertHit).length;

    document.getElementById('kpiTotal').textContent = String(filtered.length);
    const qActive = state.search.trim().length > 0;
    const areaText = state.filterRegion === 'all' ? 'All areas' : REGION_LABELS[state.filterRegion] || state.filterRegion;
    const winText = state.windowDays === 'all' ? 'All dates' : `${state.windowDays}d`;
    document.getElementById('kpiTotalSub').textContent = qActive ? 'All dates & locations' : `${areaText} · ${winText}`;
    document.getElementById('kpiSoon180').textContent = String(soon180);
    document.getElementById('kpiSoon30Sub').textContent = `${soon30} in next 30d`;
    document.getElementById('kpiWatchlist').textContent = String(watchlistCount);
    document.getElementById('kpiAlertsHit').textContent = String(alertHitCount);
    document.querySelectorAll('[data-kpi-filter]').forEach((btn) => {
      const k = btn.dataset.kpiFilter;
      const active =
        (k === 'watchlist' && state.activeHub === 'watchlist') ||
        (k === 'alerts' && state.alertsOnly) ||
        (k === '180' && String(state.windowDays) === '180' && state.activeHub === 'all' && !state.alertsOnly) ||
        (k === 'reset' && state.activeHub === 'all' && !state.alertsOnly && state.windowDays === 'all');
      btn.classList.toggle('kpi-active', active);
    });
  }

  function renderEventCard(ev) {
    const { offers, bestOffer, target, alertHit } = evaluateEvent(ev);
    const cd = formatCountdown(ev);
    const watched = state.watchlist.has(ev.id);
    const hasAlert = typeof target === 'number';
    const regionShort = ev.region === 'providence' ? 'PVD' : ev.region === 'worcester' ? 'Palladium' : ev.region === 'mansfield' ? 'Xfinity' : ev.region === 'foxborough' ? 'Gillette' : ev.region === 'national' ? 'National' : 'Boston';
    const statusMap = { dropping_soon: 'Dropping Soon', presale: 'Presale', live: 'Live', on_sale: 'On Sale' };
    const statusLabel = statusMap[ev.status] || ev.status;

    const artistName = ev.artistName || ev.title;
    const artistUrl = `https://www.google.com/search?q=${encodeURIComponent(artistName + ' tour tickets 2027')}`;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ev.venue || ''} ${ev.city || ''}`.trim())}`;
    const cityEventsUrl = `https://www.google.com/search?q=${encodeURIComponent(`${ev.city || 'Providence RI'} concerts events 2027`)}`;
    const dropUrl = ev.marketplaces?.ticketmaster?.url || ev.marketplaces?.seatgeek?.url || '#';
    const activeTierLabel = state.tier === 'floor'
      ? (ev.floorLabel || 'Floor / Pit')
      : state.tier === 'all'
        ? (bestOffer?.tier === 'floor' ? (ev.floorLabel || 'Floor / Pit') : `Best (${bestOffer?.tier || 'Any'}s)`)
        : `${state.tier}-Level`;

    const isComparing = state.compareIds.includes(ev.id);
    const evMs = Date.parse(ev.eventDate);
    const isFarOut = !Number.isNaN(evMs) && evMs - Date.now() > 365 * 86400 * 1000;
    const sourceBadge = ev.priceSource === 'verified-partial'
      ? '<span class="badge badge-verified">Verified From</span>'
      : '<span class="badge badge-sample">Sample Est.</span>';

    const mpHtml = offers
      .map((o) => {
        const isBest = Boolean(bestOffer && bestOffer.id === o.id);
        const cls = ['mp-box', 'mp-box-link', isBest ? 'best' : '', !o.eligible ? 'insufficient' : ''].filter(Boolean).join(' ');
        const tierLabel = o.tier === 'floor' ? 'Floor · ' : (state.tier === 'all' && o.tier ? `${o.tier}s · ` : '');
        return `
          <a class="${cls}" href="${escapeHtml(o.url)}" target="_blank" rel="noopener noreferrer" title="Open ${escapeHtml(o.label)} for ${escapeHtml(ev.title)}">
            <div class="mp-left">
              <div class="mp-head">
                <span>${escapeHtml(o.label)}</span>
                ${isBest ? '<span class="mp-best-tag">Best</span>' : '<span style="font-size:0.62rem;color:var(--text-muted);">↗</span>'}
              </div>
              <div class="mp-price-sub tabular">
                ${o.eligible ? `${tierLabel}Low ${fmtUSD(o.low)} · Avg ${fmtUSD(o.avg)}` : `Under ${state.minSeats} seats (${o.availableSeats})`}
              </div>
            </div>
            <div class="mp-right">
              <div class="mp-price-main tabular">${o.eligible ? fmtModePrice(o.allInLow) : '—'}</div>
              <div class="mp-price-sub tabular">
                ${o.eligible ? `est. all-in (~${Math.round(o.estFeePct * 100)}%) · ${o.availableSeats} left` : 'filtered out'}
              </div>
            </div>
          </a>`;
      })
      .join('');

    const tagsHtml = (ev.tags || []).slice(0, 3).map((t) =>
      `<button type="button" class="micro-chip micro-chip-tag" data-quick-tag="${escapeHtml(t)}" title="Search ${escapeHtml(t)}">${escapeHtml(t)}</button>`
    ).join('');

    const seatCountLabel = Math.max(2, state.minSeats);
    const twoSeatTotal = bestOffer ? fmtUSD(bestOffer.allInLow * seatCountLabel) : null;
    const eligibleCount = offers.filter((o) => o.eligible).length;

    return `
      <article class="event-card glass ${alertHit ? 'alert-hit' : ''} ${isFarOut ? 'is-far-out' : ''}" data-hub="${escapeHtml(ev.hub || 'concerts')}" data-open-detail="${escapeHtml(ev.id)}" role="button" tabindex="0" aria-label="View full details for ${escapeHtml(ev.title)}" style="--event-accent:${escapeHtml(ev.accentColor || '#38bdf8')}">
        <div class="card-top">
          <div class="card-meta">
            <div class="badge-row">
              <a class="badge badge-link badge-${escapeHtml(ev.status)}" href="${escapeHtml(dropUrl)}" target="_blank" rel="noopener noreferrer" title="Open drop / ticket page">${escapeHtml(statusLabel)} ↗</a>
              <a class="badge badge-link badge-region" href="${cityEventsUrl}" target="_blank" rel="noopener noreferrer" title="More events in ${escapeHtml(ev.city || regionShort)}">${escapeHtml(regionShort)}</a>
              <span class="badge badge-cat">${escapeHtml(ev.category || 'Event')}</span>
              ${sourceBadge}
              ${alertHit ? '<span class="badge badge-alert-hit">Alert Hit</span>' : ''}
            </div>
            <h3 class="event-title">
              <a class="event-title-link" href="${artistUrl}" target="_blank" rel="noopener noreferrer" title="Search ${escapeHtml(artistName)} tour &amp; tickets">${escapeHtml(ev.title)}</a>
            </h3>
            <p class="event-sub">
              <a class="event-sub-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer" title="Open venue in Google Maps">📍 ${escapeHtml(ev.venue || '')}${ev.city ? `, ${escapeHtml(ev.city)}` : ''}</a>
              ${ev.eventDateLabel ? ` · <strong>${escapeHtml(ev.eventDateLabel)}</strong>` : ''}
            </p>
          </div>
          <div class="card-actions">
            <button type="button" class="icon-toggle ${isComparing ? 'comparing' : ''}" data-action="compare" data-id="${escapeHtml(ev.id)}" title="${isComparing ? 'Remove from compare' : 'Pin to side-by-side compare (max 3)'}" aria-label="Compare event">⚖️</button>
            <button type="button" class="full-tour-btn" data-action="tour" data-id="${escapeHtml(ev.id)}" title="View all tour dates">Full Tour ↗</button>
            <button type="button" class="icon-toggle" data-action="share" data-id="${escapeHtml(ev.id)}" title="Copy event summary & best link" aria-label="Share event">🔗</button>
            <button type="button" class="icon-toggle" data-action="ics" data-id="${escapeHtml(ev.id)}" title="Download calendar reminder (.ics)" aria-label="Download calendar event">📅</button>
            <button type="button" class="icon-toggle ${hasAlert ? 'has-alert' : ''}" data-action="alert" data-id="${escapeHtml(ev.id)}" title="${hasAlert ? `Target ≤ ${fmtUSD(target)}` : 'Set target price alert'}" aria-label="Set price alert">
              🔔
            </button>
            <button type="button" class="icon-toggle ${watched ? 'watched' : ''}" data-action="watch" data-id="${escapeHtml(ev.id)}" title="${watched ? 'Remove from favorites' : 'Save to favorites'}" aria-label="Toggle favorite">
              ${watched ? '★' : '☆'}
            </button>
          </div>
        </div>

        <div class="hero-price-strip">
          <div class="hero-price-left">
            <span class="hero-tier-kicker">🔥 ${escapeHtml(activeTierLabel)} · Lowest All-In</span>
            <span class="hero-price-main tabular ${state.flashPrices ? 'price-flash' : ''}">${bestOffer ? `${fmtModePrice(bestOffer.allInLow)}<span style="font-size:0.78rem;font-weight:700;opacity:0.8;">${modeSuffix()}</span>` : 'Check Sites'}</span>
            <span class="hero-price-sub tabular">
              ${bestOffer ? `${escapeHtml(bestOffer.label)} · ~${twoSeatTotal} for ${seatCountLabel} · ${eligibleCount}/4 sites` : 'No eligible listings for filter'}
            </span>
          </div>
          <div class="hero-right-cluster">
            <div class="seat-map-mini" title="Stylized zone preview — highlighted: ${escapeHtml(activeTierLabel)} (tap card for interactive map)">
              ${renderSeatMapSVG(ev, state.tier, false)}
            </div>
            ${bestOffer ? `<a class="hero-buy-btn" href="${escapeHtml(bestOffer.url)}" target="_blank" rel="noopener noreferrer">Best Price ↗</a>` : `<a class="hero-buy-btn" href="${escapeHtml(dropUrl)}" target="_blank" rel="noopener noreferrer">Check Drop ↗</a>`}
          </div>
        </div>

        <div class="info-strip">
          <div class="info-left">
            <span class="countdown-chip tabular ${cd.cls}" data-countdown-id="${escapeHtml(ev.id)}">${escapeHtml(cd.text)}</span>
            ${ev.driveFromJohnston ? `<a class="event-sub-link" href="${escapeHtml(ev.directionsUrl || mapsUrl)}" target="_blank" rel="noopener noreferrer" title="Open driving directions">🚗 ${escapeHtml(ev.driveFromJohnston)} ↗</a>` : ''}
          </div>
          <span class="priority-pill tabular">P${escapeHtml(ev.priorityScore ?? 50)}</span>
        </div>

        <div class="quick-route-row">
          <a class="route-pill dir" href="${escapeHtml(ev.directionsUrl || mapsUrl)}" target="_blank" rel="noopener noreferrer" title="Google Maps Directions">🧭 Directions ↗</a>
          <a class="route-pill park" href="${escapeHtml(ev.parkingUrl || 'https://spothero.com/')}" target="_blank" rel="noopener noreferrer" title="Check SpotHero parking rates">🅿️ ${escapeHtml(ev.parkingPriceEst || '$20–$40 est.')} ↗</a>
          <a class="route-pill" href="${escapeHtml(ev.transitUrl || mapsUrl)}" target="_blank" rel="noopener noreferrer" title="Transit / MBTA route">🚆 Transit ↗</a>
          <a class="route-pill" href="${escapeHtml(ev.policyUrl || '#')}" target="_blank" rel="noopener noreferrer" title="Bag policy &amp; doors FAQ">🎒 Policy ↗</a>
        </div>

        <div class="mp-grid">${mpHtml}</div>
        ${renderSpreadBar(offers)}

        <div class="micro-meta-row">
          ${ev.doorsTime ? `<span class="micro-chip">🚪 ${escapeHtml(ev.doorsTime)}</span>` : ''}
          ${ev.parkingTransitTip ? `<span class="micro-chip" title="${escapeHtml(ev.parkingTransitTip)}">🅿️ ${escapeHtml(ev.parkingTransitTip.split(';')[0].slice(0, 34))}${ev.parkingTransitTip.length > 34 ? '…' : ''}</span>` : ''}
          ${ev.agePolicy ? `<span class="micro-chip">🎒 ${escapeHtml(ev.agePolicy)}</span>` : ''}
          ${ev.venueUrl ? `<a class="micro-chip" href="${escapeHtml(ev.venueUrl)}" target="_blank" rel="noopener noreferrer">Venue Cal ↗</a>` : ''}
          ${tagsHtml}
        </div>

        ${ev.notes ? `<p class="card-notes">${escapeHtml(ev.notes)}</p>` : ''}

        <div class="card-footer">
          <span class="target-summary tabular">
            ${hasAlert ? `🔔 Alert target: ≤ ${fmtUSD(target)} all-in` : `Default focus: ${escapeHtml(ev.floorLabel || 'Floor / Pit')}`}
          </span>
          ${ev.isCustom ? `<button type="button" class="btn btn-ghost" style="padding:0.2rem 0.45rem;font-size:0.68rem;color:var(--status-red);" data-action="delete" data-id="${escapeHtml(ev.id)}">Remove</button>` : `<span class="card-detail-cue">Full Details &amp; Tiers ↗</span>`}
        </div>
      </article>`;
  }

  function renderUniversalSearchCard(rawQuery, hasMatches) {
    const q = rawQuery.trim();
    if (q.length < 2) return '';
    const enc = encodeURIComponent(q);
    const links = [
      { label: 'Ticketmaster', sub: 'Primary + Verified Resale', url: `https://www.ticketmaster.com/search?q=${enc}` },
      { label: 'SeatGeek', sub: 'All US tours & comedy', url: `https://seatgeek.com/search?search=${enc}` },
      { label: 'StubHub', sub: 'Secondary resale listings', url: `https://www.stubhub.com/secure/search?q=${enc}` },
      { label: 'Vivid Seats', sub: 'Resale + rewards', url: `https://www.vividseats.com/search?searchTerm=${enc}` },
      { label: 'Live Nation', sub: 'Amphitheaters & tours', url: `https://www.livenation.com/search?q=${enc}` },
      { label: 'Bandsintown', sub: 'Tour dates & alerts', url: `https://www.bandsintown.com/search?q=${enc}` },
      { label: 'AXS', sub: 'Arena & theater shows', url: `https://www.axs.com/search?q=${enc}` },
      { label: 'Google Search', sub: 'Tours, news & presales', url: `https://www.google.com/search?q=${enc}+tickets+2027` }
    ];
    const heading = hasMatches
      ? `Search everywhere else for “${escapeHtml(q)}”`
      : `Find “${escapeHtml(q)}” tickets anywhere`;
    const sub = hasMatches
      ? 'Not seeing a specific city or date in your saved catalog? Jump straight to live listings nationwide.'
      : 'No saved match in your local catalog yet — tap any marketplace below to check live dates, tours, or comedy shows nationwide.';
    return `
      <section class="universal-search-card glass" aria-label="Universal ticket search links">
        <div class="universal-search-head">
          <div>
            <h3>${heading}</h3>
            <p>${sub}</p>
          </div>
          <span class="badge badge-region">All Artists · Comedy · US</span>
        </div>
        <div class="universal-links-grid">
          ${links.map((l) => `
            <a class="universal-link-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(l.label)}</span>
              <span aria-hidden="true">↗</span>
            </a>`).join('')}
        </div>
      </section>`;
  }

  function renderLiveApiResults(rawQuery) {
    const q = rawQuery.trim();
    if (!state.sgClientId || q.length < 2) return '';
    const ls = state.liveSearch;
    if (ls.query !== q) return '';
    if (ls.loading) {
      return `
        <section class="live-api-section">
          <p class="live-api-status">Checking SeatGeek live API nationwide for “${escapeHtml(q)}”…</p>
        </section>`;
    }
    if (ls.error) {
      return `
        <section class="live-api-section">
          <p class="live-api-status">Live SeatGeek lookup unavailable (${escapeHtml(ls.error)}). Use the instant marketplace links below.</p>
        </section>`;
    }
    if (!ls.results.length) {
      return `
        <section class="live-api-section">
          <p class="live-api-status">No upcoming SeatGeek API events found for “${escapeHtml(q)}”.</p>
        </section>`;
    }
    return `
      <section class="live-api-section" aria-label="Live SeatGeek API results">
        <p class="live-api-status">Live SeatGeek API results for “${escapeHtml(q)}” (${ls.results.length}):</p>
        <div class="live-api-grid">
          ${ls.results.map((ev) => {
            const dt = ev.datetime_local ? new Date(ev.datetime_local).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : 'Date TBD';
            const venue = ev.venue ? `${ev.venue.name || ''}${ev.venue.display_location ? ` · ${ev.venue.display_location}` : ''}` : '';
            const low = ev.stats && typeof ev.stats.lowest_price === 'number' ? fmtUSD(ev.stats.lowest_price) : 'Check';
            return `
              <article class="live-result-card glass">
                <h4 class="live-result-title">${escapeHtml(ev.title || ev.short_title || 'Event')}</h4>
                <div class="live-result-meta">${escapeHtml(venue)} · ${escapeHtml(dt)}</div>
                <div class="live-result-bottom">
                  <span class="live-result-price tabular">From ${low}</span>
                  <a class="mp-link" href="${escapeHtml(ev.url || '#')}" target="_blank" rel="noopener noreferrer">SeatGeek ↗</a>
                </div>
              </article>`;
          }).join('')}
        </div>
      </section>`;
  }

  let liveSearchTimer = null;
  function scheduleLiveSeatGeekSearch(rawQuery) {
    clearTimeout(liveSearchTimer);
    const q = rawQuery.trim();
    if (!state.sgClientId || q.length < 2) {
      state.liveSearch = { query: '', loading: false, results: [], error: '' };
      return;
    }
    liveSearchTimer = setTimeout(async () => {
      state.liveSearch = { query: q, loading: true, results: [], error: '' };
      renderSections();
      try {
        const url = `https://api.seatgeek.com/2/events?client_id=${encodeURIComponent(state.sgClientId)}&q=${encodeURIComponent(q)}&taxonomies.name=concert,comedy,sports&per_page=8`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (state.search.trim() !== q) return;
        state.liveSearch = {
          query: q,
          loading: false,
          results: Array.isArray(data.events) ? data.events : [],
          error: ''
        };
      } catch {
        if (state.search.trim() !== q) return;
        state.liveSearch = { query: q, loading: false, results: [], error: 'check Client ID or network' };
      }
      renderSections();
    }, 360);
  }

  function renderSections() {
    const container = document.getElementById('sectionsContainer');
    if (!container) return;

    renderHubPills();
    renderDropTicker();
    renderSpotlight();
    renderCompareTray();
    const totalBtn = document.getElementById('totalModeBtn');
    if (totalBtn) totalBtn.textContent = `${Math.max(1, state.minSeats)}-Seat Total`;
    document.querySelectorAll('[data-pricemode]').forEach((b) => b.classList.toggle('active', b.dataset.pricemode === state.priceMode));
    document.querySelectorAll('[data-groupmode]').forEach((b) => b.classList.toggle('active', b.dataset.groupmode === state.groupMode));
    const qcBtn = document.getElementById('quickCompactBtn');
    if (qcBtn) qcBtn.classList.toggle('active', state.compact);
    const rawQ = state.search.trim();
    const filtered = getFilteredEvents();
    renderKPIs(filtered);

    const scopeBanner = rawQ
      ? `<div class="search-scope-banner glass">
           <span>Searching <strong>all dates &amp; locations</strong> (local + national tours + comedy) for “<strong>${escapeHtml(rawQ)}</strong>”</span>
           <button id="clearSearchBtn" type="button" class="btn btn-ghost" style="padding:0.2rem 0.55rem; font-size:0.7rem;">Clear Search</button>
         </div>`
      : '';

    const liveHtml = rawQ ? renderLiveApiResults(rawQ) : '';
    const universalHtml = renderUniversalSearchCard(rawQ, filtered.length > 0);

    if (!filtered.length) {
      container.innerHTML = `
        ${scopeBanner}
        ${liveHtml}
        ${rawQ.length >= 2 ? universalHtml : `
          <div class="empty-state glass">
            <h3>No matching events</h3>
            <p>Try switching the date window to "All Dates", clearing your search, or choosing All Areas (+ National).</p>
            <button id="resetFiltersBtn" type="button" class="btn btn-primary">Reset Filters</button>
          </div>`}`;
      const clearBtn = document.getElementById('clearSearchBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          state.search = '';
          state.liveSearch = { query: '', loading: false, results: [], error: '' };
          document.getElementById('searchInput').value = '';
          renderSections();
        });
      }
      const resetBtn = document.getElementById('resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.activeHub = 'all';
          state.windowDays = 180;
          state.filterRegion = 'all';
          state.search = '';
          state.tier = 'floor';
          state.minSeats = 2;
          document.getElementById('searchInput').value = '';
          document.getElementById('regionSelect').value = 'all';
          document.getElementById('tierSelect').value = 'floor';
          document.getElementById('seatsSelect').value = '2';
          renderSections();
        });
      }
      return;
    }

    const activeSections = state.groupMode === 'status' ? STATUS_SECTIONS : HUB_SECTIONS;
    const sectionsHtml = activeSections.map((sec) => {
      const items = sortEvents(
        filtered.filter((e) => (state.groupMode === 'status' ? (e.status === sec.key || (sec.key === 'watching' && !['live','dropping_soon','presale','on_sale'].includes(e.status))) : e.hub === sec.key))
      );
      if (!items.length) return '';
      const isCollapsed = Boolean(state.collapsed[sec.key]);
      return `
        <section class="priority-section ${isCollapsed ? 'collapsed' : ''}" data-section="${sec.key}">
          <button type="button" class="section-header glass" data-toggle-section="${sec.key}" aria-expanded="${!isCollapsed}">
            <div class="section-title-wrap">
              <span class="status-dot ${sec.dot}"></span>
              <span class="section-title">${escapeHtml(sec.label)}</span>
              <span class="section-count tabular">${items.length}</span>
            </div>
            <span class="chevron" aria-hidden="true">▾</span>
          </button>
          <div class="section-body">
            <div class="cards-grid">
              ${items.map(renderEventCard).join('')}
            </div>
          </div>
        </section>`;
    }).join('');

    container.innerHTML = `${scopeBanner}${liveHtml}${sectionsHtml}${universalHtml}`;

    const clearBtn = document.getElementById('clearSearchBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.search = '';
        state.liveSearch = { query: '', loading: false, results: [], error: '' };
        document.getElementById('searchInput').value = '';
        renderSections();
      });
    }
  }

  function updateCountdownsOnly() {
    const map = new Map(getAllEvents().map((e) => [e.id, e]));
    document.querySelectorAll('[data-countdown-id]').forEach((node) => {
      const ev = map.get(node.dataset.countdownId);
      if (!ev) return;
      const cd = formatCountdown(ev);
      node.textContent = cd.text;
      node.className = `countdown-chip tabular ${cd.cls}`;
    });
  }

  function renderSkeletons(cardCount = 4) {
    const container = document.getElementById('sectionsContainer');
    if (!container) return;
    const cards = Array.from({ length: cardCount }, () => `
      <div class="skel-card" aria-hidden="true">
        <div class="skel-row">
          <div class="skel-block skel-pill"></div>
          <div class="skel-block skel-badge"></div>
        </div>
        <div class="skel-block skel-title"></div>
        <div class="skel-block skel-meta"></div>
        <div class="skel-price-band">
          <div class="skel-block skel-price"></div>
          <div class="skel-block skel-btn"></div>
        </div>
      </div>`).join('');
    container.innerHTML = `
      <div class="skel-section" aria-busy="true" aria-label="Loading events">
        <div class="skel-head">
          <div class="skel-block skel-head-title"></div>
          <div class="skel-block skel-head-count"></div>
        </div>
        <div class="cards-grid skel-grid">${cards}</div>
      </div>`;
  }

  let _splashHidden = false;
  function dismissSplash(immediate = false) {
    if (_splashHidden) return;
    _splashHidden = true;
    const splash = document.getElementById('appSplash');
    if (!splash) return;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (immediate || prefersReduced) {
      splash.classList.add('splash-exit');
      setTimeout(() => { splash.hidden = true; }, prefersReduced ? 40 : 280);
      return;
    }
    splash.classList.add('splash-exit');
    setTimeout(() => { splash.hidden = true; }, 420);
  }

  async function loadDataset(showFeedback = false) {
    const hairline = document.getElementById('progressHairline');
    const icon = document.getElementById('refreshIcon');
    const refreshBtn = document.getElementById('refreshBtn');
    const container = document.getElementById('sectionsContainer');
    const ptrBanner = document.getElementById('ptrBanner');
    const ptrText = document.getElementById('ptrText');
    const isInitial = !state.baseEvents.length;

    if (hairline) {
      hairline.classList.remove('active');
      void hairline.offsetWidth;
      hairline.classList.add('active');
    }
    if (icon) icon.classList.add('spin');
    if (refreshBtn) refreshBtn.classList.add('is-refreshing');

    if (isInitial) {
      renderSkeletons(6);
    } else if (showFeedback && container) {
      container.classList.add('is-refresh-dim');
    }

    const startMs = Date.now();
    let usedFallback = false;
    try {
      const embedded = document.getElementById('embedded-events-data');
      let payload = null;
      if (embedded) {
        payload = JSON.parse(embedded.textContent);
      } else if (window.location.protocol === 'file:') {
        payload = FALLBACK_PAYLOAD;
        usedFallback = true;
      } else {
        const res = await fetch(`./data/events.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        payload = await res.json();
      }
      state.meta = payload.meta || {};
      state.baseEvents = Array.isArray(payload.events) ? payload.events : [];
    } catch {
      if (!state.baseEvents.length && FALLBACK_PAYLOAD?.events?.length) {
        state.meta = FALLBACK_PAYLOAD.meta || {};
        state.baseEvents = FALLBACK_PAYLOAD.events;
        usedFallback = true;
      }
      if (showFeedback) {
        showToast(usedFallback ? 'Loaded built-in snapshot (offline/local mode)' : 'Offline cache active — could not refresh feed');
      }
    }

    // Brief intentional settle time so shimmer skeletons / spin feel smooth, never strobing
    const minWait = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : (showFeedback ? 340 : 180);
    const elapsed = Date.now() - startMs;
    if (elapsed < minWait) {
      await new Promise((r) => setTimeout(r, minWait - elapsed));
    }

    const updatedEl = document.getElementById('lastUpdatedLabel');
    if (updatedEl) {
      const ts = state.meta.lastUpdated ? new Date(state.meta.lastUpdated) : new Date();
      const stamp = Number.isNaN(ts.getTime())
        ? 'Concerts · Celtics · Bruins · Patriots'
        : `Concerts · Comedy · Celtics · Bruins · Updated ${ts.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
      updatedEl.textContent = stamp;
    }

    if (isAnyModalOpen()) {
      _pendingRefreshAfterModal = true;
      if (container) container.classList.remove('is-refresh-dim');
    } else {
      if (container) {
        container.classList.remove('is-refresh-dim');
        container.classList.remove('sections-entering');
      }
      renderSections();
      if (container) {
        void container.offsetWidth;
        container.classList.add('sections-entering');
        setTimeout(() => container.classList.remove('sections-entering'), 550);
      }
    }

    if (icon) icon.classList.remove('spin');
    if (refreshBtn) {
      refreshBtn.classList.remove('is-refreshing');
      if (showFeedback) {
        refreshBtn.classList.add('refresh-done');
        setTimeout(() => refreshBtn.classList.remove('refresh-done'), 900);
      }
    }
    if (ptrBanner) {
      ptrBanner.classList.remove('visible', 'is-loading', 'is-ready');
      ptrBanner.style.transform = '';
    }
    if (ptrText) ptrText.textContent = 'Pull to refresh';

    scheduleIdle(() => persistSWRCache());
    if (showFeedback) {
      triggerHaptic('confirm');
      state.flashPrices = true;
      renderSections();
      setTimeout(() => { state.flashPrices = false; }, 950);
      showToast('Updated · Ticket list refreshed');
    }
  }

  function toIcsStamp(date) {
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }

  function downloadICS(ev, mode = 'event') {
    const isDrop = mode === 'drop';
    const rawDate = isDrop ? ev.dropDate : ev.eventDate;
    const start = rawDate ? new Date(rawDate) : new Date(Date.now() + 86400 * 1000);
    if (Number.isNaN(start.getTime())) return;
    const end = new Date(start.getTime() + (isDrop ? 30 : 150) * 60 * 1000);
    const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
    const summary = isDrop ? `TICKET DROP: ${ev.title}` : ev.title;
    const desc = [
      ev.subtitle || '',
      ev.parkingTransitTip ? `Transit/Parking: ${ev.parkingTransitTip}` : '',
      ev.bagPolicy ? `Bag Policy: ${ev.bagPolicy}` : '',
      ev.marketplaces?.ticketmaster?.url ? `Ticketmaster: ${ev.marketplaces.ticketmaster.url}` : '',
      ev.marketplaces?.seatgeek?.url ? `SeatGeek: ${ev.marketplaces.seatgeek.url}` : '',
      ev.marketplaces?.vividseats?.url ? `Vivid Seats: ${ev.marketplaces.vividseats.url}` : ''
    ].filter(Boolean).join('\n');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//gitmattinthehub//Ticket Drop Watch//EN',
      'BEGIN:VEVENT',
      `UID:${ev.id}-${mode}@ticketdropwatch`,
      `DTSTAMP:${toIcsStamp(new Date())}`,
      `DTSTART:${toIcsStamp(start)}`,
      `DTEND:${toIcsStamp(end)}`,
      `SUMMARY:${esc(summary)}`,
      `LOCATION:${esc(`${ev.venue || ''}${ev.city ? ', ' + ev.city : ''}`)}`,
      `DESCRIPTION:${esc(desc)}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT15M',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(summary)}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ev.id}-${mode}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    triggerHaptic('confirm');
    showToast(isDrop ? 'Drop alert .ics downloaded' : 'Event calendar .ics downloaded');
  }

  function renderSpreadBar(offers) {
    const valid = offers.filter((o) => o.eligible && typeof o.allInLow === 'number');
    if (valid.length < 2) return '';
    const vals = valid.map((o) => o.allInLow);
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const span = Math.max(1, maxV - minV);
    const save = (maxV - minV) * priceMult();
    const clsMap = { ticketmaster: 'tm', seatgeek: 'sg', stubhub: 'sh', vividseats: 'vs' };
    const dots = valid.map((o) => {
      const pct = maxV === minV ? 50 : Math.round(((o.allInLow - minV) / span) * 100);
      return `<span class="spread-dot ${clsMap[o.id] || 'tm'}" style="left:${pct}%" title="${escapeHtml(o.label)}: ${fmtModePrice(o.allInLow)}"></span>`;
    }).join('');
    return `
      <div class="spread-wrap">
        <div class="spread-head">
          <span class="tabular">Spread: <strong>${fmtModePrice(minV)}</strong> → ${fmtModePrice(maxV)}</span>
          ${save > 0 ? `<span class="spread-savings tabular">Save ${fmtUSD(save)} picking best</span>` : '<span>Tied</span>'}
        </div>
        <div class="spread-track">${dots}</div>
        <div class="spread-legend">
          <span><i style="background:#38bdf8"></i>TM</span>
          <span><i style="background:#34d399"></i>SG</span>
          <span><i style="background:#c084fc"></i>SH</span>
          <span><i style="background:#fb7185"></i>VS</span>
        </div>
      </div>`;
  }

  function renderSeatMapSVG(ev, activeTier, interactive = false) {
    const hub = ev.hub || 'concerts';
    const isSel = (t) => activeTier === t || (activeTier === 'all' && t === 'floor');
    const col = {
      floor: '#f43f5e',
      '100': '#38bdf8',
      '200': '#a855f7',
      '300': '#34d399'
    };
    const op = (t) => (isSel(t) ? '0.96' : '0.32');
    const st = (t) => (isSel(t) ? '#ffffff' : 'rgba(255,255,255,0.22)');
    const sw = (t) => (isSel(t) ? '2' : '0.8');
    const attr = (t) => {
      const cls = ['seat-zone', isSel(t) ? 'seat-zone-active' : ''].filter(Boolean).join(' ');
      return interactive ? `class="${cls}" data-map-tier="${t}"` : (isSel(t) ? 'class="seat-zone-active"' : '');
    };

    if (hub === 'celtics') {
      return `<svg viewBox="0 0 180 100" role="img" aria-label="Stylized basketball seating zone map">
        <rect x="6" y="4" width="168" height="92" rx="18" fill="${col['300']}" fill-opacity="${op('300')}" stroke="${st('300')}" stroke-width="${sw('300')}" ${attr('300')}/>
        <rect x="20" y="13" width="140" height="74" rx="14" fill="${col['200']}" fill-opacity="${op('200')}" stroke="${st('200')}" stroke-width="${sw('200')}" ${attr('200')}/>
        <rect x="34" y="22" width="112" height="56" rx="10" fill="${col['100']}" fill-opacity="${op('100')}" stroke="${st('100')}" stroke-width="${sw('100')}" ${attr('100')}/>
        <rect x="46" y="30" width="88" height="40" rx="6" fill="${col.floor}" fill-opacity="${op('floor')}" stroke="${st('floor')}" stroke-width="${sw('floor')}" ${attr('floor')}/>
        <rect x="53" y="35" width="74" height="30" rx="3" fill="#0d5c37" stroke="#facc15" stroke-width="1"/>
        <circle cx="90" cy="50" r="6" fill="none" stroke="#facc15" stroke-width="1"/>
        <line x1="90" y1="35" x2="90" y2="65" stroke="#facc15" stroke-width="1"/>
      </svg>`;
    }
    if (hub === 'bruins' || (hub === 'other' && ev.category === 'AHL')) {
      return `<svg viewBox="0 0 180 100" role="img" aria-label="Stylized hockey rink seating zone map">
        <rect x="6" y="4" width="168" height="92" rx="22" fill="${col['300']}" fill-opacity="${op('300')}" stroke="${st('300')}" stroke-width="${sw('300')}" ${attr('300')}/>
        <rect x="20" y="13" width="140" height="74" rx="18" fill="${col['200']}" fill-opacity="${op('200')}" stroke="${st('200')}" stroke-width="${sw('200')}" ${attr('200')}/>
        <rect x="34" y="22" width="112" height="56" rx="14" fill="${col['100']}" fill-opacity="${op('100')}" stroke="${st('100')}" stroke-width="${sw('100')}" ${attr('100')}/>
        <rect x="46" y="30" width="88" height="40" rx="12" fill="${col.floor}" fill-opacity="${op('floor')}" stroke="${st('floor')}" stroke-width="${sw('floor')}" ${attr('floor')}/>
        <rect x="53" y="35" width="74" height="30" rx="10" fill="#dbeafe" stroke="#0f172a" stroke-width="1"/>
        <line x1="90" y1="35" x2="90" y2="65" stroke="#ef4444" stroke-width="1.2"/>
        <line x1="76" y1="35" x2="76" y2="65" stroke="#2563eb" stroke-width="1"/>
        <line x1="104" y1="35" x2="104" y2="65" stroke="#2563eb" stroke-width="1"/>
      </svg>`;
    }
    if (hub === 'other') {
      return `<svg viewBox="0 0 180 100" role="img" aria-label="Stylized stadium seating zone map">
        <rect x="6" y="4" width="168" height="92" rx="24" fill="${col['300']}" fill-opacity="${op('300')}" stroke="${st('300')}" stroke-width="${sw('300')}" ${attr('300')}/>
        <rect x="20" y="13" width="140" height="74" rx="18" fill="${col['200']}" fill-opacity="${op('200')}" stroke="${st('200')}" stroke-width="${sw('200')}" ${attr('200')}/>
        <rect x="34" y="22" width="112" height="56" rx="12" fill="${col['100']}" fill-opacity="${op('100')}" stroke="${st('100')}" stroke-width="${sw('100')}" ${attr('100')}/>
        <rect x="45" y="29" width="90" height="42" rx="8" fill="${col.floor}" fill-opacity="${op('floor')}" stroke="${st('floor')}" stroke-width="${sw('floor')}" ${attr('floor')}/>
        <rect x="52" y="35" width="76" height="30" rx="2" fill="#15803d" stroke="rgba(255,255,255,0.75)" stroke-width="1"/>
        <line x1="90" y1="35" x2="90" y2="65" stroke="rgba(255,255,255,0.65)" stroke-width="1"/>
        <line x1="71" y1="35" x2="71" y2="65" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>
        <line x1="109" y1="35" x2="109" y2="65" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>
      </svg>`;
    }
    if (ev.region === 'worcester') {
      return `<svg viewBox="0 0 180 100" role="img" aria-label="The Palladium GA Standing Floor and Balcony layout">
        <rect x="18" y="64" width="144" height="28" rx="8" fill="${col['200']}" fill-opacity="${op('200')}" stroke="${st('200')}" stroke-width="${sw('200')}" ${attr('200')}/>
        <text x="90" y="81" text-anchor="middle" font-size="7" font-weight="800" fill="#ffffff" letter-spacing="0.8">BALCONY / MEZZ</text>
        <rect x="26" y="26" width="128" height="34" rx="10" fill="${col.floor}" fill-opacity="${op('floor')}" stroke="${st('floor')}" stroke-width="${sw('floor')}" ${attr('floor')}/>
        <text x="90" y="46" text-anchor="middle" font-size="7.5" font-weight="800" fill="#ffffff" letter-spacing="0.9">GA FLOOR / PIT</text>
        <rect x="44" y="6" width="92" height="15" rx="4" fill="rgba(255,255,255,0.24)" stroke="rgba(255,255,255,0.6)" stroke-width="1"/>
        <text x="90" y="16" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff" letter-spacing="1.2">STAGE</text>
      </svg>`;
    }
    // Concert / Comedy Stage + Pit/Floor + Lower + Upper
    return `<svg viewBox="0 0 180 100" role="img" aria-label="Stylized concert stage and floor seating map">
      <path d="M18 32 A76 62 0 0 0 162 32 L144 34 A58 46 0 0 1 36 34 Z" fill="${col['300']}" fill-opacity="${op('300')}" stroke="${st('300')}" stroke-width="${sw('300')}" ${attr('300')}/>
      <path d="M32 30 A62 48 0 0 0 148 30 L132 32 A46 34 0 0 1 48 32 Z" fill="${col['200']}" fill-opacity="${op('200')}" stroke="${st('200')}" stroke-width="${sw('200')}" ${attr('200')}/>
      <path d="M46 28 A46 34 0 0 0 134 28 L119 30 A30 22 0 0 1 61 30 Z" fill="${col['100']}" fill-opacity="${op('100')}" stroke="${st('100')}" stroke-width="${sw('100')}" ${attr('100')}/>
      <rect x="60" y="23" width="60" height="24" rx="8" fill="${col.floor}" fill-opacity="${op('floor')}" stroke="${st('floor')}" stroke-width="${sw('floor')}" ${attr('floor')}/>
      <rect x="52" y="6" width="76" height="14" rx="4" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.55)" stroke-width="1"/>
      <text x="90" y="16" text-anchor="middle" font-size="8" font-weight="800" fill="#ffffff" letter-spacing="1.2">STAGE</text>
      <text x="90" y="38" text-anchor="middle" font-size="6.8" font-weight="800" fill="#ffffff">PIT</text>
    </svg>`;
  }

  function renderDropTicker() {
    const el = document.getElementById('dropTicker');
    if (!el) return;
    const all = getAllEvents();
    if (!all.length) { el.innerHTML = ''; return; }
    const hot = [...all]
      .sort((a, b) => (b.priorityScore || 0) - (a.priorityScore || 0))
      .slice(0, 10);
    const chipsHtml = hot.map((ev) => {
      const bo = evaluateEvent(ev).bestOffer;
      const shortTitle = ev.title.length > 26 ? `${ev.title.slice(0, 25)}…` : ev.title;
      return `<button type="button" class="ticker-chip" data-open-detail="${escapeHtml(ev.id)}">
        <span>${escapeHtml(shortTitle)}</span>
        <span class="ticker-price tabular">${bo ? fmtModePrice(bo.allInLow) : 'TBD'}</span>
      </button>`;
    }).join('');
    el.innerHTML = `
      <span class="ticker-label">⚡ Live Radar</span>
      <div class="ticker-viewport">
        <div class="ticker-track">${chipsHtml}${chipsHtml}</div>
      </div>`;
  }

  function renderSpotlight() {
    const el = document.getElementById('spotlightStrip');
    if (!el) return;
    const all = getAllEvents();
    if (!all.length) { el.innerHTML = ''; return; }

    const localConcert = sortEvents(all.filter((e) => e.hub === 'concerts' && e.region !== 'national' && isWithinDays(e, 365)))[0];
    const sportsPool = all.filter((e) => (e.hub === 'celtics' || e.hub === 'bruins') && isWithinDays(e, 365));
    const bestSports = [...sportsPool].sort((a, b) => (evaluateEvent(a).bestOffer?.allInLow ?? Infinity) - (evaluateEvent(b).bestOffer?.allInLow ?? Infinity))[0];
    const soonDrop = [...all]
      .filter((e) => e.status === 'dropping_soon' || e.status === 'presale')
      .sort((a, b) => (Date.parse(a.dropDate) || Infinity) - (Date.parse(b.dropDate) || Infinity))[0];

    const picks = [
      localConcert && { ev: localConcert, kicker: '🎵 Soonest Local Concert · Date Night', a1: '#f43f5e', a2: '#f97316' },
      bestSports && { ev: bestSports, kicker: '☘️🐻 Best Celtics / Bruins Value', a1: '#10b981', a2: '#fbbf24' },
      soonDrop && { ev: soonDrop, kicker: '⏱️ Next Ticket Drop / Presale', a1: '#8b5cf6', a2: '#38bdf8' }
    ].filter(Boolean);

    el.innerHTML = picks.map(({ ev, kicker, a1, a2 }) => {
      const { bestOffer } = evaluateEvent(ev);
      const cd = formatCountdown(ev);
      return `
        <article class="spotlight-card glass" data-open-detail="${escapeHtml(ev.id)}" role="button" tabindex="0" style="--spot-accent:${a1};--spot-accent-2:${a2};">
          <div class="spot-sheen" aria-hidden="true"></div>
          <div>
            <div class="spotlight-kicker">${escapeHtml(kicker)}</div>
            <h2 class="spotlight-title">${escapeHtml(ev.title)}</h2>
            <p class="spotlight-sub">${escapeHtml(ev.venue || '')} · ${escapeHtml(ev.eventDateLabel || '')}</p>
          </div>
          <div class="spotlight-bottom">
            <div>
              <div class="spotlight-price tabular">${bestOffer ? `${fmtModePrice(bestOffer.allInLow)}<span style="font-size:0.68rem;opacity:0.75;">${modeSuffix()}</span>` : 'TBD'}</div>
              <div class="spotlight-price-note">${bestOffer ? escapeHtml(bestOffer.label) : escapeHtml(ev.floorLabel || 'Floor / Pit')} · <span class="countdown-chip ${cd.cls}">${escapeHtml(cd.text)}</span></div>
            </div>
            ${bestOffer ? `<a class="hero-buy-btn" style="padding:0.36rem 0.72rem;font-size:0.7rem;" href="${escapeHtml(bestOffer.url)}" target="_blank" rel="noopener noreferrer">Buy ↗</a>` : ''}
          </div>
        </article>`;
    }).join('');
  }

  function renderCompareTray() {
    const tray = document.getElementById('compareTray');
    const chips = document.getElementById('compareTrayChips');
    if (!tray || !chips) return;
    if (!state.compareIds.length) {
      tray.hidden = true;
      return;
    }
    tray.hidden = false;
    const map = new Map(getAllEvents().map((e) => [e.id, e]));
    chips.innerHTML = state.compareIds.map((id) => {
      const ev = map.get(id);
      if (!ev) return '';
      const short = ev.title.length > 22 ? `${ev.title.slice(0, 21)}…` : ev.title;
      return `<span class="compare-chip"><span>${escapeHtml(short)}</span><button type="button" data-uncompare="${escapeHtml(id)}" aria-label="Remove from compare">×</button></span>`;
    }).join('');
  }

  function openCompareModal() {
    const content = document.getElementById('compareModalContent');
    if (!content) return;
    const map = new Map(getAllEvents().map((e) => [e.id, e]));
    const evs = state.compareIds.map((id) => map.get(id)).filter(Boolean);
    if (!evs.length) return;

    const getAnyLow = (ev) => {
      let best = Infinity;
      MARKETPLACES.forEach((mp) => {
        const tiers = ev.marketplaces?.[mp.id]?.tiers || {};
        Object.values(tiers).forEach((t) => {
          if (t && (t.availableSeats || 0) >= state.minSeats && typeof t.allInLow === 'number') {
            best = Math.min(best, t.allInLow);
          }
        });
      });
      return Number.isFinite(best) ? best : null;
    };

    const rows = [
      ['Date / Time', (e) => escapeHtml(e.eventDateLabel || 'TBD')],
      ['Venue & City', (e) => `${escapeHtml(e.venue || '')}<br><span style="color:var(--text-muted);font-size:0.7rem;">${escapeHtml(e.city || '')}</span>`],
      ['Drive (Johnston)', (e) => escapeHtml(e.driveFromJohnston || '—')],
      ['Floor / Pit Low', (e) => {
        const bo = evaluateEvent(e).bestOffer;
        return bo ? `<strong style="color:var(--status-green);">${fmtModePrice(bo.allInLow)}${modeSuffix()}</strong><br><span style="font-size:0.68rem;color:var(--text-muted);">${escapeHtml(bo.label)}</span>` : '—';
      }],
      ['Lowest Any Tier', (e) => {
        const lo = getAnyLow(e);
        return lo !== null ? `<span class="tabular">${fmtModePrice(lo)}${modeSuffix()}</span>` : '—';
      }],
      ['Status / Drop', (e) => escapeHtml(formatCountdown(e).text)],
      ['Doors / Policy', (e) => `${escapeHtml(e.doorsTime || '—')}<br><span style="font-size:0.68rem;color:var(--text-muted);">${escapeHtml(e.agePolicy || '')}</span>`],
      ['Buy Direct', (e) => {
        const bo = evaluateEvent(e).bestOffer;
        const url = bo?.url || e.marketplaces?.ticketmaster?.url || '#';
        return `<a class="btn btn-primary" style="padding:0.35rem 0.7rem;font-size:0.72rem;text-decoration:none;" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${bo ? escapeHtml(bo.label) : 'Check'} ↗</a>`;
      }]
    ];

    content.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Metric</th>
              ${evs.map((e) => `<th>${escapeHtml(e.title)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${rows.map(([label, fn]) => `<tr><td class="row-label">${label}</td>${evs.map((e) => `<td>${fn(e)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>`;
    openModal('compareModal');
  }

  function openFullTour(artistQuery) {
    const q = String(artistQuery || '').trim();
    if (!q) return;
    const ql = q.toLowerCase();
    const stops = getAllEvents()
      .filter((e) => {
        const a = (e.artistName || '').toLowerCase();
        const t = (e.title || '').toLowerCase();
        return (a && (a.includes(ql) || ql.includes(a))) || t.includes(ql);
      })
      .sort((a, b) => (Date.parse(a.eventDate) || Infinity) - (Date.parse(b.eventDate) || Infinity));

    const floorLows = stops.map((s) => evaluateEvent(s).bestOffer?.allInLow).filter((v) => typeof v === 'number');
    const bestTourPrice = floorLows.length ? Math.min(...floorLows) : null;
    const neStops = stops.filter((s) => s.region !== 'national').length;
    const eq = encodeURIComponent(q + ' tour tickets');

    const content = document.getElementById('tourModalContent');
    if (!content) return;
    content.innerHTML = `
      <div class="detail-head">
        <div>
          <div class="badge-row">
            <span class="badge badge-presale">Full Tour Search</span>
            <span class="badge badge-region">${stops.length} ${stops.length === 1 ? 'Stop' : 'Stops'} Tracked</span>
          </div>
          <h2 id="tourModalTitle" class="detail-title">${escapeHtml(q)}</h2>
          <p class="detail-subtitle">All announced stops across all cities &amp; dates (local &amp; 6-month filters bypassed).</p>
        </div>
        <button class="btn btn-ghost btn-icon" type="button" data-close-modal="tourModal" aria-label="Close">✕</button>
      </div>

      <div class="tour-kpi-strip">
        <div class="tour-kpi">
          <div class="tour-kpi-label">Total Stops</div>
          <div class="tour-kpi-val tabular">${stops.length}</div>
        </div>
        <div class="tour-kpi">
          <div class="tour-kpi-label">New England</div>
          <div class="tour-kpi-val tabular">${neStops}</div>
        </div>
        <div class="tour-kpi">
          <div class="tour-kpi-label">Tour Low (${escapeHtml(state.tier === 'floor' ? 'Floor/Pit' : state.tier)})</div>
          <div class="tour-kpi-val tabular">${bestTourPrice !== null ? fmtModePrice(bestTourPrice) : 'Check'}</div>
        </div>
      </div>

      <div class="detail-cta-row" style="margin-bottom:0.8rem;">
        <a class="btn btn-primary" href="https://www.ticketmaster.com/search?q=${eq}" target="_blank" rel="noopener noreferrer">Ticketmaster ↗</a>
        <a class="btn btn-primary" href="https://seatgeek.com/search?search=${eq}" target="_blank" rel="noopener noreferrer">SeatGeek ↗</a>
        <a class="btn btn-primary" href="https://www.stubhub.com/secure/search?q=${eq}" target="_blank" rel="noopener noreferrer">StubHub ↗</a>
        <a class="btn btn-primary" href="https://www.vividseats.com/search?searchTerm=${eq}" target="_blank" rel="noopener noreferrer">Vivid Seats ↗</a>
        <a class="btn" href="https://www.bandsintown.com/search?q=${encodeURIComponent(q)}" target="_blank" rel="noopener noreferrer">Bandsintown ↗</a>
        <a class="btn" href="https://www.livenation.com/search?q=${eq}" target="_blank" rel="noopener noreferrer">Live Nation ↗</a>
      </div>

      <div class="detail-section-title"><span>Chronological Tour Stops</span></div>
      <div class="tour-stop-list">
        ${stops.length ? stops.map((s) => {
          const bo = evaluateEvent(s).bestOffer;
          const localTag = s.region !== 'national' ? ` · 🚗 ${escapeHtml(s.driveFromJohnston || '')}` : ' · ✈️ Travel';
          return `<button type="button" class="tour-stop-row" data-tour-stop-id="${escapeHtml(s.id)}">
            <div>
              <div class="tour-stop-title">${escapeHtml(s.venue || 'TBD')} — ${escapeHtml(s.city || '')}</div>
              <div class="tour-stop-meta">${escapeHtml(s.eventDateLabel || 'TBD')}${localTag}</div>
            </div>
            <div class="tour-stop-price">
              <strong class="tabular">${bo ? fmtModePrice(bo.allInLow) : 'TBD'}</strong>
              <span>${bo ? escapeHtml(bo.label) : 'Check'}</span>
            </div>
          </button>`;
        }).join('') : `<div class="card-notes">No cached tour dates yet — use the 6 full-tour links above to check live announced dates.</div>`}
      </div>
    `;

    const closeBtn = content.querySelector('[data-close-modal="tourModal"]');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal('tourModal'));
    content.querySelectorAll('[data-tour-stop-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal('tourModal');
        openEventDetail(btn.dataset.tourStopId);
      });
    });
    openModal('tourModal');
  }

  function openEventDetail(eventId) {
    const ev = getAllEvents().find((x) => x.id === eventId);
    if (!ev) return;
    state.activeDetailEventId = eventId;

    const { offers, bestOffer, target, alertHit } = evaluateEvent(ev);
    const cd = formatCountdown(ev);
    const watched = state.watchlist.has(ev.id);
    const hasAlert = typeof target === 'number';
    const statusMap = { dropping_soon: 'Dropping Soon', presale: 'Presale', live: 'Live', on_sale: 'On Sale' };
    const statusLabel = statusMap[ev.status] || ev.status;
    const regionLabel = REGION_LABELS[ev.region] || ev.city || 'US';

    const eventDt = ev.eventDate ? new Date(ev.eventDate) : null;
    const fullDateStr = eventDt && !Number.isNaN(eventDt.getTime())
      ? eventDt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
      : (ev.eventDateLabel || 'TBD');
    const timeStr = eventDt && !Number.isNaN(eventDt.getTime())
      ? eventDt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      : 'See venue';

    const dropDt = ev.dropDate ? new Date(ev.dropDate) : null;
    const dropStr = dropDt && !Number.isNaN(dropDt.getTime())
      ? dropDt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : 'TBD';

    const mapsQuery = encodeURIComponent(`${ev.venue || ''} ${ev.city || ''}`.trim());
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

    const mpCardsHtml = offers.map((o) => {
      const isBest = Boolean(bestOffer && bestOffer.id === o.id);
      const cls = ['mp-box', isBest ? 'best' : '', !o.eligible ? 'insufficient' : ''].filter(Boolean).join(' ');
      const estNote = o.id === 'vividseats'
        ? 'Sample Est. (no public API)'
        : ev.priceSource === 'verified-partial' && o.id === 'seatgeek'
          ? 'Verified From (est. tier)'
          : 'Sample Est.';
      return `
        <div class="${cls}">
          <div class="mp-head">
            <span>${escapeHtml(o.label)}</span>
            ${isBest ? '<span class="mp-best-tag">Lowest All-In</span>' : ''}
          </div>
          <div class="mp-price-main tabular">${o.eligible ? fmtModePrice(o.allInLow) : '—'}</div>
          <div class="mp-price-sub tabular">
            ${o.eligible ? `Low ${fmtUSD(o.low)} · Avg ${fmtUSD(o.avg)} (~${Math.round(o.estFeePct * 100)}% fee) · ${o.availableSeats} left` : `Under ${state.minSeats} seats`}
          </div>
          <div class="mp-price-sub">${estNote}</div>
          <a class="mp-link" href="${escapeHtml(o.url)}" target="_blank" rel="noopener noreferrer">Open ${escapeHtml(o.label)} ↗</a>
        </div>`;
    }).join('');

    // Build full tier breakdown table (Floor/Pit derived estimate + 100s / 200s / 300s)
    const tierRows = [
      { key: 'floor', label: `🔥 ${ev.floorLabel || 'Floor / Pit'} (Priority)`, mult: 1.28 },
      { key: '100', label: 'Lower Bowl (100s)', mult: 1 },
      { key: '200', label: 'Club / Mezz (200s)', mult: 1 },
      { key: '300', label: 'Balcony / Upper (300s)', mult: 1 }
    ];

    const tierTableRowsHtml = tierRows.map((row) => {
      const vals = MARKETPLACES.map((mp) => {
        const entry = ev.marketplaces?.[mp.id];
        if (!entry) return null;
        if (row.key === 'floor' && !entry.tiers?.floor) {
          const base100 = entry.tiers?.['100'];
          if (!base100 || (base100.availableSeats || 0) < state.minSeats) return null;
          return Math.round(base100.allInLow * row.mult);
        }
        const t = entry.tiers?.[row.key];
        if (!t || (t.availableSeats || 0) < state.minSeats) return null;
        return t.allInLow;
      });
      const validNums = vals.filter((v) => typeof v === 'number');
      const minVal = validNums.length ? Math.min(...validNums) : null;
      return `
        <tr>
          <td><strong>${row.label}</strong></td>
          ${vals.map((v) => `<td class="tabular ${v !== null && v === minVal ? 'detail-tier-best' : ''}">${v !== null ? fmtModePrice(v) : '—'}</td>`).join('')}
        </tr>`;
    }).join('');

    const content = document.getElementById('detailModalContent');
    if (!content) return;
    content.innerHTML = `
      <div class="detail-head">
        <div>
          <div class="badge-row">
            <span class="badge badge-${escapeHtml(ev.status)}">${escapeHtml(statusLabel)}</span>
            <span class="badge badge-region">${escapeHtml(regionLabel)}</span>
            <span class="badge badge-cat">${escapeHtml(ev.category || 'Event')}</span>
            ${ev.priceSource === 'verified-partial' ? '<span class="badge badge-verified">Verified From</span>' : '<span class="badge badge-sample">Sample Est.</span>'}
            ${alertHit ? '<span class="badge badge-alert-hit">Alert Hit</span>' : ''}
          </div>
          <h2 id="detailModalTitle" class="detail-title">${escapeHtml(ev.title)}</h2>
          <p class="detail-subtitle">${escapeHtml(ev.subtitle || `${ev.venue || ''} · ${ev.city || ''}`)}</p>
        </div>
        <div style="display:flex; align-items:center; gap:0.35rem; flex-shrink:0;">
          <button id="detailTourBtn" type="button" class="full-tour-btn" title="View entire tour chronologically">Full Tour ↗</button>
          <button id="detailShareBtn" type="button" class="icon-toggle" title="Copy event summary & best link" aria-label="Share event">🔗</button>
          <button id="detailWatchBtn" type="button" class="icon-toggle ${watched ? 'watched' : ''}" title="${watched ? 'Remove from favorites' : 'Save to favorites'}" aria-label="Toggle favorite">${watched ? '★' : '☆'}</button>
          <button class="btn btn-ghost btn-icon" type="button" data-close-modal="detailModal" aria-label="Close">✕</button>
        </div>
      </div>

      <div class="detail-meta-grid">
        <div class="detail-meta-tile">
          <div class="detail-meta-label">Date &amp; Day</div>
          <div class="detail-meta-val">${escapeHtml(ev.eventDateLabel || fullDateStr)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">Time (Local)</div>
          <div class="detail-meta-val tabular">${escapeHtml(timeStr)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">Venue &amp; City</div>
          <div class="detail-meta-val">${escapeHtml(ev.venue || 'TBD')}${ev.city ? ` · ${escapeHtml(ev.city)}` : ''}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">Drop Window · Priority</div>
          <div class="detail-meta-val tabular">${escapeHtml(dropStr)} · <span class="countdown-chip ${cd.cls}">${escapeHtml(cd.text)}</span> · P${escapeHtml(ev.priorityScore ?? 50)}</div>
        </div>
      </div>

      <div class="detail-section-title">
        <span>Interactive Seat-Zone Preview (Stylized — Click a Zone to Filter Tier)</span>
      </div>
      <div class="seat-map-detail-wrap">
        <div class="seat-map-large">${renderSeatMapSVG(ev, state.tier, true)}</div>
        <div class="seat-map-legend">
          ${[
            { t: 'floor', color: '#f43f5e', label: ev.floorLabel || 'Floor / Pit' },
            { t: '100', color: '#38bdf8', label: 'Lower Bowl (100s)' },
            { t: '200', color: '#a855f7', label: 'Club / Mezz (200s)' },
            { t: '300', color: '#34d399', label: 'Balcony / Upper (300s)' }
          ].map((z) => `
            <button type="button" class="seat-legend-btn ${state.tier === z.t ? 'active' : ''}" data-map-tier="${z.t}">
              <span><i class="seat-swatch" style="background:${z.color};"></i>${escapeHtml(z.label)}</span>
              <span>${state.tier === z.t ? 'Active' : 'Select'}</span>
            </button>`).join('')}
          <div style="font-size:0.65rem;color:var(--text-muted);margin-top:0.15rem;">
            Stylized zone layout — verify exact seat map on marketplace checkout.
          </div>
        </div>
      </div>

      <div class="detail-section-title">
        <span>Marketplace Price Comparison (${state.minSeats}+ Seats)</span>
        <span class="tabular" style="font-weight:600; color:var(--text-muted);">Tier: ${state.tier === 'all' ? 'Best All' : `${state.tier}s`}</span>
      </div>
      <div class="detail-mp-grid">${mpCardsHtml}</div>
      <div style="margin-top:0.55rem;">${renderSpreadBar(offers)}</div>

      <div class="detail-section-title">
        <span>Section Tier Breakdown (Est. All-In / Ticket, ${state.minSeats}+ Together)</span>
      </div>
      <div class="detail-tier-wrap">
        <table class="detail-tier-table">
          <thead>
            <tr>
              <th>Tier</th>
              <th>Ticketmaster</th>
              <th>SeatGeek</th>
              <th>StubHub</th>
              <th>Vivid Seats</th>
            </tr>
          </thead>
          <tbody>${tierTableRowsHtml}</tbody>
        </table>
      </div>

      ${ev.notes ? `<p class="card-notes" style="margin-top:0.75rem;">${escapeHtml(ev.notes)}</p>` : ''}

      <div class="detail-alert-bar">
        <span style="font-size:0.76rem; font-weight:700; color:var(--text-secondary);">🔔 Target Alert (≤ $/tkt):</span>
        <input id="detailAlertInput" class="control-input tabular" type="number" min="1" step="1" value="${hasAlert ? target : ''}" placeholder="e.g. 150" />
        <button id="detailSaveAlertBtn" type="button" class="btn btn-primary" style="padding:0.4rem 0.72rem;">Save Alert</button>
        ${hasAlert ? '<button id="detailClearAlertBtn" type="button" class="btn btn-ghost" style="padding:0.4rem 0.65rem;">Clear</button>' : ''}
      </div>

      ${(ev.parkingTransitTip || ev.bagPolicy) ? `<div class="detail-meta-grid" style="margin-top:0.75rem;margin-bottom:0;"><div class="detail-meta-tile"><div class="detail-meta-label">Parking / Transit</div><div class="detail-meta-val" style="font-size:0.78rem;font-weight:600;">${escapeHtml(ev.parkingTransitTip || 'Check venue site')}</div></div><div class="detail-meta-tile"><div class="detail-meta-label">Doors &amp; Bag Policy</div><div class="detail-meta-val" style="font-size:0.78rem;font-weight:600;">${escapeHtml(ev.doorsTime || '')} · ${escapeHtml(ev.bagPolicy || '')}</div></div></div>` : ''}

      <div class="quick-route-row" style="margin-top:0.75rem;">
        <a class="route-pill dir" href="${escapeHtml(ev.directionsUrl || mapsUrl)}" target="_blank" rel="noopener noreferrer">🧭 Directions from Johnston, RI ↗</a>
        <a class="route-pill park" href="${escapeHtml(ev.parkingUrl || 'https://spothero.com/')}" target="_blank" rel="noopener noreferrer">🅿️ Parking (${escapeHtml(ev.parkingPriceEst || '$20–$40 est.')}) ↗</a>
        <a class="route-pill" href="${escapeHtml(ev.transitUrl || mapsUrl)}" target="_blank" rel="noopener noreferrer">🚆 Transit / MBTA ↗</a>
        <a class="route-pill" href="${escapeHtml(ev.policyUrl || '#')}" target="_blank" rel="noopener noreferrer">🎒 Bag Policy / Doors FAQ ↗</a>
      </div>

      <div class="detail-research-row">
        <button id="detailIcsEventBtn" type="button" class="btn" style="font-size:0.72rem;padding:0.32rem 0.65rem;">📅 Event .ics</button>
        <button id="detailIcsDropBtn" type="button" class="btn" style="font-size:0.72rem;padding:0.32rem 0.65rem;">⏱️ Drop Alert .ics</button>
        <a class="btn" href="https://aviewfrommyseat.com/search/?q=${encodeURIComponent(ev.venue || '')}" target="_blank" rel="noopener noreferrer">👀 View From Seat ↗</a>
        <a class="btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent((ev.artistName || ev.title) + ' live')}" target="_blank" rel="noopener noreferrer">▶ YouTube ↗</a>
        ${OUTDOOR_VENUES.has(ev.venue) ? `<a class="btn" href="https://www.google.com/search?q=${encodeURIComponent((ev.city || ev.venue || '') + ' weather forecast')}" target="_blank" rel="noopener noreferrer">🌤 Weather ↗</a>` : ''}
        ${['celtics', 'bruins'].includes(ev.hub) || /patriots/i.test(ev.title) ? `<a class="btn" href="https://www.google.com/search?q=${encodeURIComponent((ev.artistName || ev.title) + ' schedule')}" target="_blank" rel="noopener noreferrer">📊 Team Schedule ↗</a>` : ''}
        <a class="btn" href="https://open.spotify.com/search/${encodeURIComponent(ev.artistName || ev.title)}" target="_blank" rel="noopener noreferrer">Spotify ↗</a>
        <a class="btn" href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(ev.artistName || ev.title)}" target="_blank" rel="noopener noreferrer">Wikipedia ↗</a>
        <a class="btn" href="https://www.bandsintown.com/search?q=${encodeURIComponent(ev.artistName || ev.title)}" target="_blank" rel="noopener noreferrer">Bandsintown ↗</a>
        <a class="btn" href="${escapeHtml(ev.venueUrl || mapsUrl)}" target="_blank" rel="noopener noreferrer">Venue Calendar ↗</a>
        <a class="btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">📍 Google Maps ↗</a>
      </div>

      <div class="detail-cta-row">
        ${MARKETPLACES.map((mp) => {
          const url = ev.marketplaces?.[mp.id]?.url || '#';
          return `<a class="btn btn-primary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(mp.label)} ↗</a>`;
        }).join('')}
      </div>
    `;

    // Bind dynamic detail modal controls
    const closeBtn = content.querySelector('[data-close-modal="detailModal"]');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal('detailModal'));

    content.querySelectorAll('[data-map-tier]').forEach((node) => {
      node.addEventListener('click', () => {
        const tier = node.dataset.mapTier;
        if (!tier) return;
        state.tier = tier;
        const ts = document.getElementById('tierSelect');
        if (ts) ts.value = tier;
        vibrate(8);
        renderSections();
        openEventDetail(ev.id);
      });
    });

    const tourBtn = document.getElementById('detailTourBtn');
    if (tourBtn) tourBtn.addEventListener('click', () => { triggerHaptic('open'); openFullTour(ev.artistName || ev.title); });
    const shareBtn = document.getElementById('detailShareBtn');
    if (shareBtn) shareBtn.addEventListener('click', () => { vibrate(6); copyEventShare(ev); });
    const icsEvBtn = document.getElementById('detailIcsEventBtn');
    if (icsEvBtn) icsEvBtn.addEventListener('click', () => downloadICS(ev, 'event'));
    const icsDropBtn = document.getElementById('detailIcsDropBtn');
    if (icsDropBtn) icsDropBtn.addEventListener('click', () => downloadICS(ev, 'drop'));

    const watchBtn = document.getElementById('detailWatchBtn');
    if (watchBtn) {
      watchBtn.addEventListener('click', () => {
        if (state.watchlist.has(ev.id)) {
          state.watchlist.delete(ev.id);
          showToast('Removed from favorites');
        } else {
          state.watchlist.add(ev.id);
          showToast('Saved to favorites');
        }
        vibrate(10);
        saveJSON(STORAGE_KEYS.watchlist, [...state.watchlist]);
        renderSections();
        openEventDetail(ev.id);
      });
    }

    const saveAlertBtn = document.getElementById('detailSaveAlertBtn');
    if (saveAlertBtn) {
      saveAlertBtn.addEventListener('click', () => {
        const val = Number(document.getElementById('detailAlertInput').value);
        if (!val || val <= 0) {
          triggerHaptic('warn');
          showToast('Enter a valid target price');
          return;
        }
        state.alerts[ev.id] = Math.round(val);
        saveJSON(STORAGE_KEYS.alerts, state.alerts);
        triggerHaptic('confirm');
        showToast(`Alert set for ≤ ${fmtUSD(val)} all-in`);
        renderSections();
        openEventDetail(ev.id);
      });
    }

    const clearAlertBtn = document.getElementById('detailClearAlertBtn');
    if (clearAlertBtn) {
      clearAlertBtn.addEventListener('click', () => {
        delete state.alerts[ev.id];
        saveJSON(STORAGE_KEYS.alerts, state.alerts);
        showToast('Price alert cleared');
        renderSections();
        openEventDetail(ev.id);
      });
    }

    openModal('detailModal');
  }

  let _lastFocus = null;
  let _savedScrollY = 0;
  let _pendingRefreshAfterModal = false;

  function isAnyModalOpen() {
    return Boolean(
      document.body.classList.contains('modal-open') ||
      document.querySelector('.modal-backdrop.open, .modal.is-open, [aria-modal="true"].open')
    );
  }

  function isNestedScrollable(target) {
    let cur = target && target.nodeType === 1 ? target : null;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.matches && cur.matches('.modal-card, .detail-card, .modal-backdrop, .more-filters-panel, #hubPills, #genrePills, .smart-group')) {
        return true;
      }
      const st = window.getComputedStyle(cur);
      const oy = st.overflowY;
      if ((oy === 'auto' || oy === 'scroll') && cur.scrollHeight > cur.clientHeight + 2) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function lockBodyScroll() {
    if (document.body.classList.contains('modal-open')) return;
    _savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    document.body.style.top = `-${_savedScrollY}px`;
  }

  function unlockBodyScroll() {
    if (document.querySelector('.modal-backdrop.open, .modal.is-open, [aria-modal="true"].open')) return;
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
    const restoreY = _savedScrollY;
    document.body.style.top = '';
    window.scrollTo({ top: restoreY, behavior: 'instant' });
    if (_pendingRefreshAfterModal) {
      _pendingRefreshAfterModal = false;
      setTimeout(() => { renderSections(); }, 0);
    }
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) {
      _lastFocus = document.activeElement;
      el.classList.add('open');
      lockBodyScroll();
      triggerHaptic('open');
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('open');
      unlockBodyScroll();
      triggerHaptic('close');
      if (_lastFocus && typeof _lastFocus.focus === 'function') {
        const toRestore = _lastFocus;
        _lastFocus = null;
        try { toRestore.focus({ preventScroll: true }); } catch { try { toRestore.focus(); } catch {} }
      }
    }
  }

  function bindEvents() {
    document.getElementById('hubPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hub]');
      if (!btn) return;
      state.activeHub = btn.dataset.hub;
      vibrate(8);
      renderSections();
    });

    const qcBtn = document.getElementById('quickCompactBtn');
    if (qcBtn) {
      qcBtn.addEventListener('click', () => {
        state.compact = !state.compact;
        saveJSON(STORAGE_KEYS.compact, state.compact);
        applyAppearance();
        qcBtn.classList.toggle('active', state.compact);
        vibrate(10);
        showToast(state.compact ? 'Compact ticker mode on' : 'Expanded Glass cards on');
      });
    }

    const groupModeSeg = document.getElementById('groupModeSeg');
    if (groupModeSeg) {
      groupModeSeg.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-groupmode]');
        if (!btn) return;
        state.groupMode = btn.dataset.groupmode;
        vibrate(10);
        renderSections();
      });
    }

    const priceModeSeg = document.getElementById('priceModeSeg');
    if (priceModeSeg) {
      priceModeSeg.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pricemode]');
        if (!btn) return;
        state.priceMode = btn.dataset.pricemode;
        vibrate(8);
        renderSections();
      });
    }

    const dropTicker = document.getElementById('dropTicker');
    if (dropTicker) {
      dropTicker.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-open-detail]');
        if (chip) {
          vibrate(6);
          openEventDetail(chip.dataset.openDetail);
        }
      });
    }

    const spotStrip = document.getElementById('spotlightStrip');
    if (spotStrip) {
      spotStrip.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const card = e.target.closest('[data-open-detail]');
        if (card) {
          vibrate(6);
          openEventDetail(card.dataset.openDetail);
        }
      });
    }

    const compareTray = document.getElementById('compareTray');
    if (compareTray) {
      compareTray.addEventListener('click', (e) => {
        const un = e.target.closest('[data-uncompare]');
        if (un) {
          state.compareIds = state.compareIds.filter((x) => x !== un.dataset.uncompare);
          renderSections();
        }
      });
    }
    const clearCmp = document.getElementById('clearCompareBtn');
    if (clearCmp) clearCmp.addEventListener('click', () => { state.compareIds = []; renderSections(); });
    const openCmp = document.getElementById('openCompareBtn');
    if (openCmp) openCmp.addEventListener('click', openCompareModal);

    document.getElementById('windowSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-window]');
      if (!btn) return;
      state.windowDays = btn.dataset.window === 'all' ? 'all' : Number(btn.dataset.window);
      vibrate(8);
      renderSections();
    });

    document.getElementById('regionSelect').addEventListener('change', (e) => {
      state.filterRegion = e.target.value;
      renderSections();
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      scheduleLiveSeatGeekSearch(state.search);
      renderSections();
    });

    document.getElementById('tierSelect').addEventListener('change', (e) => {
      state.tier = e.target.value;
      renderSections();
    });

    document.getElementById('seatsSelect').addEventListener('change', (e) => {
      state.minSeats = Number(e.target.value) || 2;
      renderSections();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderSections();
    });

    document.getElementById('sectionsContainer').addEventListener('click', (e) => {
      const secBtn = e.target.closest('[data-toggle-section]');
      if (secBtn) {
        const key = secBtn.dataset.toggleSection;
        state.collapsed[key] = !state.collapsed[key];
        saveJSON(STORAGE_KEYS.collapsed, state.collapsed);
        renderSections();
        return;
      }

      const tagBtn = e.target.closest('[data-quick-tag]');
      if (tagBtn) {
        e.stopPropagation();
        state.search = tagBtn.dataset.quickTag;
        document.getElementById('searchInput').value = state.search;
        scheduleLiveSeatGeekSearch(state.search);
        renderSections();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) {
        if (e.target.closest('a')) return;
        const card = e.target.closest('[data-open-detail]');
        if (card) {
          vibrate(6);
          openEventDetail(card.dataset.openDetail);
        }
        return;
      }
      const { action, id } = actionBtn.dataset;

      if (action === 'compare') {
        if (state.compareIds.includes(id)) {
          state.compareIds = state.compareIds.filter((x) => x !== id);
          showToast('Removed from compare tray');
        } else {
          if (state.compareIds.length >= 3) {
            triggerHaptic('warn');
            showToast('Compare holds up to 3 events — remove one first');
            return;
          }
          state.compareIds.push(id);
          triggerHaptic('confirm');
          showToast(`Pinned to compare (${state.compareIds.length}/3)`);
        }
        // haptic handled above
        renderSections();
        return;
      } else if (action === 'tour') {
        const ev = getAllEvents().find((x) => x.id === id);
        if (ev) { triggerHaptic('open'); openFullTour(ev.artistName || ev.title); }
        return;
      } else if (action === 'share') {
        const ev = getAllEvents().find((x) => x.id === id);
        if (ev) { vibrate(6); copyEventShare(ev); }
        return;
      } else if (action === 'ics') {
        const ev = getAllEvents().find((x) => x.id === id);
        if (ev) downloadICS(ev, 'event');
        return;
      } else if (action === 'watch') {
        if (state.watchlist.has(id)) {
          state.watchlist.delete(id);
          triggerHaptic('tap');
        showToast('Removed from favorites');
        } else {
          state.watchlist.add(id);
          triggerHaptic('confirm');
          showToast('Saved to favorites');
        }
        saveJSON(STORAGE_KEYS.watchlist, [...state.watchlist]);
        renderSections();
      } else if (action === 'alert') {
        const ev = getAllEvents().find((x) => x.id === id);
        if (!ev) return;
        state.activeAlertEventId = id;
        document.getElementById('alertEventName').textContent = ev.title;
        document.getElementById('alertPriceInput').value =
          typeof state.alerts[id] === 'number' ? String(state.alerts[id]) : '';
        openModal('alertModal');
      } else if (action === 'delete') {
        state.customEvents = state.customEvents.filter((x) => x.id !== id);
        state.watchlist.delete(id);
        delete state.alerts[id];
        saveJSON(STORAGE_KEYS.customEvents, state.customEvents);
        saveJSON(STORAGE_KEYS.watchlist, [...state.watchlist]);
        saveJSON(STORAGE_KEYS.alerts, state.alerts);
        showToast('Custom watch removed');
        renderSections();
      }
    });

    document.getElementById('sectionsContainer').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-open-detail]');
      if (card && e.target === card) {
        e.preventDefault();
        openEventDetail(card.dataset.openDetail);
      }
    });

    // v2.4 Clickable KPI cards
    document.querySelectorAll('[data-kpi-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.kpiFilter;
        state.alertsOnly = false;
        if (mode === 'reset') {
          state.activeHub = 'all';
          state.windowDays = 'all';
          state.weekendOnly = false;
          state.maxPrice = 'all';
          state.driveFilter = 'all';
          showToast('Showing all events & dates');
        } else if (mode === '180') {
          state.activeHub = 'all';
          state.windowDays = 180;
          showToast('Filtered: next 6 months');
        } else if (mode === 'watchlist') {
          state.activeHub = 'watchlist';
          state.windowDays = 'all';
          showToast('Showing saved favorites');
        } else if (mode === 'alerts') {
          state.activeHub = 'all';
          state.windowDays = 'all';
          state.alertsOnly = true;
          showToast('Showing target price alerts hit');
        }
        vibrate(8);
        syncSmartFilterUI();
        renderSections();
      });
    });

    function syncSmartFilterUI() {
      const wk = document.getElementById('weekendToggleBtn');
      if (wk) wk.classList.toggle('active', state.weekendOnly);
      document.querySelectorAll('[data-maxprice]').forEach((b) => {
        b.classList.toggle('active', b.dataset.maxprice === String(state.maxPrice));
      });
      document.querySelectorAll('[data-drive]').forEach((b) => {
        b.classList.toggle('active', b.dataset.drive === String(state.driveFilter));
      });
    }

    const wkBtn = document.getElementById('weekendToggleBtn');
    if (wkBtn) {
      wkBtn.addEventListener('click', () => {
        state.weekendOnly = !state.weekendOnly;
        vibrate(6);
        syncSmartFilterUI();
        renderSections();
      });
    }
    document.querySelectorAll('[data-maxprice]').forEach((b) => {
      b.addEventListener('click', () => {
        state.maxPrice = b.dataset.maxprice;
        vibrate(6);
        syncSmartFilterUI();
        renderSections();
      });
    });
    document.querySelectorAll('[data-drive]').forEach((b) => {
      b.addEventListener('click', () => {
        state.driveFilter = b.dataset.drive;
        vibrate(6);
        syncSmartFilterUI();
        renderSections();
      });
    });
    document.querySelectorAll('[data-anim-btn]').forEach((b) => {
      b.addEventListener('click', () => {
        state.prefs.anim = b.dataset.animBtn;
        saveJSON(STORAGE_KEYS.prefs, state.prefs);
        applyAppearance();
        triggerHaptic('tap');
        showToast(`Animations: ${b.dataset.animBtn}`);
      });
    });

    document.querySelectorAll('[data-haptics-btn]').forEach((b) => {
      b.addEventListener('click', () => {
        state.prefs.haptics = b.dataset.hapticsBtn === 'on';
        saveJSON(STORAGE_KEYS.prefs, state.prefs);
        applyAppearance();
        if (state.prefs.haptics) triggerHaptic('confirm');
        showToast(`Mobile haptics: ${state.prefs.haptics ? 'On' : 'Off'}`);
      });
    });

    document.querySelectorAll('[data-sound-btn]').forEach((b) => {
      b.addEventListener('click', () => {
        state.prefs.uiSound = b.dataset.soundBtn === 'on';
        saveJSON(STORAGE_KEYS.prefs, state.prefs);
        applyAppearance();
        if (state.prefs.uiSound) playUITick('confirm');
        showToast(`Soft UI tick: ${state.prefs.uiSound ? 'On' : 'Off'}`);
      });
    });

    // Native iOS grabber handles + swipe-down-to-dismiss on all bottom sheets
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      const sheet = backdrop.querySelector('.modal-card, .modal-sheet, .modal-panel') || backdrop.firstElementChild;
      if (!sheet) return;
      if (!sheet.querySelector('.sheet-grabber')) {
        const g = document.createElement('div');
        g.className = 'sheet-grabber';
        g.setAttribute('aria-hidden', 'true');
        sheet.insertBefore(g, sheet.firstChild);
      }
      let startY = 0;
      let deltaY = 0;
      let dragging = false;
      sheet.addEventListener('touchstart', (e) => {
        if (window.innerWidth > 720) return;
        if (sheet.scrollTop > 2) return;
        startY = e.touches[0].clientY;
        deltaY = 0;
        dragging = true;
      }, { passive: true });
      sheet.addEventListener('touchmove', (e) => {
        if (!dragging) return;
        deltaY = e.touches[0].clientY - startY;
        if (deltaY > 0) {
          sheet.style.transition = 'none';
          sheet.style.transform = `translate3d(0, ${Math.round(deltaY)}px, 0)`;
        }
      }, { passive: true });
      sheet.addEventListener('touchend', () => {
        if (!dragging) return;
        dragging = false;
        sheet.style.transition = 'transform 0.26s cubic-bezier(0.32, 0.72, 0, 1)';
        if (deltaY > 95) {
          sheet.style.transform = 'translate3d(0, 100%, 0)';
          setTimeout(() => {
            closeModal(backdrop.id);
            sheet.style.transform = '';
            sheet.style.transition = '';
          }, 180);
        } else {
          sheet.style.transform = '';
        }
      });
    });

    const testHapticBtn = document.getElementById('testHapticBtn');
    if (testHapticBtn) {
      testHapticBtn.addEventListener('click', () => {
        if (state.prefs.haptics === false) {
          showToast('Turn Haptics On to feel the pulse');
          return;
        }
        if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
          showToast('Vibration API not supported on this device/browser');
          return;
        }
        triggerHaptic('confirm');
        showToast('Pulse sent!');
      });
    }

    // v2.5 Genre filter pills
    const genreBar = document.getElementById('genrePills');
    if (genreBar) {
      genreBar.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-genre]');
        if (!btn) return;
        const g = btn.dataset.genre;
        if (g === 'all') {
          state.genres.clear();
          triggerHaptic('close');
        } else {
          if (state.genres.has(g)) state.genres.delete(g);
          else state.genres.add(g);
          triggerHaptic(state.genres.size > 1 ? 'confirm' : 'tap');
        }
        renderGenrePills();
        renderSections();
      });
    }

    // Customize modal
    document.getElementById('customizeBtn').addEventListener('click', () => openModal('customizeModal'));

    document.querySelectorAll('[data-mode-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prefs.mode = btn.dataset.modeBtn;
        saveJSON(STORAGE_KEYS.prefs, state.prefs);
        applyAppearance();
        vibrate(8);
      });
    });

    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prefs.theme = btn.dataset.themeBtn;
        saveJSON(STORAGE_KEYS.prefs, state.prefs);
        applyAppearance();
        vibrate(8);
      });
    });

    document.getElementById('blurSlider').addEventListener('input', (e) => {
      state.prefs.blur = Number(e.target.value);
      saveJSON(STORAGE_KEYS.prefs, state.prefs);
      applyAppearance();
    });

    document.getElementById('meshSlider').addEventListener('input', (e) => {
      state.prefs.mesh = Number(e.target.value);
      saveJSON(STORAGE_KEYS.prefs, state.prefs);
      applyAppearance();
    });

    document.getElementById('alphaSlider').addEventListener('input', (e) => {
      state.prefs.alpha = Number(e.target.value);
      saveJSON(STORAGE_KEYS.prefs, state.prefs);
      applyAppearance();
    });

    const sgInput = document.getElementById('seatgeekClientIdInput');
    if (sgInput) {
      sgInput.value = state.sgClientId;
      sgInput.addEventListener('input', (e) => {
        state.sgClientId = e.target.value.trim();
        try { localStorage.setItem(STORAGE_KEYS.sgClientId, state.sgClientId); } catch {}
      });
    }

    document.getElementById('compactToggle').addEventListener('click', () => {
      state.compact = !state.compact;
      saveJSON(STORAGE_KEYS.compact, state.compact);
      applyAppearance();
      showToast(state.compact ? 'Compact cards enabled' : 'Standard cards enabled');
    });

    document.getElementById('resetThemeBtn').addEventListener('click', () => {
      state.prefs = { ...DEFAULT_PREFS };
      state.compact = false;
      saveJSON(STORAGE_KEYS.prefs, state.prefs);
      saveJSON(STORAGE_KEYS.compact, false);
      applyAppearance();
      showToast('Appearance reset to Aurora Dark Glass');
    });

    // Global subtle tap haptic on outbound links & filter controls
    document.addEventListener('click', (e) => {
      if (e.target.closest('a[href], .pill, .section-toggle, .seg-btn, .ticker-chip, .spotlight-card, .compare-chip button, .seat-zone, .seat-legend-btn')) {
        if (!e.target.closest('[data-haptics-btn], #testHapticBtn, [data-action="compare"], [data-action="watch"]')) {
          triggerHaptic('tap');
        }
      }
    }, true);

    // Price alerts
    document.getElementById('saveAlertBtn').addEventListener('click', () => {
      const id = state.activeAlertEventId;
      if (!id) return;
      const val = Number(document.getElementById('alertPriceInput').value);
      if (!val || val <= 0) {
        triggerHaptic('warn');
        showToast('Enter a valid target price');
        return;
      }
      state.alerts[id] = Math.round(val);
      saveJSON(STORAGE_KEYS.alerts, state.alerts);
      closeModal('alertModal');
      showToast(`Alert set for ≤ ${fmtUSD(val)} all-in`);
      renderSections();
    });

    document.getElementById('clearAlertBtn').addEventListener('click', () => {
      const id = state.activeAlertEventId;
      if (!id) return;
      delete state.alerts[id];
      saveJSON(STORAGE_KEYS.alerts, state.alerts);
      closeModal('alertModal');
      showToast('Price alert cleared');
      renderSections();
    });

    // Refresh
    document.getElementById('refreshBtn').addEventListener('click', () => loadDataset(true));

    // Add event modal
    document.getElementById('addEventBtn').addEventListener('click', () => {
      const d = new Date(Date.now() + 10 * 86400 * 1000);
      d.setMinutes(0, 0, 0);
      document.getElementById('newEventDate').value = d.toISOString().slice(0, 16);
      openModal('addModal');
    });

    document.getElementById('addEventForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('newTitle').value.trim();
      if (!title) return;
      const venue = document.getElementById('newVenue').value.trim();
      const region = document.getElementById('newRegion').value;
      const hub = document.getElementById('newHub').value;
      const status = document.getElementById('newStatus').value;
      const evVal = document.getElementById('newEventDate').value;
      const priorityScore = Math.min(100, Math.max(1, Number(document.getElementById('newPriority').value) || 85));
      const tmAllIn = Number(document.getElementById('newTmPrice').value) || 150;
      const sgAllIn = Number(document.getElementById('newSgPrice').value) || 145;
      const shAllIn = Number(document.getElementById('newShPrice').value) || 160;
      const vsInputEl = document.getElementById('newVsPrice');
      const vsAllIn = vsInputEl ? (Number(vsInputEl.value) || 155) : 155;
      const seats = Math.max(1, Number(document.getElementById('newSeats').value) || 2);

      const mkTier = (allIn, fee) => {
        const base = Math.round(allIn / (1 + fee));
        return {
          floor: { low: Math.round(base * 1.28), avg: Math.round(base * 1.55), allInLow: Math.round(allIn * 1.28), availableSeats: seats, isEstimate: true },
          '100': { low: base, avg: Math.round(base * 1.25), allInLow: Math.round(allIn), availableSeats: seats },
          '200': { low: Math.round(base * 0.78), avg: Math.round(base * 0.96), allInLow: Math.round(allIn * 0.78), availableSeats: seats },
          '300': { low: Math.round(base * 0.56), avg: Math.round(base * 0.72), allInLow: Math.round(allIn * 0.56), availableSeats: seats }
        };
      };

      const iso = new Date(evVal).toISOString();
      const catMap = { concerts: 'Concert', comedy: 'Comedy', celtics: 'NBA', bruins: 'NHL', other: 'Sports' };
      const colorMap = { concerts: '#ec4899', comedy: '#a855f7', celtics: '#008348', bruins: '#FFB81C', other: '#38bdf8' };

      const newEv = {
        id: `custom-${Date.now()}`,
        title,
        venue,
        city: REGION_LABELS[region] || '',
        region,
        hub,
        category: catMap[hub] || 'Event',
        status,
        priorityScore,
        preferredTier: '100',
        accentColor: colorMap[hub] || '#38bdf8',
        dropDate: iso,
        eventDate: iso,
        eventDateLabel: new Date(evVal).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }),
        priceSource: 'sample',
        isCustom: true,
        tags: ['Custom Watch'],
        marketplaces: {
          ticketmaster: { url: 'https://www.ticketmaster.com/', estFeePct: 0.18, tiers: mkTier(tmAllIn, 0.18) },
          seatgeek: { url: 'https://seatgeek.com/', estFeePct: 0.18, tiers: mkTier(sgAllIn, 0.18) },
          stubhub: { url: 'https://www.stubhub.com/', estFeePct: 0.21, tiers: mkTier(shAllIn, 0.21) },
          vividseats: { url: `https://www.vividseats.com/search?searchTerm=${encodeURIComponent(title)}`, estFeePct: 0.22, isEstimate: true, tiers: mkTier(vsAllIn, 0.22) }
        }
      };

      state.customEvents.unshift(newEv);
      state.watchlist.add(newEv.id);
      saveJSON(STORAGE_KEYS.customEvents, state.customEvents);
      saveJSON(STORAGE_KEYS.watchlist, [...state.watchlist]);
      e.target.reset();
      closeModal('addModal');
      showToast('Added custom watch event');
      renderSections();
    });

    // Data modal
    document.getElementById('dataModalBtn').addEventListener('click', () => openModal('dataModal'));

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const backup = {
        exportedAt: new Date().toISOString(),
        watchlist: [...state.watchlist],
        alerts: state.alerts,
        customEvents: state.customEvents,
        prefs: state.prefs
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ticket-drop-watch-backup.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      triggerHaptic('confirm');
    showToast('Backup JSON exported');
    });

    document.getElementById('importJsonInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('Backup root must be an object');
        }
        if (Array.isArray(parsed.watchlist)) {
          state.watchlist = new Set(parsed.watchlist.filter((x) => typeof x === 'string' && x.trim().length > 0));
        }
        if (parsed.alerts && typeof parsed.alerts === 'object' && !Array.isArray(parsed.alerts)) {
          const cleanAlerts = {};
          Object.entries(parsed.alerts).forEach(([k, v]) => {
            const num = Number(v);
            if (typeof k === 'string' && k.trim() && Number.isFinite(num) && num > 0) cleanAlerts[k] = Math.round(num);
          });
          state.alerts = cleanAlerts;
        }
        if (Array.isArray(parsed.customEvents)) {
          state.customEvents = parsed.customEvents.filter((ev) => ev && typeof ev === 'object' && typeof ev.id === 'string' && typeof ev.title === 'string');
        }
        if (parsed.prefs && typeof parsed.prefs === 'object' && !Array.isArray(parsed.prefs)) {
          const cleanPrefs = {};
          Object.keys(DEFAULT_PREFS).forEach((k) => {
            if (Object.prototype.hasOwnProperty.call(parsed.prefs, k)) cleanPrefs[k] = parsed.prefs[k];
          });
          state.prefs = { ...DEFAULT_PREFS, ...cleanPrefs };
          applyAppearance();
        }
        saveJSON(STORAGE_KEYS.watchlist, [...state.watchlist]);
        saveJSON(STORAGE_KEYS.alerts, state.alerts);
        saveJSON(STORAGE_KEYS.customEvents, state.customEvents);
        saveJSON(STORAGE_KEYS.prefs, state.prefs);
        closeModal('dataModal');
        renderSections();
        triggerHaptic('confirm');
        showToast('Backup imported');
      } catch {
        triggerHaptic('warn');
        showToast('Invalid JSON backup file');
      } finally {
        e.target.value = '';
      }
    });

    document.getElementById('resetLocalBtn').addEventListener('click', () => {
      state.watchlist.clear();
      state.alerts = {};
      state.customEvents = [];
      state.collapsed = {};
      state.prefs = { ...DEFAULT_PREFS };
      state.compact = false;
      Object.values(STORAGE_KEYS).forEach((k) => {
        try { localStorage.removeItem(k); } catch {}
      });
      applyAppearance();
      closeModal('dataModal');
      renderSections();
      showToast('Local state reset');
    });

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeModal(bd.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
      }
    });

    // Back to top
    const topBtn = document.getElementById('topBtn');
    window.addEventListener('scroll', () => {
      topBtn.classList.toggle('visible', window.scrollY > 360);
    }, { passive: true });
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Native-feeling Pull to refresh with SVG ring, threshold haptic & modal guard
    let touchStartY = 0;
    let touchStartX = 0;
    let pulling = false;
    let ptrArmed = false;
    const PTR_THRESHOLD = 76;
    const RING_CIRC = 56.55;
    const ptrBanner = document.getElementById('ptrBanner');
    const ptrText = document.getElementById('ptrText');
    const ptrRingArc = document.getElementById('ptrRingArc');

    function resetPtr() {
      pulling = false;
      ptrArmed = false;
      if (ptrBanner) {
        ptrBanner.classList.remove('visible', 'is-ready');
        ptrBanner.style.transform = '';
      }
      if (ptrRingArc) ptrRingArc.style.strokeDashoffset = String(RING_CIRC);
      if (ptrText) ptrText.textContent = 'Pull to refresh';
    }

    window.addEventListener('touchstart', (e) => {
      if (isAnyModalOpen() || isNestedScrollable(e.target)) { resetPtr(); return; }
      if (window.scrollY <= 0 && e.touches.length === 1) {
        const t = e.target;
        if (t && t.closest && t.closest('.modal-card, .detail-card, .modal-backdrop, #hubPills, #genrePills, .smart-group')) { resetPtr(); return; }
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
        pulling = true;
        ptrArmed = false;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!pulling) return;
      if (window.scrollY > 2 || isAnyModalOpen() || isNestedScrollable(e.target)) { resetPtr(); return; }
      const dy = e.touches[0].clientY - touchStartY;
      const dx = Math.abs(e.touches[0].clientX - touchStartX);
      if (dy < 0 || dx > Math.max(24, dy)) { resetPtr(); return; }
      if (dy > 16) {
        const progress = Math.min(1, dy / PTR_THRESHOLD);
        const offset = Math.min(72, Math.pow(dy, 0.85) * 1.45);
        if (ptrBanner) {
          ptrBanner.classList.add('visible');
          ptrBanner.style.transform = `translate3d(-50%, ${offset}px, 0)`;
        }
        if (ptrRingArc) ptrRingArc.style.strokeDashoffset = String(RING_CIRC * (1 - progress));
        const ready = dy >= PTR_THRESHOLD;
        if (ready && !ptrArmed) {
          ptrArmed = true;
          triggerHaptic('tap');
          if (ptrBanner) ptrBanner.classList.add('is-ready');
          if (ptrText) ptrText.textContent = 'Release to refresh';
        } else if (!ready && ptrArmed) {
          ptrArmed = false;
          if (ptrBanner) ptrBanner.classList.remove('is-ready');
          if (ptrText) ptrText.textContent = 'Pull to refresh';
        }
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      if (!pulling) return;
      if (isAnyModalOpen()) { resetPtr(); return; }
      const shouldRefresh = ptrArmed;
      pulling = false;
      ptrArmed = false;
      if (shouldRefresh) {
        if (ptrBanner) {
          ptrBanner.classList.add('is-loading');
          ptrBanner.style.transform = 'translate3d(-50%, 54px, 0)';
        }
        if (ptrText) ptrText.textContent = 'Refreshing drops…';
        loadDataset(true);
      } else {
        resetPtr();
      }
    }, { passive: true });

    window.addEventListener('touchcancel', resetPtr, { passive: true });
  }

  function registerSW() {
    if ('serviceWorker' in navigator && !document.getElementById('embedded-events-data')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  function init() {
    state.watchlist = new Set(loadJSON(STORAGE_KEYS.watchlist, ['ne-patriots-2027-schedule-drop', 'passion-pit-strand-2027', 'celtics-pacers-2027-01-20']));
    state.alerts = loadJSON(STORAGE_KEYS.alerts, { 'ne-patriots-2027-schedule-drop': 285, 'celtics-pacers-2027-01-20': 185 });
    state.collapsed = loadJSON(STORAGE_KEYS.collapsed, {});
    state.customEvents = loadJSON(STORAGE_KEYS.customEvents, []);
    state.compact = Boolean(loadJSON(STORAGE_KEYS.compact, false));
    state.prefs = { ...DEFAULT_PREFS, ...loadJSON(STORAGE_KEYS.prefs, {}) };
    try { state.sgClientId = (localStorage.getItem(STORAGE_KEYS.sgClientId) || '').trim(); } catch { state.sgClientId = ''; }

    applyAppearance();
    bindEvents();
    registerSW();
    loadDataset(false);
    // Splash screen lifecycle (fast repeat loads, tap to dismiss anytime)
    const splashEl = document.getElementById('appSplash');
    if (splashEl) {
      splashEl.addEventListener('click', () => dismissSplash(true));
      let seenSplash = false;
      try { seenSplash = sessionStorage.getItem('tdw_splashed_v29') === '1'; sessionStorage.setItem('tdw_splashed_v29', '1'); } catch {}
      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const splashDelay = prefersReduced ? 60 : (seenSplash ? 180 : 500);
      setTimeout(() => dismissSplash(false), splashDelay);
    }
    setInterval(updateCountdownsOnly, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // === v2.6 Production Service Worker & iOS Install Prompt ===
  function setupPWA() {
    const statusEl = document.getElementById('swStatusBadge');
    const isStandalone = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || '') && !window.MSStream;

    const iosBanner = document.getElementById('iosInstallBanner');
    const dismissBtn = document.getElementById('dismissIosInstallBtn');
    if (iosBanner && isIOS && !isStandalone && !localStorage.getItem('tdw_hide_ios_tip')) {
      iosBanner.hidden = false;
      if (dismissBtn) {
        dismissBtn.addEventListener('click', () => {
          localStorage.setItem('tdw_hide_ios_tip', '1');
          iosBanner.hidden = true;
          triggerHaptic('close');
        });
      }
    }

    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    if (!isHttp || !('serviceWorker' in navigator)) {
      if (statusEl) statusEl.textContent = isStandalone ? 'App Status: Standalone mode' : 'App Status: Local/preview mode (SW activates on GitHub Pages)';
      return;
    }

    const updBanner = document.getElementById('swUpdateBanner');
    navigator.serviceWorker.register('./sw.js', { scope: './' })
      .then((reg) => {
        if (statusEl) statusEl.textContent = 'App Status: Offline ready (v3.1)';
        const showUpdate = (worker) => {
          if (!updBanner || !worker) return;
          updBanner.hidden = false;
          updBanner.onclick = () => {
            triggerHaptic('confirm');
            worker.postMessage({ type: 'SKIP_WAITING' });
          };
        };
        if (reg.waiting) showUpdate(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              showUpdate(nw);
            }
          });
        });
      })
      .catch(() => {
        if (statusEl) statusEl.textContent = 'App Status: Online mode';
      });

    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  }

  setupPWA();

  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('page-hidden', document.hidden);
  });

  // v2.8 iOS Progressive Disclosure: Filters Drawer + Active Filter Badge + Collapse/Expand All
  function updateActiveFilterBadge() {
    const badge = document.getElementById('activeFilterCount');
    if (!badge) return;
    let count = 0;
    if (state.region && state.region !== 'all') count++;
    if (state.tier && state.tier !== 'floor') count++;
    if (state.minSeats && Number(state.minSeats) !== 2) count++;
    if (state.weekendOnly) count++;
    if (state.maxPrice && state.maxPrice !== 'any') count++;
    if (state.driveFilter && state.driveFilter !== 'all') count++;
    if (state.genres && state.genres.size > 0) count += state.genres.size;
    if (state.window && state.window !== '180') count++;
    badge.textContent = String(count);
    badge.hidden = count === 0;
  }

  function initIosDeclutterUI() {
    const toggleBtn = document.getElementById('toggleFiltersBtn');
    const panel = document.getElementById('moreFiltersPanel');
    const isMobile = window.matchMedia('(max-width: 720px)').matches;
    if (toggleBtn && panel) {
      if (isMobile) {
        panel.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      } else {
        panel.classList.add('open');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
      toggleBtn.addEventListener('click', () => {
        const nextOpen = !panel.classList.contains('open');
        panel.classList.toggle('open', nextOpen);
        toggleBtn.setAttribute('aria-expanded', String(nextOpen));
        triggerHaptic('tap');
      });
    }

    const collapseAllBtn = document.getElementById('toggleAllSectionsBtn');
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', () => {
        const sections = document.querySelectorAll('#sectionsContainer .event-section, #sectionsContainer .drop-section');
        const keys = [...document.querySelectorAll('#sectionsContainer [data-toggle-section]')].map((el) => el.dataset.toggleSection).filter(Boolean);
        const allCollapsed = keys.length > 0 && keys.every((k) => state.collapsed[k]);
        keys.forEach((k) => { state.collapsed[k] = !allCollapsed; });
        saveJSON(STORAGE_KEYS.collapsed, state.collapsed);
        collapseAllBtn.textContent = allCollapsed ? 'Collapse All' : 'Expand All';
        triggerHaptic('tap');
        renderSections();
      });
    }

    // Update badge whenever controls change
    document.addEventListener('click', () => { setTimeout(updateActiveFilterBadge, 40); });
    document.addEventListener('change', () => { setTimeout(updateActiveFilterBadge, 40); });
    updateActiveFilterBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIosDeclutterUI);
  } else {
    setTimeout(initIosDeclutterUI, 0);
  }

  // === v3.0 Instant SWR Cache, Idle Deferral, DocumentFragment Batching & Tactile Press Feedback ===
  const SWR_CACHE_KEY = 'tdw_events_cache_v30';
  const scheduleIdle = (fn) => {
    if (typeof window.requestIdleCallback === 'function') {
      return window.requestIdleCallback(fn, { timeout: 600 });
    }
    return setTimeout(fn, 0);
  };

  function hydrateFromSWRCache() {
    try {
      const raw = localStorage.getItem(SWR_CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw);
        if (cached && Array.isArray(cached.events) && cached.events.length) {
          state.meta = cached.meta || {};
          state.baseEvents = cached.events;
          renderSections();
          return true;
        }
      }
    } catch {}
    if (!state.baseEvents.length && typeof FALLBACK_PAYLOAD === 'object' && Array.isArray(FALLBACK_PAYLOAD.events)) {
      state.meta = FALLBACK_PAYLOAD.meta || {};
      state.baseEvents = FALLBACK_PAYLOAD.events;
      renderSections();
      return true;
    }
    return false;
  }

  function persistSWRCache() {
    try {
      if (state.baseEvents && state.baseEvents.length) {
        localStorage.setItem(SWR_CACHE_KEY, JSON.stringify({ meta: state.meta, events: state.baseEvents, savedAt: Date.now() }));
      }
    } catch {}
  }

  // DocumentFragment batch mount helper for smooth low-reflow renders
  function mountHTMLWithFragment(container, htmlString) {
    if (!container) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = htmlString;
    const frag = document.createDocumentFragment();
    frag.appendChild(tpl.content);
    container.replaceChildren(frag);
  }

  // Delegated tactile press ripple & spring-pop visual feedback (works on iOS Safari where navigator.vibrate is absent)
  function initTactilePressEffects() {
    const prefersReduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INTERACTIVE = '.btn, .pill, .seg-btn, .smart-chip, .kpi-btn, .filter-drawer-btn, .section-header, .section-head, .sections-collapse-btn, .mkt-cell, .primary-cta, .genre-pill';

    document.addEventListener('pointerdown', (e) => {
      const target = e.target && e.target.closest ? e.target.closest(INTERACTIVE) : null;
      if (!target || target.disabled) return;
      target.classList.remove('is-pressed-pop');
      void target.offsetWidth;
      target.classList.add('is-pressed-pop');
      if (!prefersReduced()) {
        const rect = target.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'press-ripple';
        const size = Math.max(rect.width, rect.height) * 1.15;
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        target.appendChild(ripple);
        setTimeout(() => ripple.remove(), 420);
      }
      if (target.matches('.btn-primary, .primary-cta, #openCompareBtn')) {
        try { triggerHaptic('heavy'); } catch {}
      }
    }, { passive: true });

    document.addEventListener('animationend', (e) => {
      if (e.target && e.target.classList && e.target.classList.contains('is-pressed-pop')) {
        e.target.classList.remove('is-pressed-pop');
      }
    });
  }

  // Persist fresh data to SWR cache right after background load & defer secondary setup to idle time
  const _origLoadDataset = typeof loadDataset === 'function' ? loadDataset : null;
  if (_origLoadDataset) {
    window.__tdwPersistAfterLoad = () => scheduleIdle(persistSWRCache);
  }

  function bootV30() {
    hydrateFromSWRCache();
    initTactilePressEffects();
    scheduleIdle(() => {
      persistSWRCache();
      if (typeof updateActiveFilterBadge === 'function') updateActiveFilterBadge();
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV30);
  } else {
    setTimeout(bootV30, 0);
  }
})();
