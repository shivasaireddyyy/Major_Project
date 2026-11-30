// Copies the web UI (../static) into ./www so Capacitor can bundle it into the native app.
const fs = require("fs");
const path = require("path");
const src = path.join(__dirname, "..", "static");
const dst = path.join(__dirname, "www");
if (!fs.existsSync(path.join(src, "index.html"))) {
  console.error("Cannot find ../static/index.html. Run this from the mobile/ folder of the project.");
  process.exit(1);
}
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log("Copied", src, "->", dst);
