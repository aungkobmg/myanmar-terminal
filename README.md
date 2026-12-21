# MyanmarTerminal

**Built for Myanmar. Open to Everyone.**

An open-source research prototype for readable Myanmar Unicode in terminal environments without sacrificing compatibility with the logical VT/ANSI cell grid. မြန်မာ Unicode စာသားများကို terminal အတွင်း မှန်ကန်စွာ ဖော်ပြနိုင်ရန် ရည်ရွယ်သော သုတေသန project ဖြစ်သည်။

**Version 0.3.2 — experimental, not production ready.** This is an independent project, not a fork of mterm or Codex. No proprietary fonts or mterm code are bundled.

## Project Manifesto

AI ခေတ်တွင် ဘာသာစကားသည် နည်းပညာအသုံးပြုနိုင်မှုအတွက် အတားအဆီးတစ်ခု မဖြစ်သင့်ပါ။

မြန်မာဘာသာဖြင့် AI ကို အသုံးပြုနိုင်သကဲ့သို့ AI မှ ပြန်လည်ပေးပို့သော အချက်အလက်များကိုလည်း မြန်မာဘာသာဖြင့် မှန်ကန်စွာ ဖတ်ရှုနိုင်ရမည်။

MyanmarTerminal သည် မြန်မာ Unicode အက္ခရာစနစ်ကို အထူးပြုထောက်ပံ့ပေးနိုင်ရန် ရည်ရွယ်သော လွတ်လပ်ပွင့်လင်းသည့် Terminal Project တစ်ခုဖြစ်သည်။

## Development principles

- **Open-source First** — Source Code နှင့် Rendering Algorithm အပြည့်အစုံ ထုတ်ပြန်ခြင်း။
- **Myanmar Unicode First** — မြန်မာစာကို နောက်မှဖြည့်စွက်ခြင်းမဟုတ်ဘဲ မူလ Requirement အဖြစ် သတ်မှတ်ခြင်း။
- **TUI Compatibility First** — Vim၊ tmux၊ Codex၊ Claude Code၊ OpenCode တို့နှင့် စမ်းသပ်ခြင်း။
- **Privacy First** — Terminal Commands၊ Credentials နှင့် Conversation များကို ခွင့်ပြုချက်မရှိဘဲ စုဆောင်းခြင်းမပြုရန်။
- **Community-driven Development** — မြန်မာ Developer များ ပူးပေါင်းပါဝင်နိုင်ရန်။

## What's new
- The Unicode Lab compares equal-width, measured multi-cell blocks, and full shaped text runs. It now measures advance and ink overhang, uses a bounded per-render measurement cache, and tests logical cell mapping.
- A local reading preview renders selected or visible terminal-buffer text using normal browser typography. It is a workaround, not a repair of the original VT buffer. If upstream text has already been corrupted, the preview cannot reconstruct it.
- Restartable shell sessions; switching modes or restarting a live shell requires confirmation.
- Myanmar test corpus, interactive ANSI/TUI fixture, 11 dependency-free unit tests, CI workflow, and compatibility issue template.

## Quick test — no dependency installation
Open `src/lab.html` in a local browser. Install [Padauk](https://software.sil.org/padauk/) in Font Book if desired. Try `ကြောင်|မ`, `ကြော်|မ`, `ပြ|ဿ|နာ`. The vertical bar is a research segmentation delimiter, not part of the output. Compare manual blocks, Intl.Segmenter, and a full shaped run. Exact glyph font fallback and actual macOS rendering have not been verified. Measurements may differ from adjacent shaping context.

## Run on macOS Apple Silicon (target testing pending)
With a supported Node.js version (22.22.2+ within 22.x, 24.15.0+ within 24.x, or 26+) and Xcode Command Line Tools, review `package.json` and use a normal terminal in this source directory:

```sh
npm run check && npm install && npm audit --audit-level=high && npm start
```

`npm install` downloads dependencies and runs native-module build scripts. Review the output, do not bypass security checks, and do not use sudo to resolve errors. Electron and native node-pty compatibility still need target testing. The repository has no verified dependency lockfile yet. Version 0.2.1 aligns xterm.js 6.0.0 with its published fit 0.11.0 and experimental Unicode graphemes 0.4.0 packages, replacing the unavailable grapheme 0.3.0 version. These versions were checked against upstream package metadata; target installation remains to be tested. Version 0.2.2 uses a temporary scoped override to node-gyp 13.2.0 to address the tar advisories reported on macOS. This is a major transitive dependency change; native rebuild compatibility and the resulting audit must be verified. Remove the override when a compatible upstream rebuild release is available. If installation or the high-severity audit gate fails, stop and report the first error rather than starting Electron. Do not force audit fixes. Do not use production credentials or confidential workloads in the prototype.

- Myanmar shaping and Myanmar classic widths — opt-in DOM slot adapter, using grapheme and baseline width policies respectively. xterm's character joiner groups Myanmar text; the adapter maps rendered spans to logical buffer cells and uses explicit block width and zero letter-spacing for Myanmar spans. It never changes PTY bytes, cell allocation or font size. Insufficient width is clipped and reported; unmappable rows are left unchanged. Cursor/style/selection boundaries and wraps can still prevent joining. This is experimental, not a new width protocol.
- Myanmar output flow — opt-in visual multi-cell reallocation for completed, unwrapped normal-buffer rows only. Measures Myanmar spans without shrinking; reallocates visual cells if the line fits, otherwise retains the original slots. Does not alter the underlying VT grid. Text may shift relative to logical positions; selection disables flow and alternate-screen TUIs are excluded. Not suitable for cursor-addressed TUIs. Use the Classic or fixed-slot modes for compatibility experiments.
- Classic terminal — standard xterm.js cell grid.
- Grapheme terminal — experimental upstream xterm.js add-on; not the custom multi-cell algorithm.
- Unicode Lab — isolated font measurement and layout research.
- Reading preview — select a fragment or view a snapshot of the visible terminal buffer; no shell changes or external data transfer.

## Compatibility
Run `npm run fixture` in a disposable interactive shell in this project. It displays Myanmar samples, mixed styles, redraw and end markers, and exits when Enter is pressed. Then use [the compatibility matrix](docs/COMPATIBILITY.md) to test Vim, tmux, OpenCode, Claude Code and Codex. All real-application compatibility results are **pending**. Unit tests validate layout logic, string preservation and joiner ranges, not rendering quality or actual TUI compatibility.

## Development
- [Architecture](docs/ARCHITECTURE.md)
- [Compatibility protocol](docs/COMPATIBILITY.md)
- [Roadmap](docs/ROADMAP.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Security guidance](SECURITY.md)
- [Changelog](CHANGELOG.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md)

The original code is MIT-licensed. Third-party libraries and fonts retain their own licenses. Padauk is separately available under OFL 1.1. Futura 100 Myanmar and PDA10 Burmese Mono are not bundled or licensed by this project.

## References
- https://github.com/microsoft/node-pty/tree/main/examples/electron
- https://github.com/xtermjs/xterm.js
- https://github.com/xtermjs/xterm.js/issues/4867
- https://sw.kovidgoyal.net/kitty/text-sizing-protocol/
- https://www.unicode.org/L2/L2023/23107-terminal-suppt.pdf
- https://software.sil.org/padauk/
