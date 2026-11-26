# dsh-theme-neon-black

English | [中文](README.zh.md)

A DeepSeek Harness Web theme: a black window with a diagonal near-black wash, neon-green selection frames, an electric composer frame, and WeChat-style green bubbles for the messages you send.

![The themed composer with a neon frame and a WeChat-green message bubble](docs/preview.svg)

## What it changes

| Surface | Result |
| --- | --- |
| Window | One diagonal wash (#0d0d0d to #000000) with a faint neon glow at the top left; the sidebar and conversation column are transparent |
| Selection, focus, caret | Neon `#8CFF00`: selected-card strokes, the focus ring, `caret-color`, checked switch tracks, active toolbar frames, and a faint neon hover tint |
| Composer | Near-black card with a neon frame that is always on: a 1px ring plus two light bands chasing each other around the border, a flicker, and a green bloom; focusing thickens the ring and brightens the bands. Also 30% taller (127px resting instead of 98px) |
| Sent messages | WeChat green `#95EC69` with near-black ink, dark-green links and secondary text, 12px corners |
| Panels and menus | Opaque near-black surfaces, so no transcript text shows through |
| Sidebar wordmark | The small HARNESS badge becomes a neon pill; the right panel's Start compass is neon |

Everything is dark-mode only. Light mode keeps the stock light palette, the Appearance preference stays **Dark**, and disabling the plugin restores the stock dark scheme.

## Install

- **From the plugin market:** open **Plugins → Discover**, search for `dsh-theme-neon-black`, and install.
- **From npm:** `dsh plugin --profile <profile> add dsh-theme-neon-black`, then restart per your host.
- **Locally:** point the profile at this directory with the plugin manager's directory install.

The theme takes effect as soon as the bundle is enabled; no page reload is needed on hosts that hot-load client bundles.

## Notes

- It works as a token override layer plus one stylesheet, not a registered theme, so no Appearance entry is added and switching to Light stays untangled.
- A few rules hook host class names and data attributes (the composer card, the sent-message bubble, the status chips in the session header, the Start compass token). A DSH release that renames them loses that detail; the palette itself keeps working.
- The composer's electric frame ignores `prefers-reduced-motion` on purpose. Windows is commonly set to disable animation effects, which reports `reduce`, and honouring it made the frame static. Remove that choice if you need a still theme.
- Text colours were checked against WCAG AA on their own surfaces: body text 18.8:1, secondary 10.7:1, links 17.1:1, dark ink on neon 15.8:1, ink inside the green bubble 13:1.

## Verification

Checked on DSH `0.2.2-rc.5` while running the theme locally: token overrides load, the wash paints across the window, the composer frame and bubble rules apply, and the market bundle manifest packs the expected files. Rendered appearance in the marketplace listing is not verified from this repository.
