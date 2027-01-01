# Changelog

## [1.3.1] — 2027-01-01

### Added

- The extension now has its own logo: an envelope in square brackets. You see it in the Marketplace and in the Extensions view.

### Fixed

- Completions now appear when you type `<!--[` or `<![`. Before, VS Code filtered them all out.
- Inserting a completion no longer leaves an extra `]-->` behind.
- The README names the characters that really open the list.

## [1.3.0] — 2027-01-01

### Added

- Internet Explorer conditions such as `<!--[if IE]>`, `<!--[if gte IE 9]>` and `<!--[if (gte mso 9)|(IE)]>` are now accepted and no longer marked as errors. Hovering over them shows a translation.

### Changed

- Error messages for typos, unknown operators, missing version numbers and unknown versions now say what to use instead.

### Dependencies

- Update `mso-conditional-parser` from 1.0.0 to 2.0.1

## [1.2.0] — 2026-09-09

### Changed

- Extend activation telemetry's fixed presence-only allowlist with xnerd AMPscript Language, AMPscript Snippets, Prettier, and ESLint, preserving the existing Markdown Preview signal. Installed but inactive extensions count as present; no neighboring extension versions or full inventory are collected.

## [1.1.0] — 2026-08-22

### Added

- Anonymous, opt-in-respecting usage telemetry (PostHog EU). Emits `extension.activated` (with ecosystem co-installation booleans) and a low-frequency aggregated `diagnostics.run` event (run count + total diagnostics — counts only, no file contents or identifiers) at most every five minutes and on shutdown when a non-empty aggregate remains. Gated entirely by VS Code's `telemetry.telemetryLevel`; see the new **Telemetry** section in the README and the root `telemetry.json` catalogue.

## [1.0.0] — 2026-06-07

### Added

- Hover translations for MSO conditional comment openers — plain-English description of which Outlook versions the condition targets
- Inline diagnostics: errors for invalid condition syntax (bad keyword, unknown operator, non-existent version) and warnings for unmatched opener/closer pairs
- Setting `msoConditionals.diagnostics.enable` (default: `true`) — disable extension diagnostics when using [`eslint-plugin-mso-email`](https://www.npmjs.com/package/eslint-plugin-mso-email) instead
- Snippet completions for common MSO patterns (`mso-all`, `mso-gte`, `mso-not`, downlevel-hidden start/end)
- Support for HTML, AMP, SSJS, AMPscript, and Handlebars file types
