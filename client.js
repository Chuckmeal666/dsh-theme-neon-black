/**
 * Client half of dsh-theme-neon-black.
 *
 * Layers a black-and-neon-green palette over the built-in dark scheme: a
 * near-black diagonal wash fills the window, surfaces are neutral dark grey, and
 * every selected, focused, or framed control is neon green (#8CFF00).
 *
 * It uses `overrideTokens`, not a registered theme: the Appearance preference
 * stays `dark`, so Settings keeps showing the option that is actually in effect,
 * switching to light returns the stock light palette untouched, and the layer
 * re-applies the moment the user switches back — no page reload needed.
 *
 * The wash cannot be a token: tokens are colours painted per element, so a
 * gradient value would restart inside every nested surface. The layer instead
 * makes `--dsw-alias-bg-base` transparent (the token the frame and conversation
 * column paint their background with) and paints the wash on `body`. Three
 * components used that token as an opaque mask; the stylesheet restores them.
 */
window.__ModuleLoader__.load({
  id: 'dsh-theme-neon-black',
  factory() {
    const SOURCE = 'dsh-theme-neon-black'

    /**
     * Token layer, one `{ light, dark }` pair each: the light value repeats the
     * stock light palette so a user who switches to Light sees no trace of the
     * theme, and the dark value carries the design. Derived aliases follow
     * automatically because the dark sheet defines them in terms of these.
     */
    // >>> TOKENS
    const TOKENS = {
      '--dsw-alias-bg-base': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'transparent' },
      '--dsw-alias-bg-skeleton': { light: 'rgba(0, 0, 0, 0.04)', dark: 'rgb(255 255 255 / 8%)' },
      '--dsw-alias-bg-document-preview': { light: 'var(--dsw-static-neutral-bluish-100)', dark: 'rgb(8 8 8)' },
      '--dsw-alias-label-document-preview': { light: 'var(--dsw-static-neutral-bluish-700)', dark: 'rgb(200 200 200)' },
      '--dsw-alias-bg-layer-1': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(20 20 20 / 96%)' },
      '--dsw-alias-bg-layer-2': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(26 26 26 / 98%)' },
      '--dsw-alias-bg-layer-3': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(32 32 32 / 98%)' },
      '--dsw-alias-bg-overlay': { light: 'var(--dsw-static-neutral-bluish-150)', dark: 'rgb(14 14 14 / 99%)' },
      '--dsw-alias-bg-module-platform': { light: 'var(--dsw-static-neutral-bluish-60)', dark: 'rgb(24 24 24 / 98%)' },
      '--dsw-alias-bg-multi-select': { light: 'var(--dsw-static-neutral-bluish-60)', dark: 'rgb(28 28 28 / 98%)' },
      '--dsw-alias-card-fill': { light: 'var(--dsw-static-neutral-50)', dark: 'rgb(24 24 24 / 97%)' },
      '--dsw-alias-card-fill-hover': { light: 'var(--dsw-static-neutral-100)', dark: 'rgb(32 32 32 / 98%)' },
      '--dsw-alias-card-tile-fill': { light: 'color-mix(in srgb, var(--dsw-static-neutral-00) 50%, transparent)', dark: 'rgb(255 255 255 / 5%)' },
      '--dsw-alias-hovercard-bg': { light: 'var(--dsw-static-neutral-bluish-850)', dark: 'rgb(20 20 20 / 99%)' },
      '--dsw-alias-hovercard-label-primary': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(242 242 242)' },
      '--dsw-alias-hovercard-label-secondary': { light: 'var(--dsw-static-neutral-bluish-300)', dark: 'rgb(196 196 196)' },
      '--dsw-alias-hovercard-label-tertiary': { light: 'var(--dsw-static-neutral-bluish-400)', dark: 'rgb(166 166 166)' },
      '--dsw-alias-border-l1': { light: 'rgba(0, 0, 0, 0.04)', dark: 'rgb(255 255 255 / 8%)' },
      '--dsw-alias-border-l2': { light: 'rgba(0, 0, 0, 0.1)', dark: 'rgb(255 255 255 / 14%)' },
      '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(0, 0, 0, 0.1)', dark: 'rgb(255 255 255 / 8%)' },
      '--dsw-alias-border-l3': { light: 'rgba(0, 0, 0, 0.12)', dark: 'rgb(255 255 255 / 20%)' },
      '--dsw-alias-border-l4': { light: 'rgba(0, 0, 0, 0.16)', dark: 'rgb(255 255 255 / 26%)' },
      '--dsw-alias-border-selected': { light: 'var(--dsw-static-neutral-bluish-400)', dark: 'rgb(140 255 0)' },
      '--dsw-alias-label-primary': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: 'rgb(242 242 242)' },
      '--dsw-alias-label-primary-bluish': { light: 'var(--dsw-static-blue-900)', dark: 'rgb(240 240 240)' },
      '--dsw-alias-label-primary-dimmed': { light: 'var(--dsw-static-neutral-bluish-950)', dark: 'rgb(220 220 220)' },
      '--dsw-alias-label-primary-foreground': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(3 6 14)' },
      '--dsw-alias-label-primary-inverted': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(14 14 14)' },
      '--dsw-alias-label-secondary': { light: 'var(--dsw-static-neutral-bluish-700)', dark: 'rgb(185 185 185)' },
      '--dsw-alias-label-tertiary': { light: 'var(--dsw-static-neutral-bluish-600)', dark: 'rgb(158 158 158)' },
      '--dsw-alias-label-caption': { light: 'var(--dsw-static-neutral-bluish-400)', dark: 'rgb(142 142 142)' },
      '--dsw-alias-label-dimmed': { light: 'var(--dsw-static-neutral-bluish-200)', dark: 'rgb(96 96 96)' },
      '--dsw-alias-label-on-color': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(255 255 255)' },
      '--dsw-alias-link': { light: 'var(--dsw-static-deepseek-500)', dark: 'rgb(168 255 92)' },
      '--dsw-alias-menu-icon': { light: 'var(--dsw-static-neutral-bluish-800)', dark: 'rgb(220 220 220)' },
      '--dsw-alias-brand-primary': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: 'rgb(140 255 0)' },
      '--dsw-alias-brand-primary-invert': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: 'rgb(10 10 10)' },
      '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: 'rgb(65, 118, 230)', dark: 'rgb(140 255 0)' },
      '--dsw-alias-brand-text': { light: 'var(--dsw-static-neutral-bluish-1000)', dark: 'rgb(242 242 242)' },
      '--dsw-alias-state-business-primary': { light: 'var(--dsw-static-deepseek-500)', dark: 'rgb(140 255 0)' },
      '--dsw-alias-state-business-tertiary': { light: 'var(--dsw-static-deepseek-100)', dark: 'rgb(70 128 0)' },
      '--dsw-alias-button-primary-hover': { light: 'var(--dsw-static-neutral-bluish-750)', dark: 'rgb(166 255 51)' },
      '--dsw-alias-button-primary-dimmed': { light: 'var(--dsw-static-neutral-bluish-100)', dark: 'rgb(50 70 12)' },
      '--dsw-alias-button-info-fill': { light: 'var(--dsw-static-deepseek-500)', dark: 'rgb(80 128 0)' },
      '--dsw-alias-button-info-hover': { light: 'var(--dsw-static-deepseek-400)', dark: 'rgb(60 96 0)' },
      '--dsw-alias-button-contrast-fill': { light: 'var(--dsw-static-neutral-bluish-700)', dark: 'rgb(242 242 242)' },
      '--dsw-alias-button-elevated-fill': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(42 42 42)' },
      '--dsw-alias-button-floating-fill': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(30 30 30)' },
      '--dsw-alias-button-floating-hover': { light: 'var(--dsw-static-neutral-bluish-75)', dark: 'rgb(40 40 40)' },
      '--dsw-alias-button-ghost-active-fill': { light: 'var(--dsw-static-neutral-bluish-100)', dark: 'rgb(140 255 0 / 12%)' },
      '--dsw-alias-button-ghost-active-hover': { light: 'var(--dsw-static-neutral-bluish-150)', dark: 'rgb(140 255 0 / 18%)' },
      '--dsw-alias-button-ghost-active-border': { light: 'var(--dsw-static-neutral-bluish-500)', dark: 'rgb(140 255 0 / 55%)' },
      '--dsw-alias-button-tool-bar-fill': { light: 'rgba(84, 85, 87, 0.5)', dark: 'rgb(70 70 70 / 50%)' },
      '--dsw-alias-button-tool-bar-fill-invisible': { light: 'rgba(31, 31, 31, 0.36)', dark: 'rgb(40 40 40 / 38%)' },
      '--dsw-alias-button-tool-bar-hover': { light: 'rgba(84, 85, 87, 0.6)', dark: 'rgb(84 84 84 / 60%)' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(38, 49, 72, 0.06)', dark: 'rgb(140 255 0 / 10%)' },
      '--dsw-alias-interactive-bg-active': { light: 'rgba(38, 49, 72, 0.1)', dark: 'rgb(140 255 0 / 16%)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: 'var(--dsw-static-neutral-bluish-75)', dark: 'rgb(35 35 35)' },
      '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(38, 49, 72, 0.14)', dark: 'rgb(140 255 0 / 26%)' },
      '--dsw-specific-sidebar-fill': { light: 'var(--dsw-static-neutral-bluish-50)', dark: 'transparent' },
      '--dsw-specific-sidebar-nav-item-active': { light: 'var(--dsw-static-neutral-bluish-100)', dark: 'rgb(140 255 0 / 14%)' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: 'var(--dsw-static-deepseek-100)', dark: 'rgb(140 255 0 / 20%)' },
      '--dsw-specific-input-major': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(18 18 18)' },
      '--dsw-specific-selector': { light: 'var(--dsw-static-neutral-bluish-60)', dark: 'rgb(28 28 28)' },
      '--dsw-specific-bubble': { light: 'var(--dsw-static-deepseek-50)', dark: 'rgb(149 236 105)' },
      '--dsw-specific-bubble-highlight': { light: 'var(--dsw-static-deepseek-200)', dark: 'rgb(126 217 87)' },
      '--dsw-specific-guide-hero': { light: 'var(--dsw-static-neutral-200)', dark: 'rgb(140 255 0)' },
      '--dsw-specific-login-input': { light: 'var(--dsw-static-neutral-bluish-50)', dark: 'rgb(18 18 18)' },
      '--dsw-alias-state-error-primary': { light: 'var(--dsw-static-red-600)', dark: 'rgb(242 90 90)' },
      '--dsw-alias-state-success-primary': { light: 'var(--dsw-static-green-500)', dark: 'rgb(74 222 128)' },
      '--dsw-alias-state-warn-primary': { light: 'var(--dsw-static-amber-500)', dark: 'rgb(245 185 66)' },
      '--dsw-alias-state-idle-primary': { light: 'var(--dsw-static-neutral-300)', dark: 'rgb(122 122 122)' },
      '--dsw-alias-markdown-code-block': { light: 'var(--dsw-static-neutral-bluish-50)', dark: 'rgb(10 10 10 / 97%)' },
      '--dsw-alias-markdown-code-block-banner': { light: 'var(--dsw-static-neutral-bluish-50)', dark: 'rgb(16 16 16 / 97%)' },
      '--dsw-alias-markdown-inline-code': { light: 'var(--dsw-static-neutral-50)', dark: 'rgb(140 255 0 / 12%)' },
      '--dsw-alias-markdown-placeholder': { light: 'var(--dsw-static-neutral-bluish-60)', dark: 'rgb(140 255 0 / 6%)' },
      '--dsw-alias-markdown-tag': { light: 'var(--dsw-static-neutral-bluish-75)', dark: 'rgb(140 255 0 / 10%)' },
      '--dsw-alias-markdown-citation': { light: 'var(--dsw-static-neutral-bluish-100)', dark: 'rgb(140 255 0 / 10%)' },
      '--dsw-alias-markdown-code-segment-selected': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(140 255 0 / 14%)' },
      '--dsw-alias-markdown-code-segment-unselected': { light: 'var(--dsw-static-neutral-bluish-75)', dark: 'rgb(140 255 0 / 6%)' },
      '--dsw-menu-surface-fill': { light: 'rgba(252, 253, 254, 0.7)', dark: 'rgb(22 22 22 / 72%)' },
      '--dsw-specific-menu': { light: 'var(--dsw-menu-surface-fill)', dark: 'rgb(22 22 22 / 97%)' },
      '--dsw-alias-menu-group-header-fill': { light: 'rgba(248, 249, 250, 0.94)', dark: 'rgb(18 18 18 / 96%)' },
      '--dsw-alias-toast-bg': { light: 'var(--dsw-static-neutral-bluish-800)', dark: 'rgb(28 28 28 / 98%)' },
      '--dsw-alias-toast-label': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(242 242 242)' },
      '--dsw-alias-toast-action': { light: 'var(--dsw-static-deepseek-400)', dark: 'rgb(140 255 0)' },
      '--dsw-alias-tooltip-bg': { light: 'var(--dsw-static-neutral-bluish-850)', dark: 'rgb(28 28 28 / 98%)' },
      '--dsw-alias-tooltip-label': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(242 242 242)' },
      '--dsw-alias-switch-thumb': { light: 'var(--dsw-static-neutral-bluish-00)', dark: 'rgb(232 232 232)' },
      '--dsw-alias-trajectory-accent': { light: 'var(--dsw-static-blue-500)', dark: 'rgb(140 255 0)' },
      '--dsw-alias-scrollbar-bg-l1': { light: 'var(--dsw-static-neutral-200)', dark: 'rgb(90 90 90 / 60%)' },
      '--dsw-alias-scrollbar-bg-l2': { light: 'var(--dsw-static-neutral-200)', dark: 'rgb(110 110 110 / 70%)' },
      '--dsw-alias-scrollbar-hover-l1': { light: 'var(--dsw-static-neutral-300)', dark: 'rgb(118 118 118 / 72%)' },
      '--dsw-alias-scrollbar-hover-l2': { light: 'var(--dsw-static-neutral-300)', dark: 'rgb(136 136 136 / 82%)' },
      '--dsw-alias-chart-messages': { light: 'var(--dsw-static-blue-450)', dark: 'rgb(140 255 0)' },
      '--dsw-alias-chart-system': { light: 'var(--dsw-static-neutral-bluish-400)', dark: 'rgb(154 154 154)' },
      '--dsw-alias-chart-tools': { light: 'var(--dsw-static-violet-400)', dark: 'rgb(45 212 191)' },
      '--dsw-alias-illustration-background': { light: 'var(--dsw-static-neutral-bluish-55)', dark: 'rgb(20 20 20)' },
      '--dsw-alias-illustration-backing': { light: 'var(--dsw-static-neutral-bluish-310)', dark: 'rgb(30 30 30)' },
      '--dsw-alias-illustration-surface': { light: 'var(--dsw-static-neutral-bluish-90)', dark: 'rgb(40 40 40)' },
      '--dsw-alias-illustration-detail': { light: 'var(--dsw-static-neutral-bluish-310)', dark: 'rgb(102 102 102)' },
    }
    // <<< TOKENS

    /**
     * Stops of the canvas ramp, in the same order as the CSS below. The composer
     * dock must carry exactly the colour the ramp has where the dock sits, so its
     * two edge colours are sampled from this table at paint time; a fixed colour
     * would leave a visible band, which is what "not one whole window" looks like.
     * For a 135° ramp over the viewport, the ramp position of a point is
     * `(x + y) / (viewportWidth + viewportHeight)`.
     */
    const STOPS = [
      [0, [13, 13, 13]],
      [0.24, [9, 9, 9]],
      [0.48, [5, 5, 5]],
      [0.72, [2, 2, 2]],
      [1, [0, 0, 0]],
    ]

    /**
     * Sample the canvas ramp.
     * @param fraction - ramp position from 0 (top left) to 1 (bottom right).
     * @returns a CSS colour.
     */
    function rampColor(fraction) {
      const t = Math.max(0, Math.min(1, fraction))
      for (let index = 1; index < STOPS.length; index += 1) {
        const [end, endColor] = STOPS[index]
        const [start, startColor] = STOPS[index - 1]
        if (t > end) continue
        const span = end - start
        const local = span === 0 ? 0 : (t - start) / span
        const channels = startColor.map((channel, channelIndex) => Math.round(
          channel + (endColor[channelIndex] - channel) * local,
        ))
        return `rgb(${channels.join(' ')})`
      }
      return 'rgb(1 2 4)'
    }

    const SEAT_SELECTOR = "[class*='composerSeat']"

    /**
     * The canvas gradient, the fallback dock colour, and the two transcript
     * masks. The dock is repainted from {@link rampColor} by the effect below so
     * it matches the ramp; the CSS colour is only the pre-paint fallback.
     */
    const STYLES = `
html:has(body[data-ds-dark-theme]) { background-color: #000000; }

body[data-ds-dark-theme] {
  background-color: #000000;
  background-image:
    radial-gradient(ellipse 60vw 75vh at 14% -18%, rgb(140 255 0 / 7%), transparent 55%),
    linear-gradient(
      135deg,
      #0d0d0d 0%,
      #090909 24%,
      #050505 48%,
      #020202 72%,
      #000000 100%
    );
  background-attachment: fixed;
  background-repeat: no-repeat;
  background-size: cover;
}

/* Sent messages become WeChat-style green bubbles: the fill comes from
   --dsw-specific-bubble (a token override), the shape and ink are overridden
   here because the host bubble hardcodes its radius through the shared scale and
   its text through --dsw-alias-label-primary, which is near-white in this theme.
   The muted tiers are retinted inside the bubble too: question cards and quotes
   draw their title and description with label-secondary/tertiary/caption, which
   would otherwise stay grey-white on green.
   Selection is the bubble's own data attribute, not a class fragment: the floating
   tooltip surface also carries a "_bubble_" class name, and matching that turned
   tooltip text near-black on its dark surface. */
body[data-ds-dark-theme] [data-message-bubble] {
  border-radius: 12px;
  color: rgb(10 20 0);
  --dsw-alias-label-secondary: rgb(15 61 31);
  --dsw-alias-label-tertiary: rgb(20 83 45);
  --dsw-alias-label-caption: rgb(27 94 32);
  --dsw-alias-label-quaternary: rgb(27 94 32);
  --dsw-alias-label-dimmed: rgb(27 94 32);
}

body[data-ds-dark-theme] [data-message-bubble] a {
  color: rgb(20 83 45);
  text-decoration-color: rgb(20 83 45 / 45%);
}

body[data-ds-dark-theme] [data-message-bubble] code:not(pre code) {
  background: rgb(10 20 0 / 12%);
  color: rgb(10 20 0);
}

/* The sidebar wordmark carries a small HARNESS badge: a 52x14 <rect rx="2"> with
   fill="currentColor" inside the brand SVG, drawn under "HARNESS" letter paths that
   already use the on-color ink token. A CSS fill overrides the presentation
   attribute, so the badge becomes neon while its letters stay dark (16:1). */
body[data-ds-dark-theme] [class*='brandName'] svg rect[width='52'] {
  fill: rgb(140 255 0);
}

/* Taller composer. The docked card rests at 98px: 8px top padding + the 36px
   draft floor + a 12px gap + the 42px toolbar row. Raising the draft floor to
   65px makes the card 127px, a 30% increase, and the hero's centered card
   follows the same floor. Content still grows the draft beyond it. */
body[data-ds-dark-theme] [class*='composerSeat'] [class*='_card'] [class*='_input'],
body[data-ds-dark-theme] [class*='_hero'] [class*='_input'] {
  min-height: 65px;
}

/* The preset label and the subagent count render in 22–28px boxes; the session
   title's glyphs sit about 1.3px lower, so the chips read high. Drop both chips
   by 1.25px. They are reached by their compiled class names (agent-preset label,
   subagent count trigger) because neither sits in the containers the header's
   own sheet names; those names change when DSH rebuilds. */
body[data-ds-dark-theme] [class*='dscfja_label'],
body[data-ds-dark-theme] [class*='rezYhW_trigger'] {
  position: relative;
  top: 1.25px;
}

/* Squarer corner scale: dialogs and panels keep a rounded edge but read as
   rectangles, not pills (the composer drops from 28px to 12px). Every component
   that uses a --dsw-radius-* token follows; only hardcoded radii in a few
   popovers stay as shipped. The sent-message bubble above pins its own 12px. */
body[data-ds-dark-theme] {
  --dsw-radius-xs: 2px;
  --dsw-radius-sm: 4px;
  --dsw-radius-md: 6px;
  --dsw-radius-lg: 8px;
  --dsw-radius-xl: 10px;
  --dsw-radius-panel: 12px;
}

body[data-ds-dark-theme] [data-phase='active'] [class*='composerSeat'],
body[data-ds-dark-theme] [data-content-phase='active'] [class*='composerSeat'] {
  background: #0a0a0a !important;
}

body[data-ds-dark-theme] [class*='compactionRow']:has([class*='compactionBody']) [class*='compactionButton'] {
  background: #101010 !important;
}

body[data-ds-dark-theme] [data-expanded] [data-open] [data-disclosure-header] {
  background: #101010 !important;
}

/* The composer draws its stroke through the elevation variable, and it has no
   focus state of its own. The frame is always on: a neon hairline, a ring, and
   two light bands chasing each other around the border — a conic gradient on the
   registered <angle> property, masked to a ring, with a flicker and a bloom.
   Focus thickens the ring and brightens the bands through the --dbe-* knobs
   instead of switching anything on. The animation is deliberately not suppressed
   by prefers-reduced-motion: this machine runs with Windows animation effects
   off, which reports the reduce state and would otherwise leave the frame static. */
@property --dbe-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

body[data-ds-dark-theme] [class*='composerSeat'] [class*='_card'] {
  --dbe-band: 1px;
  --dbe-inset: -1px;
  --dbe-ring-alpha: 30%;
  --dbe-glow: 14px;
  --dbe-glow-alpha: 10%;
  --dbe-sweep-alpha: 0.6;
  --dbe-sweep-glow: 4px;
  --dsw-elevation-stroke-color: rgb(140 255 0 / 55%);
  box-shadow:
    var(--dsw-elevation-soft),
    0 0 0 var(--dbe-band) rgb(140 255 0 / var(--dbe-ring-alpha)),
    0 0 var(--dbe-glow) rgb(140 255 0 / var(--dbe-glow-alpha));
}

body[data-ds-dark-theme] [class*='composerSeat'] [class*='_card']:focus-within {
  --dbe-band: 2px;
  --dbe-inset: -2px;
  --dbe-ring-alpha: 45%;
  --dbe-glow: 26px;
  --dbe-glow-alpha: 22%;
  --dbe-sweep-alpha: 1;
  --dbe-sweep-glow: 7px;
  --dsw-elevation-stroke-color: rgb(140 255 0 / 85%);
}

body[data-ds-dark-theme] [class*='composerSeat'] [class*='_card']::before {
  content: '';
  position: absolute;
  inset: var(--dbe-inset);
  padding: var(--dbe-band);
  border-radius: calc(var(--dsw-radius-panel) + var(--dbe-band));
  background: conic-gradient(
    from var(--dbe-angle),
    rgb(140 255 0 / 0%) 0deg,
    rgb(140 255 0 / 0%) 36deg,
    rgb(140 255 0 / 90%) 58deg,
    rgb(232 255 208 / 100%) 68deg,
    rgb(140 255 0 / 90%) 78deg,
    rgb(140 255 0 / 0%) 100deg,
    rgb(140 255 0 / 0%) 180deg,
    rgb(140 255 0 / 90%) 202deg,
    rgb(232 255 208 / 100%) 212deg,
    rgb(140 255 0 / 90%) 222deg,
    rgb(140 255 0 / 0%) 244deg,
    rgb(140 255 0 / 0%) 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  filter: opacity(var(--dbe-sweep-alpha)) drop-shadow(0 0 var(--dbe-sweep-glow) rgb(140 255 0 / 70%));
  pointer-events: none;
  animation: dbe-sweep 1.8s linear infinite, dbe-flicker 3.4s steps(1, end) infinite;
}

@keyframes dbe-sweep {
  to { --dbe-angle: 360deg; }
}

/* Irregular steps, the way an arc stutters rather than pulses evenly. */
@keyframes dbe-flicker {
  0%, 6% { opacity: 1; }
  7% { opacity: 0.35; }
  9% { opacity: 1; }
  31% { opacity: 0.55; }
  33% { opacity: 1; }
  58% { opacity: 1; }
  60% { opacity: 0.45; }
  63% { opacity: 1; }
  82% { opacity: 0.7; }
  85%, 100% { opacity: 1; }
}
`

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => {
          const disposeTokens = ctx.theme.overrideTokens(SOURCE, TOKENS)
          const style = document.createElement('style')
          style.setAttribute('data-dsh-theme', 'neon-black')
          style.textContent = STYLES
          document.head.append(style)

          const painted = new Set()
          let timer = 0
          let frame = 0

          /** Remove the inline dock colours, restoring the stock seat. */
          const clearPainted = () => {
            for (const seat of painted) {
              seat.style.removeProperty('background-image')
              seat.style.removeProperty('background-color')
            }
            painted.clear()
          }

          /**
           * Repaint every composer seat with the ramp colour at its own position,
           * so the opaque dock is invisible against the canvas instead of reading
           * as a lighter band. Light mode keeps the stock seat.
           */
          const paint = () => {
            if (!document.body.hasAttribute('data-ds-dark-theme')) {
              clearPainted()
              return
            }
            const viewport = window.innerWidth + window.innerHeight
            if (viewport <= 0) return
            const seats = document.querySelectorAll(SEAT_SELECTOR)
            if (seats.length === 0) {
              clearPainted()
              return
            }
            for (const seat of seats) {
              const rect = seat.getBoundingClientRect()
              if (rect.width === 0 || rect.height === 0) continue
              const left = rampColor((rect.left + rect.top) / viewport)
              const right = rampColor((rect.right + rect.top) / viewport)
              seat.style.setProperty(
                'background-image',
                `linear-gradient(90deg, ${left} 0%, ${right} 100%)`,
                'important',
              )
              seat.style.setProperty('background-color', left, 'important')
              painted.add(seat)
            }
            for (const seat of [...painted]) {
              if (!seat.isConnected) painted.delete(seat)
            }
          }

          /** Coalesce DOM and resize churn into one paint per animation frame. */
          const schedule = () => {
            if (timer !== 0) return
            timer = window.setTimeout(() => {
              timer = 0
              if (frame !== 0) return
              frame = window.requestAnimationFrame(() => {
                frame = 0
                paint()
              })
            }, 120)
          }

          const observer = new MutationObserver(schedule)
          observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['data-ds-dark-theme'],
          })
          window.addEventListener('resize', schedule)
          paint()

          return () => {
            observer.disconnect()
            window.removeEventListener('resize', schedule)
            if (timer !== 0) window.clearTimeout(timer)
            if (frame !== 0) window.cancelAnimationFrame(frame)
            clearPainted()
            style.remove()
            disposeTokens()
          }
        }, 'deep blue theme: palette and canvas')
      },
    }
  },
})
