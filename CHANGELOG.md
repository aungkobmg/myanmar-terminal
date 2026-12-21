# Changelog

## 0.3.2 — output-only visual multi-cell experiment
- v0.3.1 classic widths owner screenshot: 11 spans, 3 too wide, 0 skipped; improved but not correct.
- Add an opt-in output flow mode which measures shaped Myanmar spans and reallocates whole visual cells within available row capacity, without changing VT buffer cells. Fall back to fixed slots if capacity is insufficient. Exclude active/future cursor rows, wrapped lines, alternate buffer and selection.
- Add seven pure layout/gating tests; macOS visual verification pending. No new dependencies or full TUI compatibility claim.

## 0.3.1 — explicit DOM cell-slot experiment
- Owner screenshot shows v0.3.0 joins worsened overlap. xterm DOM renderer applies the entire width difference as CSS letter-spacing.
- Add an opt-in slot adapter to set exact logical block widths and zero letter-spacing for matched Myanmar spans. No shrinking, clipping if a slot is too narrow, and skipped-row/overflow diagnostics.
- Compare grapheme and classic width policies; retain original baseline modes and add seven mapping tests. Visual result remains unverified.

## 0.3.0 — experimental live Myanmar shaping
- Add optional Myanmar shaping mode using the xterm.js character-joiner API and existing grapheme provider.
- Preserve VT width policy and existing modes; add six joiner-range tests.
- Owner screenshots on v0.2.2 show successful macOS shell launch, visibly broken Classic/Grapheme output, and improved reading preview. New mode awaits visual verification.
- Dynamic multi-cell allocation and real TUI compatibility remain unimplemented/unverified.

## 0.2.2 — proposed dependency security hotfix
- Scope a temporary override of node-gyp 13.2.0 to @electron/rebuild 4.2.1. The released node-gyp version supports tar ^8.0.2; avoid directly overriding tar across its breaking API change.
- Align Node.js engine requirements with node-gyp 13.2.0; run CI on Node 24 and require npm audit to pass at the high severity threshold.
- macOS ARM64 installation and native rebuild succeeded on v0.2.1; the new dependency graph, postinstall and GUI require fresh validation. No claim of zero vulnerabilities until audited.

## 0.2.1 — dependency installation hotfix
- Replace the unavailable grapheme add-on 0.3.0 with the published 0.4.0, aligned with xterm.js 6.0.0 and fit 0.11.0.
- Pin Electron rebuild 4.2.1 and document its minimum Node 22.12 requirement.
- Document sequential install/start and add a dependency-resolution CI job.
- macOS user confirmed 11/11 layout tests on v0.2.0; dependency installation and GUI runtime remain pending on v0.2.1.

## 0.2.0 — research prototype
- Ink-aware multi-cell width calculation, bounded measurement cache and logical block lookup.
- Full-run comparison and Myanmar corpus.
- Read-only local reading preview and improved shell restart handling.
- Interactive TUI fixture and compatibility protocol.
- Eleven passing dependency-free tests and CI definition.
- Native macOS runtime, dependency lock, graphical accuracy, and real TUI compatibility remain unverified.

## 0.1.0
- Baseline xterm.js terminal and manual/grapheme lab.
