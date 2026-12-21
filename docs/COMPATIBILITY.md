# Compatibility acceptance protocol

Status as of v0.2.0: Node layout tests 11/11 passed in Linux; no macOS build, graphical shaping or real application test verified. All rows below are PENDING. Use disposable sessions, dummy text, and no business credentials. Record terminal mode, app version, OS, font version and window dimensions. Use the normal shell and existing sandbox restrictions.

| Test | Acceptance evidence | Status |
|---|---|---|
| Plain shell | Corpus has correct visible marks; copy round-trips exact Unicode | Pending |
| ANSI fixture (`npm run fixture`) | END markers, style boundaries, redraw, alternate-screen return, resize | Pending |
| Vim / Neovim | Open a scratch file with fixture text; cursor, editing, backspace, selection, resize | Pending |
| tmux | Separate disposable session; panes, redraw and reflow match expected grid | Pending |
| OpenCode | Dummy prompt in non-sensitive test workspace; streaming Myanmar text and table | Pending |
| Claude Code | Dummy prompt, input editing, output wrapping and table | Pending |
| Codex CLI | Dummy prompt, input editing, output wrapping and table | Pending |
| Reading preview | Normal shaping of copied/visible text; does not alter terminal buffer | Pending |
| Performance | Record CPU/RAM and rendering latency on same hardware and workload | Pending |

Test Classic and Grapheme modes separately. Compare visual output with the full shaped run in Unicode Lab and TextEdit. Distinguish input/encoding, text shaping, width calculation and application redraw failures. `tests/fixtures/myanmar.json` is the shared corpus. Manual split boundaries are experimental, not authoritative Myanmar linguistic segmentation. Do not mark a pass based on source review or a layout unit test alone.

For a reproducible regression, report exact text, Unicode sequence, terminal size, font, mode, app version, expected vs actual and redacted screenshot. Never include API keys, account data, private paths or confidential input.
