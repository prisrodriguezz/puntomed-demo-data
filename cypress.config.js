const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://puntomed-web.onrender.com/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
