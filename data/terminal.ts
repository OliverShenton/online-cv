export const terminalData = {
  development: {
    command: "$ npm run build",
    buttonText: "Run build",
    runningText: "Building application...",
    successText: "Build completed successfully.",
    checkText: "Done",
    steps: [
      "Compiling application",
      "Checking TypeScript",
      "Generating static pages",
      "Optimising assets",
      "Building production bundle",
    ],
  },
  testing: {
    command: "$ npx playwright test",
    buttonText: "Run tests",
    runningText: "Running tests...",
    successText: "5 passed · 0 failed",
    checkText: "Passed",
    steps: [
      "User authentication",
      "API response validation",
      "Form validation",
      "Responsive layout",
      "Navigation workflow",
    ],
  },
};
