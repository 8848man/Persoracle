const path = require("path");
const fs = require("fs");
const esbuild = require("esbuild");

const projectRoot = path.resolve(__dirname, "..");
const sourcePath = path.join(projectRoot, "src", "app", "amplitude-client.js");

esbuild.buildSync({
  absWorkingDir: projectRoot,
  stdin: {
    contents: fs.readFileSync(sourcePath, "utf8"),
    sourcefile: "amplitude-client.js",
    resolveDir: path.dirname(sourcePath),
    loader: "js"
  },
  nodePaths: [path.join(projectRoot, "node_modules")],
  outfile: "src/app/amplitude-client.bundle.js",
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["es2020"],
  minify: true,
  legalComments: "none",
  logLevel: "info"
});
