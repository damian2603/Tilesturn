# Turnstile test fixtures

These fixtures are **offline test doubles** for code that consumes a Turnstile-like widget API.
They are not Cloudflare assets and do not implement, emulate, or bypass Cloudflare's verification.

## Files

- `mock-api.js` installs a deterministic `window.turnstile` test double.
- `sitekey-success.html` exercises the synthetic-page/sitekey-shaped setup.
- `page-success.html` exercises a page that already contains a widget.
- `page-interactive.html` emits the pre-interactive callback and waits for the test to complete it.
- `page-error.html`, `page-expired.html`, `page-unsupported.html`, and `page-timeout.html` exercise error callbacks.
- `cases.json` records the expected outcome for each fixture.

## Running offline

Serve this directory from a local test server or map its paths through a fake transport. The HTML
files load only the adjacent `mock-api.js`; the mock performs no network requests.

Each page selects its behavior with `window.__TURNSTILE_FIXTURE__.mode`. The available modes are
`success`, `interactive`, `error`, `expired`, `unsupported`, and `timeout`.

For the interactive case, call
`window.__TURNSTILE_FIXTURE__.complete(widgetId)` from the test harness after observing
`before-interactive-callback`.

The token value `0.TEST_FIXTURE_ONLY.NOT_A_REAL_TOKEN` is deliberately synthetic. It must never
be sent to a website or treated as a valid Turnstile token. The placeholder sitekey is also invalid.

No fixture loads `https://challenges.cloudflare.com`, contacts an external service, or produces
a production token.
