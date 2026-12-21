# Compatibility acceptance protocol

Baseline evidence: owner supplied macOS ARM64 v0.2.2 screenshots showing GUI and shell output; Classic and Grapheme mode Myanmar rendering visibly fails, reading preview improves visual shaping (exact code-point round trip not checked). Local 11/11 baseline tests and zero npm audit findings reported. v0.3.0 Myanmar shaping mode requires fresh testing. Use disposable sessions, dummy text, and no business credentials. Record terminal mode, app version, OS, font version and window dimensions. Use the normal shell and existing sandbox restrictions.

| Test | Acceptance evidence | Status |
|---|---|---|
| Plain shell | Corpus has correct visible marks; copy round-trips exact Unicode | Classic/Grapheme failed on v0.2.2; Myanmar shaping pending |
| ANSI fixture (`npm run fixture`) | END markers, style boundaries, redraw, alternate-screen return, resize | Pending |
| Vim / Neovim | Open a scratch file with fixture text; cursor, editing, backspace, selection, resize | Pending |
| tmux | Separate disposable session; panes, redraw and reflow match expected grid | Pending |
| OpenCode | Dummy prompt in non-sensitive test workspace; streaming Myanmar text and table | Pending |
| Claude Code | Dummy prompt, input editing, output wrapping and table | Pending |
| Codex CLI | Dummy prompt, input editing, output wrapping and table | Pending |
| Reading preview | Normal shaping of copied/visible text; does not alter terminal buffer | Pending |
| Performance | Record CPU/RAM and rendering latency on same hardware and workload | Pending |

Test Classic, Grapheme and Myanmar shaping modes separately. Check the same text at different window widths, at the cursor, under mixed ANSI styles, during selection, and after cursor moves away. A joiner does not change the application's cell width contract. Compare visual output with the full shaped run in Unicode Lab and TextEdit. Distinguish input/encoding, text shaping, width calculation and application redraw failures. `tests/fixtures/myanmar.json` is the shared corpus. Manual split boundaries are experimental, not authoritative Myanmar linguistic segmentation. Do not mark a pass based on source review or a layout unit test alone.

For a reproducible regression, report exact text, Unicode sequence, terminal size, font, mode, app version, expected vs actual and redacted screenshot. Never include API keys, account data, private paths or confidential input.

## v0.3.1 follow-up

Owner screenshot of v0.3.0 Myanmar shaping shows severe overlap and excessive spacing. Do not merge on visual evidence of that version. Compare Myanmar shaping (grapheme widths) and Myanmar classic widths using the same short printf fixture. Record adjusted spans, too-wide slots and skipped rows; check cursor, selection, styles and line wraps. Clipping is a failure for complete visual fidelity, not a passing result. No real TUI verified yet.

## v0.3.2 output flow

v0.3.1 owner screenshot: classic width mode reported 11 Myanmar spans, 3 too wide and zero skipped rows; still fails complete visual fidelity. Compare output flow with classic widths using a short printf fixture. Record too-wide count and flow rows; verify exact copied Unicode. This mode is intentionally output-only: horizontal visual positions can differ from VT coordinates. Do not test it as a solution for Vim, tmux or cursor-addressed AI agent interfaces. Check fallback on narrow terminal, alternate screen, selection and wrapped rows. A zero overflow counter is not proof of correct shaping.
