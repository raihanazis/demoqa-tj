const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");
const Papa = require("papaparse");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://demoqa.com",
    viewportWidth: 1366,
    viewportHeight: 768,
    video: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    setupNodeEvents(on, config) {
      on("task", {
        // Membaca dan parsing file CSV menjadi array of objects
        readCsv(relativePath) {
          const filePath = path.resolve(config.projectRoot, relativePath);
          const csvFile = fs.readFileSync(filePath, "utf8");
          const result = Papa.parse(csvFile, {
            header: true,
            skipEmptyLines: true,
            transform: (value) => value.trim(),
          });
          return result.data;
        },
      });
      return config;
    },
  },
});
