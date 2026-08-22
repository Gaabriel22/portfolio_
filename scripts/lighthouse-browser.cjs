module.exports = async function lighthouseBrowser() {
  // Keeping a single Puppeteer-managed browser alive lets the three Lighthouse
  // runs share one debugging endpoint and avoids chrome-launcher's flaky
  // per-run profile cleanup on Windows.
}
