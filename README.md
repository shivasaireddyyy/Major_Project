# FloodShield: AI-Based Flood Prediction & Intelligent Rescue Assistance System

A web application with an iOS Shortcuts-style interface (tile grid, push screens, bottom sheets,
tab bar, light/dark mode). Works with any region and any tabular dataset.

## Run
```
pip install -r requirements.txt
uvicorn server:app --reload
```
Open http://localhost:8000 (on a phone on the same Wi-Fi: http://<your-pc-ip>:8000, start with `--host 0.0.0.0`).

## Shortcuts (home tiles)
| Tile | What it does |
|---|---|
| Set Region | Search any place or enter coordinates; loads nearby hospitals, shelters, schools from OpenStreetMap (or your own CSV) |
| Load Data | Upload any CSV (or demo data); auto-detects target and features; trains and compares 5 models |
| Check Flood Risk | Enter conditions (or fill from live weather), run: risk level, probability, rescue priority, recommendations, evacuation guidance |
| Live Weather | Current conditions and 3-day rain totals (Open-Meteo) |
| Govt Safe Houses | Nearby shelters, government-only or all (Govt / Likely-govt badges) |
| Alerts | Subscribers, auto-alert rules, delivery channels, alert history |
| SOS Dispatch | Nearest police / fire / medical stations, auto or manual SOS, SOS history |
| Batch Risk Map | CSV of many areas -> colour-coded map |
| Model Insights | Accuracy, precision, recall, F1, High-risk recall, confusion matrix, feature importance |
| Emergency Guide | Recommended actions per risk level |

## Alerts and SOS: how they work
- **Alerts**: when predicted risk reaches your threshold (Medium or High), every subscriber gets a message
  (Telegram, email or SMS) with the area, confidence, priority, nearest government safe house and a map link.
  A browser notification can also pop up for High risk.
- **SOS**: when risk is "too high" (default: High risk with Critical priority; configurable), an SOS packet
  (location, coordinates, risk, priority, vulnerable groups, nearest safe house, map link) goes to the nearest
  police, fire and medical stations. You can use manual mode (Review & send) instead of auto.
- **Safety**: simulation mode is the default, so nothing is really sent. Same-area cooldown (15 min).
  A "Call 112" button is always shown; change the number in settings for other countries.
- **Who receives real messages**: stations in *your* directory CSV
  (`name,type,lat,lon,phone,email,telegram_chat_id`). Stations found on the map are shown with tap-to-call.
  Messaging contacts scraped from OpenStreetMap needs `SOS_USE_OSM_CONTACTS=1`.

### Going live (environment variables)
```
FLOODSHIELD_LIVE=1                       # required, otherwise everything is simulated
TELEGRAM_BOT_TOKEN=...                   # Telegram (create a bot with @BotFather)
SMTP_HOST=smtp.gmail.com SMTP_PORT=587 SMTP_USER=... SMTP_PASS=... [SMTP_FROM=...]
TWILIO_ACCOUNT_SID=... TWILIO_AUTH_TOKEN=... TWILIO_FROM=+1...
```
Only go live after testing in simulation mode, and only with contacts who agreed to receive messages.

## Mobile app
The same app works on phones in two ways.

**1. Installable web app (PWA), recommended, no build tools**
- Start the server so your phone can reach it: `uvicorn server:app --host 0.0.0.0` and find your computer's address
  (`ipconfig getifaddr en0` on a Mac). On the phone, on the same Wi-Fi, open `http://<computer-ip>:8000`.
- iPhone (Safari): Share > Add to Home Screen. Android (Chrome): menu > Install app.
- It then opens full-screen with its own icon. The Emergency Guide works offline.
- Installing as a full app, offline mode and "Use my location" need HTTPS (or localhost). For a phone demo with HTTPS,
  run a tunnel such as `ngrok http 8000` or `cloudflared tunnel --url http://localhost:8000` and open the https address.
  A tunnel makes your app reachable by anyone with the link and the app has no login: keep simulation mode on.
- In the app: Home > Status > **Server** sets which server the app talks to, **App** shows install help.

**2. Native Android / iPhone app (Capacitor)**
- See `mobile/README.md`. It wraps the same web files in a native shell. Not built or tested in the generation
  environment, so expect small tool-version fixes.

## Files
- `server.py` FastAPI backend (REST API + serves the UI)
- `static/index.html` the page structure (HTML only)
- `static/style.css` all the styling
- `static/app.js` all the front-end logic (Leaflet map, API calls, install and server-address screens)
- `static/manifest.webmanifest`, `static/sw.js`, `static/icons/` the installable-app files (manifest, offline service worker, icons)
- `mobile/` Capacitor project to build native Android / iPhone apps
- `sample_data/` sample CSVs for testing (training data, shelters, station directory, batch areas)
- `flood_core.py` labeling, preprocessing, model comparison, metrics
- `geo_utils.py` geocoding, weather, elevation, OSM places
- `rescue_logic.py` priority score, recommendations, evacuation steps
- `alerts.py` subscribers, alert and SOS composition, dispatch (simulation or live), cooldown, log
- `data/` created at runtime: subscribers, station directory, settings, event log, incidents

## Notes
- Needs internet for the map tiles and the region features.
- Government status comes from OpenStreetMap tags/names, which are incomplete. For official accuracy, upload your district's shelter list (CSV with a `govt` column).
- State (dataset, model, region) is kept in server memory: one user at a time, ideal for a project demo.
- Decision-support tool, not an official warning system.
