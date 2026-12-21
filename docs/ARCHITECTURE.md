# Multiple Blocks research direction

Retain the terminal's logical grid. Shape a complete orthographic cluster or run in the original logical Unicode order; use measured glyph advances to propose occupied cells. The lab uses canvas measureText and ceil(advance/cellWidth). This produces a cell count, but can introduce slack per block. A font-independent terminal width contract and a stable font-specific display strategy must be considered separately.

The classic VT renderer and experimental addon remain unmodified. The lab is isolated and does not rewrite PTY byte streams. Future integration must address streaming UTF-8 and ANSI boundaries, cluster extension, cursor addressing, line wrap, scrollback, editing, selection, styles, font fallback, cache invalidation, and application-side wcwidth expectations. OSC 66 is a possible negotiated protocol, not implemented here. Test Myanmar orthographic syllables vs Unicode extended graphemes; avoid arbitrary splitting inside shaping sequences. Test old fixed-width text mode principles as a baseline rather than duplicating a historical encoding.

Security: local-only content, sandboxed Electron renderer, context isolation, narrow IPC, blocked navigation. This is not a full security audit. The local shell is powerful. Keep OS security and agent sandbox settings unchanged.

## v0.2 boundaries

The live PTY parser and the upstream terminal width providers are not patched. The research layout calculates `extent = max(advance, inkRight) - min(0, -inkLeftMetric)` and assigns `max(1, ceil(extent / cellWidth))` cells. Each research block has a contiguous logical interval `[start,end)`. The interval lookup is not a live VT cursor mapper. The full run reference highlights the effects of splitting shaping contexts. Browser measurement results are font/context dependent; the bounded cache is reset each render to avoid stale font metrics. No OSC 66 injection or width rewriting is performed in the live terminal. The reading preview uses xterm's visible buffer API and normal text shaping without changing its cell positions.

The next experiment should compare terminal/application width policies before introducing an opt-in negotiated width extension. In particular, tmux maintains a separate grid, and application-side wrapping can fail before text reaches the renderer. A display-only proportional mode must not claim compatibility with cursor-addressed TUIs.
