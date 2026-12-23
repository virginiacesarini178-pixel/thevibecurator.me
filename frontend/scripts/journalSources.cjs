const fs = require("node:fs");
const path = require("node:path");

const directory = path.resolve(__dirname, "../src/content/journal");

exports.journalSources = fs.readdirSync(directory)
  .filter((file) => file.endsWith(".md"))
  .sort()
  .map((file) => fs.readFileSync(path.join(directory, file), "utf8"));
