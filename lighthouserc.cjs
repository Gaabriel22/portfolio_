// eslint-disable-next-line @typescript-eslint/no-require-imports
const { chromium } = require('playwright')

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run start -- --hostname 127.0.0.1 --port 3100',
      startServerReadyPattern: 'Ready in',
      url: ['http://127.0.0.1:3100/'],
      numberOfRuns: 3,
      chromePath: chromium.executablePath(),
      puppeteerScript: './scripts/lighthouse-browser.cjs',
      settings: {
        formFactor: 'mobile',
        screenEmulation: {
          mobile: true,
          width: 412,
          height: 823,
          deviceScaleFactor: 2.625,
          disabled: false,
        },
      },
    },
    assert: {
      assertMatrix: [
        {
          aggregationMethod: 'median',
          assertions: {
            'categories:performance': ['error', { minScore: 0.95 }],
            'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
          },
        },
        {
          aggregationMethod: 'pessimistic',
          assertions: {
            'categories:performance': ['error', { minScore: 0.93 }],
            'categories:accessibility': ['error', { minScore: 1 }],
            'categories:best-practices': ['error', { minScore: 1 }],
            'categories:seo': ['error', { minScore: 1 }],
            'total-blocking-time': ['error', { maxNumericValue: 200 }],
            'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
            'total-byte-weight': ['error', { maxNumericValue: 1048576 }],
            'resource-summary:script:size': [
              'error',
              { maxNumericValue: 174080 },
            ],
          },
        },
      ],
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci',
    },
  },
}
