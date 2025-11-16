const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'csjay2',
  env: {
    url:'google.com'
  },
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
