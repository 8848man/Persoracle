const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const outputRoot = path.join(projectRoot, "public");
const packageJsonPath = path.join(projectRoot, "package.json");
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

  writeVersionManifest();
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

function writeVersionManifest() {
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
  const manifestPath = path.join(outputRoot, "version.json");
  const manifest = {
    name: packageJson.name,
    version: packageJson.version || "0.0.0",
    generatedAt: new Date().toISOString(),
    commitSha: process.env.VERCEL_GIT_COMMIT_SHA || process.env.PERSORACLE_BUILD_COMMIT || "",
    gitRef: process.env.VERCEL_GIT_COMMIT_REF || "",
    deploymentTarget: process.env.VERCEL_ENV || process.env.NODE_ENV || ""
  };
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
}
