# Multiple Blocks research direction

Retain the terminal's logical grid. Shape a complete orthographic cluster or run in the original logical Unicode order; use measured glyph advances to propose occupied cells. The lab uses canvas measureText and ceil(advance/cellWidth). This produces a cell count, but can introduce slack per block. A font-independent terminal width contract and a stable font-specific display strategy must be considered separately.

The classic VT renderer and experimental addon remain unmodified. The lab is isolated and does not rewrite PTY byte streams. Future integration must address streaming UTF-8 and ANSI boundaries, cluster extension, cursor addressing, line wrap, scrollback, editing, selection, styles, font fallback, cache invalidation, and application-side wcwidth expectations. OSC 66 is a possible negotiated protocol, not implemented here. Test Myanmar orthographic syllables vs Unicode extended graphemes; avoid arbitrary splitting inside shaping sequences. Test old fixed-width text mode principles as a baseline rather than duplicating a historical encoding.

Security: local-only content, sandboxed Electron renderer, context isolation, narrow IPC, blocked navigation. This is not a full security audit. The local shell is powerful. Keep OS security and agent sandbox settings unchanged.

## v0.2 boundaries

The live PTY parser and the upstream terminal width providers are not patched. The research layout calculates `extent = max(advance, inkRight) - min(0, -inkLeftMetric)` and assigns `max(1, ceil(extent / cellWidth))` cells. Each research block has a contiguous logical interval `[start,end)`. The interval lookup is not a live VT cursor mapper. The full run reference highlights the effects of splitting shaping contexts. Browser measurement results are font/context dependent; the bounded cache is reset each render to avoid stale font metrics. No OSC 66 injection or width rewriting is performed in the live terminal. The reading preview uses xterm's visible buffer API and normal text shaping without changing its cell positions.

The next experiment should compare terminal/application width policies before introducing an opt-in negotiated width extension. In particular, tmux maintains a separate grid, and application-side wrapping can fail before text reaches the renderer. A display-only proportional mode must not claim compatibility with cursor-addressed TUIs.

## v0.3.0 experiment: live character joining

The xterm.js 6 DOM renderer supports registerCharacterJoiner (proposed API), which maps UTF-16 text ranges back to existing logical cells. Myanmar shaping mode joins contiguous Myanmar letters/marks (including internal ZWJ/ZWNJ), using the upstream grapheme provider. The upstream renderer may refuse joins at the cursor, inconsistent selection, color boundaries or line breaks. It also adjusts letter spacing, which can still cause excessive gaps or clipping. No PTY rewriting, width override, new dependencies or telemetry. The multi-cell research lab remains separate. This is not a new VT width protocol or a complete renderer replacement. Compare actual screenshots and exact copied text before considering further work.

## v0.3.1 explicit DOM slot adapter

A narrow, opt-in experiment for xterm.js 6's DOM renderer: map each rendered row span to complete logical cells by matching exact buffer strings (space/NBSP equivalence). If mapping fails, restore original styles and skip that row. Set explicit CSS span widths from the cell count and row width, and zero letter-spacing only for Myanmar-containing spans. No glyph shrinking or dynamic cell assignment; overflow clips and is counted approximately using scrollWidth. A separate baseline-width joined mode may allocate more cells than the grapheme provider, but still has no application-side width negotiation. Uses public buffer/events and a private DOM class, which is version-sensitive. No mutation of terminal data, no new dependencies. Test selection/cursor/render timing, screenshots, exact copy, and TUI before merging.

## v0.3.2 visual reallocation

Output flow uses the classic width provider and the existing validated DOM span mapping. For completed unwrapped rows in the normal buffer, with no selection, measure each Myanmar span's intrinsic browser extent and round up to visual cells. Preserve non-Myanmar span widths. If the complete visual row fits, set the widths; otherwise revert to original fixed slots. This is a display-only experiment with different horizontal positions from the logical VT grid, not an application width negotiation protocol. Disable flow when selecting; do not use for cursor-addressed applications. Real TUI support still requires coordinated width semantics and tests. No new network access, dependencies or PTY mutation.
