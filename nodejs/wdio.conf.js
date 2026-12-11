exports.config = {
  user: process.env.BROWSERSTACK_USERNAME || "YOUR_USERNAME",
  key: process.env.BROWSERSTACK_ACCESS_KEY || "YOUR_ACCESS_KEY",

  hostname: "hub.browserstack.com",

  services: [
    [
      "browserstack",
      {
        buildIdentifier: "${BUILD_NUMBER}",
        app: "bs://43b9d94ec7d4595a463a8168c3520507b1f2e45f",
      },
    ],
  ],

  specs: ["./test/specs/**/*.js"],
  maxInstances: 1,

  capabilities: [
    {
      "bstack:options": {
        deviceName: "Samsung Galaxy S23",
        osVersion: "13.0",
        projectName: "Encore Hackathon",
        buildName: "Encore Hackathon",
        sessionName: "Encore tests",
        debug: true,
        networkLogs: true,
      },
    },
  ],

  logLevel: "info",
  framework: "mocha",
  reporters: ["spec"],
  mochaOpts: { ui: "bdd", timeout: 120000 },
};
