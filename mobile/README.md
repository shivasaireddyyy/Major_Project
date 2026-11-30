# FloodShield: native mobile app (Android & iPhone)

This folder wraps the same web UI (`../static`) in a native shell using Capacitor.
The app is only the front end. The Python server (`server.py`) must be running somewhere the phone can reach,
and the app asks for its address on first launch (you can change it later: Home > Status > Server).

> Not built or tested in the environment where this project was generated. The web app / installable PWA
> (see the main README) IS tested. Expect to fix small tool-version issues when you build the native app.

## Easiest option first: install it as a PWA (no build tools)
Open the server address on your phone, then iPhone: Share > Add to Home Screen. Android: menu > Install app.
It gets an icon, opens full-screen, and the Emergency Guide works offline. Use this if you just need a demo.

## Build the native app

### Requirements
- Node.js (current LTS) from https://nodejs.org
- Android: Android Studio (builds an APK, works on any OS)
- iPhone: a Mac with Xcode, and a free Apple ID to run on your own iPhone

### Steps (run inside this `mobile/` folder)
```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npm run web                 # copies ../static into ./www
npx cap add android         # and/or: npx cap add ios
npm run sync
npm run android             # opens Android Studio -> press Run (or Build > Build APK)
npm run ios                 # opens Xcode -> choose your iPhone -> Run
```
After you change anything in `../static`, run `npm run sync` again.

### Permissions to add (for "Use my location")
- Android: in `android/app/src/main/AndroidManifest.xml` add
  `<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />`
  and `<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />`
- iOS: in `ios/App/App/Info.plist` add key `NSLocationWhenInUseUsageDescription`
  with text like "FloodShield uses your location to find nearby safe houses."
- If location still does not work in the WebView, set the region by typing a place name instead.

### Connecting to the server
- Same Wi-Fi: start the server with `uvicorn server:app --host 0.0.0.0` and enter `http://<computer-ip>:8000`.
  `capacitor.config.json` allows plain http for this (development only).
- iPhone blocks plain http by default (App Transport Security). Easiest fix: use an HTTPS address
  (a tunnel such as ngrok or cloudflared, or real hosting). Android works with http thanks to the config above.
- The server already allows the app's origins (CORS). For other origins set `FLOODSHIELD_CORS`.

### Before you ship anything real
- Turn off cleartext in `capacitor.config.json` and use HTTPS only.
- The server has no login. Do not expose it publicly with live alerts/SOS enabled.
- Keep simulation mode (default) unless you control every contact that can receive messages.
