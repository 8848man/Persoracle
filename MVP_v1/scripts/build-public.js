const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const outputRoot = path.join(projectRoot, "public");
const staticEntries = [
  "index.html",
  "styles.css",
  "app.js",
  "src",
  "assets"
];

buildPublicOutput();

function buildPublicOutput() {
  fs.rmSync(outputRoot, { recursive: true, force: true });
  fs.mkdirSync(outputRoot, { recursive: true });

  staticEntries.forEach((entry) => {
    const sourcePath = path.join(projectRoot, entry);
    const targetPath = path.join(outputRoot, entry);
    copyEntry(sourcePath, targetPath);
  });
}

function copyEntry(sourcePath, targetPath) {
  const stats = fs.statSync(sourcePath);
  if (stats.isDirectory()) {
    fs.mkdirSync(targetPath, { recursive: true });
    fs.cpSync(sourcePath, targetPath, { recursive: true });
    return;
  }
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.copyFileSync(sourcePath, targetPath);
}
