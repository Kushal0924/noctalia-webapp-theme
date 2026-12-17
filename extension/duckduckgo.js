// DuckDuckGo pack for the Noctalia web-app theming engine.
//
// DuckDuckGo ships two designs on the same origin:
//   - the homepage/search app (duckduckgo.com), themed through the --ds-*
//     semantic token set with .theme-light / .theme-dark on <html>;
//   - the SERP (duckduckgo.com/?q=...), which still carries legacy
//     --sds-color-* and --theme-col-* tokens plus .set-theme--dark /
//     .dark-bg class branches.
//
// Both are driven from the same active Noctalia palette: the engine's
// !important variable sheet beats DuckDuckGo's inline light/dark token blocks
// (and per-motif overrides), while apply() pins the polarity classes so
// selector-level branches (logos, header/search chrome, dark-bg icons) track
// Noctalia light/dark switches too.

function ddgCore(theme, s) {
  const isDark = s.isDark;
  const dir = s.dir;
  const bg = s.bg;
  const fg = s.fg;
  const accent = s.accent;
  const pal = theme.colors || {};

  const status = statusPalette(pal, {
    danger: "#D83544",
    success: "#38B26A",
    attention: "#FAB341",
    done: "#876ECB",
  });
  const danger = status.danger;
  const success = status.success;
  const attention = status.attention;
  const done = status.done;

  // DDG's neutral ramps: dark themes step lighter above the page, light themes
  // use a slightly darker chrome/primary and a near-white card/tertiary.
  const backdrop = isDark ? shade(bg, -0.045) : shade(bg, 0.04);
  const primarySurface = isDark ? bg : shade(bg, -0.04);
  const secondarySurface = isDark ? shade(bg, 0.035) : shade(bg, -0.02);
  const tertiarySurface = isDark ? shade(bg, 0.06) : shade(bg, 0.05);
  const raisedSurface = isDark ? shade(bg, 0.10) : shade(bg, 0.075);
  const inputBg = isDark ? shade(bg, 0.11) : shade(bg, 0.08);
  const headerBg = s.chromeBg || primarySurface;

  const muted = s.sidebarMuted;
  const faint = withAlpha(fg, isDark ? 0.48 : 0.42);
  const onAccent = inkOn(accent, [bg, fg]);
  const accentSecondary = shade(accent, -0.07);
  const accentTertiary = shade(accent, -0.14);
  const accentQuaternary = shade(accent, -0.22);
  const accentHover = isDark ? mix(accent, fg, 0.18) : shade(accent, -0.06);
  const accentActive = isDark ? mix(accent, fg, 0.28) : shade(accent, -0.12);
  const accentGlow = withAlpha(accent, 0.2);
  const accentGlowSecondary = withAlpha(accent, 0.12);

  const altPrimary = mix(bg, accent, isDark ? 0.35 : 0.16);
  const altSecondary = mix(bg, accent, isDark ? 0.5 : 0.28);
  const altTertiary = mix(bg, accent, isDark ? 0.65 : 0.42);
  const altInk = inkOn(altPrimary, [fg, bg]);
  const altTextPrimary = isDark ? mix(accent, fg, 0.35) : shade(accent, -0.12);
  const altTextSecondary = isDark ? mix(accent, fg, 0.2) : shade(accent, -0.2);
  const altTextTertiary = isDark ? accent : shade(accent, -0.26);

  const linkVisited = done;
  const linkPrimaryInverse = mix(accent, fg, 0.35);
  const linkVisitedInverse = mix(done, fg, 0.25);

  const dangerText = isDark ? mix(danger, fg, 0.22) : shade(danger, -0.08);
  const dangerSecondaryText = isDark ? danger : shade(danger, -0.15);
  const dangerTertiaryText = shade(danger, -0.22);
  const dangerContent = inkOn(danger, [bg, fg]);
  const successText = isDark ? mix(success, fg, 0.22) : shade(success, -0.08);

  const controlPrimaryBg = withAlpha(fg, isDark ? 0.12 : 0.06);
  const controlSecondaryBg = withAlpha(fg, isDark ? 0.18 : 0.09);
  const controlTertiaryBg = withAlpha(fg, isDark ? 0.24 : 0.12);
  const raisedSecondary = mix(raisedSurface, fg, 0.06);
  const raisedTertiary = mix(raisedSurface, fg, 0.14);

  const border1 = withAlpha(fg, 0.12);
  const border2 = withAlpha(fg, 0.12);
  const border3 = withAlpha(fg, 0.09);
  const goldGlow = withAlpha(attention, 0.25);

  return {
    isDark, dir, bg, fg, accent, danger, success, attention, done,
    backdrop, primarySurface, secondarySurface, tertiarySurface, raisedSurface,
    inputBg, headerBg, muted, faint, onAccent, accentSecondary, accentTertiary,
    accentQuaternary, accentHover, accentActive, accentGlow, accentGlowSecondary,
    altPrimary, altSecondary, altTertiary, altInk, altTextPrimary,
    altTextSecondary, altTextTertiary, linkVisited, linkPrimaryInverse,
    linkVisitedInverse, dangerText, dangerSecondaryText, dangerTertiaryText,
    dangerContent, successText, controlPrimaryBg, controlSecondaryBg,
    controlTertiaryBg, raisedSecondary, raisedTertiary, border1, border2,
    border3, goldGlow,
  };
}

function ddgPackVars(theme, s) {
  const core = ddgCore(theme, s);
  const {
    isDark, dir, bg, fg, accent, danger, success, attention,
    backdrop, primarySurface, secondarySurface, tertiarySurface, raisedSurface,
    inputBg, headerBg, muted, faint, onAccent, accentSecondary, accentTertiary,
    accentQuaternary, accentGlow, accentGlowSecondary, altPrimary, altSecondary,
    altTertiary, altInk, altTextPrimary, altTextSecondary, altTextTertiary,
    linkVisited, linkPrimaryInverse, linkVisitedInverse, dangerText,
    dangerSecondaryText, dangerTertiaryText, dangerContent, successText,
    controlPrimaryBg, controlSecondaryBg, controlTertiaryBg, raisedSecondary,
    raisedTertiary, border1, border2, border3, goldGlow,
  } = core;

  const vars = {
    // ---- semantic --ds-* tokens (homepage/search app + new SERP) ----
    "--ds-surface-backdrop": backdrop,
    "--ds-surface-canvas": bg,
    "--ds-surface-primary": primarySurface,
    "--ds-surface-secondary": secondarySurface,
    "--ds-surface-tertiary": tertiarySurface,
    "--ds-surface-contrast": fg,
    "--ds-surface-decoration-primary": withAlpha(fg, 0.06),
    "--ds-surface-decoration-secondary": withAlpha(fg, 0.12),
    "--ds-surface-decoration-tertiary": withAlpha(fg, 0.24),

    "--ds-container-primary-background-color": withAlpha(fg, 0.03),
    "--ds-container-secondary-background-color": withAlpha(fg, 0.06),
    "--ds-container-tertiary-background-color": withAlpha(fg, 0.09),
    "--ds-container-primary-border-color": withAlpha(fg, 0.06),
    "--ds-container-secondary-border-color": withAlpha(fg, 0.09),
    "--ds-container-tertiary-border-color": withAlpha(fg, 0.12),

    "--ds-text-primary": fg,
    "--ds-text-secondary": muted,
    "--ds-text-tertiary": faint,
    "--ds-icons-primary": fg,
    "--ds-icons-secondary": withAlpha(fg, 0.6),
    "--ds-icons-tertiary": faint,

    "--ds-accent-primary": accent,
    "--ds-accent-secondary": accentSecondary,
    "--ds-accent-tertiary": accentTertiary,
    "--ds-accent-quaternary": accentQuaternary,
    "--ds-accent-glow-primary": accentGlow,
    "--ds-accent-glow-secondary": accentGlowSecondary,
    "--ds-accent-primary-text-color": accent,
    "--ds-accent-secondary-text-color": accentSecondary,
    "--ds-accent-tertiary-text-color": accentTertiary,
    "--ds-accent-primary-content-color": onAccent,
    "--ds-accent-secondary-content-color": withAlpha(onAccent, 0.72),
    "--ds-accent-tertiary-content-color": withAlpha(onAccent, 0.48),
    "--ds-accent-primary-inverse": linkPrimaryInverse,
    "--ds-accent-secondary-inverse": mix(accentSecondary, fg, 0.35),

    "--ds-accent-alt-primary": altPrimary,
    "--ds-accent-alt-secondary": altSecondary,
    "--ds-accent-alt-tertiary": altTertiary,
    "--ds-accent-alt-glow-primary": withAlpha(accent, 0.2),
    "--ds-accent-alt-glow-secondary": withAlpha(accent, 0.12),
    "--ds-accent-alt-primary-text-color": altTextPrimary,
    "--ds-accent-alt-secondary-text-color": altTextSecondary,
    "--ds-accent-alt-tertiary-text-color": altTextTertiary,
    "--ds-accent-alt-primary-content-color": altInk,
    "--ds-accent-alt-secondary-content-color": withAlpha(altInk, 0.72),
    "--ds-accent-alt-tertiary-content-color": withAlpha(altInk, 0.48),

    "--ds-control-primary-background-color": controlPrimaryBg,
    "--ds-control-secondary-background-color": controlSecondaryBg,
    "--ds-control-tertiary-background-color": controlTertiaryBg,
    "--ds-control-primary-border-color": withAlpha(fg, isDark ? 0.36 : 0.3),
    "--ds-control-secondary-border-color": withAlpha(fg, 0.48),
    "--ds-control-tertiary-border-color": withAlpha(fg, 0.6),
    "--ds-control-quaternary-border-color": withAlpha(fg, 0.72),
    "--ds-control-subtle-primary-border-color": withAlpha(fg, 0.12),
    "--ds-control-subtle-secondary-border-color": withAlpha(fg, 0.18),
    "--ds-control-subtle-tertiary-border-color": withAlpha(fg, 0.36),
    "--ds-control-raised-primary-background-color": raisedSurface,
    "--ds-control-raised-secondary-background-color": raisedSecondary,
    "--ds-control-raised-tertiary-background-color": raisedTertiary,
    "--ds-control-raised-backdrop": withAlpha(fg, 0.12),
    "--ds-input-primary-background-color": inputBg,

    "--ds-highlight-primary": withAlpha(fg, isDark ? 0.12 : 0.06),
    "--ds-tone-brighten-primary": withAlpha("#ffffff", isDark ? 0.06 : 0.3),
    "--ds-tone-brighten-secondary": withAlpha("#ffffff", isDark ? 0.12 : 0.55),
    "--ds-tone-darken-primary": withAlpha("#000000", isDark ? 0.12 : 0.04),
    "--ds-shadow-primary-color": withAlpha("#000000", isDark ? 0.24 : 0.08),
    "--ds-shadow-secondary-color": withAlpha("#000000", isDark ? 0.32 : 0.12),
    "--ds-shadow-tertiary-color": withAlpha("#000000", isDark ? 0.4 : 0.18),

    "--ds-destructive-primary": danger,
    "--ds-destructive-secondary": shade(danger, -0.08),
    "--ds-destructive-tertiary": shade(danger, -0.16),
    "--ds-destructive-glow-primary": withAlpha(danger, 0.2),
    "--ds-destructive-glow-secondary": withAlpha(danger, 0.12),
    "--ds-destructive-primary-text-color": dangerText,
    "--ds-destructive-secondary-text-color": dangerSecondaryText,
    "--ds-destructive-tertiary-text-color": dangerTertiaryText,
    "--ds-destructive-primary-content-color": dangerContent,
    "--ds-destructive-secondary-content-color": withAlpha(dangerContent, 0.9),
    "--ds-destructive-tertiary-content-color": withAlpha(dangerContent, 0.6),

    "--ds-status-green": success,
    "--ds-status-green-text": successText,
    "--ds-status-yellow": attention,
    "--ds-status-red": danger,
    "--ds-status-gray": mix(bg, fg, 0.5),

    "--ds-link-primary": accent,
    "--ds-link-primary-visited": linkVisited,
    "--ds-link-primary-inverse": linkPrimaryInverse,
    "--ds-link-primary-visited-inverse": linkVisitedInverse,
    "--ds-link-secondary": muted,
    "--ds-link-secondary-hover": fg,
    "--ds-link-header": accent,

    // ---- legacy --sds-color-* tokens still read by SERP components ----
    "--sds-color-background-01": bg,
    "--sds-color-background-02": secondarySurface,
    "--sds-color-background-03": tertiarySurface,
    "--sds-color-background-container-01": tertiarySurface,
    "--sds-color-background-container-02": secondarySurface,
    "--sds-color-background-container-pre": withAlpha(fg, 0.03),
    "--sds-color-background-utility": controlPrimaryBg,
    "--sds-color-background-utility-state-01": controlSecondaryBg,
    "--sds-color-background-utility-state-02": controlTertiaryBg,
    "--sds-color-background-utility-alt": controlSecondaryBg,
    "--sds-color-background-utility-alt-state-01": controlSecondaryBg,
    "--sds-color-background-utility-alt-state-02": controlTertiaryBg,
    "--sds-color-background-semi": withAlpha("#000000", isDark ? 0.6 : 0.45),
    "--sds-color-background-semi-state-01": withAlpha("#000000", isDark ? 0.72 : 0.55),
    "--sds-color-background-semi-state-02": withAlpha("#000000", isDark ? 0.84 : 0.65),
    "--sds-color-background-inverse": fg,
    "--sds-color-background-disabled": withAlpha(fg, isDark ? 0.09 : 0.06),
    "--sds-color-background-accent-01": accent,
    "--sds-color-background-accent-01-state-01": accentSecondary,
    "--sds-color-background-accent-01-state-02": accentTertiary,
    "--sds-color-background-accent-01-transparency-01": withAlpha(accent, 0.4),
    "--sds-color-background-accent-01-transparency-02": withAlpha(accent, 0.8),
    "--sds-color-background-accent-01-alt": altPrimary,
    "--sds-color-background-accent-01-alt-state-01": altSecondary,
    "--sds-color-background-accent-01-alt-state-02": altTertiary,
    "--sds-color-background-accent-02": fg,
    "--sds-color-background-positive": success,
    "--sds-color-background-destructive": danger,
    "--sds-color-background-destructive-state-01": shade(danger, -0.07),
    "--sds-color-background-destructive-state-02": shade(danger, -0.14),
    "--sds-color-background-support-accent-state-01": withAlpha(accent, 0.4),
    "--sds-color-background-support-accent-state-02": withAlpha(accent, 0.8),
    "--sds-color-background-support-utility-state-01": controlPrimaryBg,
    "--sds-color-background-support-utility-state-02": controlSecondaryBg,
    "--sds-color-background-support-destructive-state-01": withAlpha(danger, 0.12),
    "--sds-color-background-support-destructive-state-02": withAlpha(danger, 0.25),
    "--sds-color-background-backdrop": withAlpha("#000000", 0.4),
    "--sds-color-background-light": tertiarySurface,
    "--sds-color-background-dark": backdrop,

    "--sds-color-text-01": fg,
    "--sds-color-text-02": withAlpha(fg, 0.82),
    "--sds-color-text-03": muted,
    "--sds-color-text-04": faint,
    "--sds-color-text-disabled": withAlpha(fg, 0.36),
    "--sds-color-text-on-color": onAccent,
    "--sds-color-text-on-dark-01": inkOn(backdrop, [fg, "#ffffff", "#000000"]),
    "--sds-color-text-on-dark-02": inkOn(backdrop, [muted, fg, "#ffffff", "#000000"]),
    "--sds-color-text-link-01": accent,
    "--sds-color-text-link-01-visited": linkVisited,
    "--sds-color-text-link-02": muted,
    "--sds-color-text-link-02-hover": fg,
    "--sds-color-text-accent-01": accent,
    "--sds-color-text-accent-01-state-01": accentSecondary,
    "--sds-color-text-accent-01-state-02": accentTertiary,
    "--sds-color-text-accent-01-alt": accentTertiary,
    "--sds-color-text-accent-02": fg,
    "--sds-color-text-utility": withAlpha(fg, 0.84),
    "--sds-color-text-success": successText,
    "--sds-color-text-destructive": dangerText,

    "--sds-color-border-01": border1,
    "--sds-color-border-02": border2,
    "--sds-color-border-03": border3,
    "--sds-color-border-disabled": withAlpha(fg, 0.12),
    "--sds-color-border-accent-01": accent,
    "--sds-color-border-accent-01-state-01": withAlpha(accent, 0.2),
    "--sds-color-border-inner-divider": withAlpha(fg, 0.12),
    "--sds-color-border-utility": withAlpha(fg, 0.12),
    "--sds-color-border-utility-state-01": withAlpha(fg, 0.18),
    "--sds-color-border-utility-state-02": withAlpha(fg, 0.24),
    "--sds-color-border-destructive": danger,

    // Blue / purple / status palette entries used directly by older SERP CSS.
    "--sds-color-palette-blue-hyperlink": accent,
    "--sds-color-palette-purple-hyperlink": linkVisited,
    "--sds-color-palette-blue-0": altPrimary,
    "--sds-color-palette-blue-10": altSecondary,
    "--sds-color-palette-blue-20": altTertiary,
    "--sds-color-palette-blue-30": accentTertiary,
    "--sds-color-palette-blue-40": accentSecondary,
    "--sds-color-palette-blue-50": accent,
    "--sds-color-palette-blue-60": accentSecondary,
    "--sds-color-palette-blue-70": accentTertiary,
    "--sds-color-palette-blue-80": accentQuaternary,
    "--sds-color-palette-blue-0-transparency-01": withAlpha(accent, 0.4),
    "--sds-color-palette-blue-0-transparency-02": withAlpha(accent, 0.8),
    "--sds-color-palette-blue-30-transparency-01": withAlpha(accent, 0.15),
    "--sds-color-palette-blue-30-transparency-02": withAlpha(accent, 0.3),
    "--sds-color-palette-blue-30-transparency-04": withAlpha(accent, 0.2),
    "--sds-color-palette-blue-50-transparency-02": withAlpha(accent, 0.2),
    "--sds-color-palette-blue-shade-40": withAlpha(accent, 0.4),
    "--sds-color-palette-blue-shade-80": withAlpha(accent, 0.8),
    "--sds-color-palette-blue-tint-15": withAlpha(accent, 0.15),
    "--sds-color-palette-blue-tint-30": withAlpha(accent, 0.3),
    "--sds-color-palette-purple-0": altPrimary,
    "--sds-color-palette-purple-10": altSecondary,
    "--sds-color-palette-purple-20": altTertiary,
    "--sds-color-palette-purple-30": mix(linkVisited, fg, 0.2),
    "--sds-color-palette-purple-50": linkVisited,
    "--sds-color-palette-purple-100": shade(linkVisited, -0.25),
    "--sds-color-palette-red-10": mix(bg, danger, 0.18),
    "--sds-color-palette-red-20": mix(bg, danger, 0.35),
    "--sds-color-palette-red-30": mix(bg, danger, 0.6),
    "--sds-color-palette-red-40": mix(bg, danger, 0.8),
    "--sds-color-palette-red-50": danger,
    "--sds-color-palette-red-60": shade(danger, -0.08),
    "--sds-color-palette-red-70": shade(danger, -0.15),
    "--sds-color-palette-red-80": shade(danger, -0.22),
    "--sds-color-palette-red-alert-20": mix(bg, danger, 0.45),
    "--sds-color-palette-red-alert-30": mix(bg, danger, 0.65),
    "--sds-color-palette-red-alert-40": mix(bg, danger, 0.82),
    "--sds-color-palette-red-alert-50": danger,
    "--sds-color-palette-red-alert-60": shade(danger, -0.08),
    "--sds-color-palette-red-alert-70": shade(danger, -0.16),
    "--sds-color-palette-red-shade-10": withAlpha(danger, 0.1),
    "--sds-color-palette-red-shade-25": withAlpha(danger, 0.25),
    "--sds-color-palette-red-tint-15": withAlpha(danger, 0.15),
    "--sds-color-palette-red-tint-30": withAlpha(danger, 0.3),
    "--sds-color-palette-green-30": mix(bg, success, 0.45),
    "--sds-color-palette-green-40": mix(bg, success, 0.7),
    "--sds-color-palette-green-50": success,
    "--sds-color-palette-green-60": shade(success, -0.08),
    "--sds-color-palette-green-70": shade(success, -0.16),
    "--sds-color-palette-green-80": shade(success, -0.24),
    "--sds-color-palette-green-alert-50": success,
    "--sds-color-palette-yellow-0": mix(bg, attention, 0.1),
    "--sds-color-palette-yellow-20": mix(bg, attention, 0.25),
    "--sds-color-palette-yellow-50": attention,
    "--sds-color-palette-yellow-60": mix(attention, bg, 0.15),
    "--sds-color-palette-yellow-70": mix(attention, bg, 0.3),
    "--sds-color-palette-yellow-80": mix(attention, bg, 0.45),
    "--sds-color-palette-shade-01": withAlpha("#000000", 0.01),
    "--sds-color-palette-shade-03": withAlpha("#000000", 0.03),
    "--sds-color-palette-shade-06": withAlpha("#000000", 0.06),
    "--sds-color-palette-shade-09": withAlpha("#000000", 0.09),
    "--sds-color-palette-shade-12": withAlpha("#000000", 0.12),
    "--sds-color-palette-shade-18": withAlpha("#000000", 0.18),
    "--sds-color-palette-shade-24": withAlpha("#000000", 0.24),
    "--sds-color-palette-shade-30": withAlpha("#000000", 0.3),
    "--sds-color-palette-shade-36": withAlpha("#000000", 0.36),
    "--sds-color-palette-shade-54": withAlpha("#000000", 0.54),
    "--sds-color-palette-shade-60": withAlpha("#000000", 0.6),
    "--sds-color-palette-shade-72": withAlpha("#000000", 0.72),
    "--sds-color-palette-shade-78": withAlpha("#000000", 0.78),
    "--sds-color-palette-shade-84": withAlpha("#000000", 0.84),
    "--sds-color-palette-shade-90": withAlpha("#000000", 0.9),
    "--sds-color-palette-shade-96": withAlpha("#000000", 0.96),
    "--sds-color-palette-tint-03": withAlpha("#ffffff", 0.03),
    "--sds-color-palette-tint-06": withAlpha("#ffffff", 0.06),
    "--sds-color-palette-tint-09": withAlpha("#ffffff", 0.09),
    "--sds-color-palette-tint-12": withAlpha("#ffffff", 0.12),
    "--sds-color-palette-tint-18": withAlpha("#ffffff", 0.18),
    "--sds-color-palette-tint-24": withAlpha("#ffffff", 0.24),
    "--sds-color-palette-tint-30": withAlpha("#ffffff", 0.3),
    "--sds-color-palette-tint-36": withAlpha("#ffffff", 0.36),
    "--sds-color-palette-tint-72": withAlpha("#ffffff", 0.72),
    "--sds-color-palette-tint-78": withAlpha("#ffffff", 0.78),
    "--sds-color-palette-tint-84": withAlpha("#ffffff", 0.84),
    "--sds-color-palette-tint-90": withAlpha("#ffffff", 0.9),
    "--sds-color-palette-tint-96": withAlpha("#ffffff", 0.96),
    "--sds-color-palette-black": isDark ? bg : "#000000",
    "--sds-color-palette-white": isDark ? fg : "#ffffff",
    "--sds-color-palette-transparent": "transparent",
    "--sds-color-palette-gray-100": fg,
    "--sds-color-palette-gray-95": mix(fg, bg, 0.1),
    "--sds-color-palette-gray-90": mix(fg, bg, 0.18),
    "--sds-color-palette-gray-85": mix(fg, bg, 0.28),
    "--sds-color-palette-gray-80": mix(fg, bg, 0.4),
    "--sds-color-palette-gray-70": muted,
    "--sds-color-palette-gray-60": mix(fg, bg, 0.65),
    "--sds-color-palette-gray-50": mix(fg, bg, 0.75),
    "--sds-color-palette-gray-40": mix(fg, bg, 0.84),
    "--sds-color-palette-gray-30": secondarySurface,
    "--sds-color-palette-gray-25": shade(bg, dir * 0.04),
    "--sds-color-palette-gray-20": secondarySurface,
    "--sds-color-palette-gray-10": secondarySurface,
    "--sds-color-palette-gray-0": bg,

    // ---- Duck.ai tokens (homepage chat surfaces/buttons) ----
    "--duckai-color-blue-container": altPrimary,
    "--duckai-color-zone-blue-light": altPrimary,
    "--duckai-color-zone-blue-accent-light": withAlpha(accent, 0.7),
    "--duckai-color-zone-blue-dark": altSecondary,
    "--duckai-color-zone-blue-accent-dark": withAlpha(accent, 0.7),
    "--duckai-color-transparent": "transparent",
    "--duckai-color-limit-10": mix(bg, attention, 0.25),
    "--duckai-color-limit-90": attention,
    "--duckai-box-shadow-scroll-top-light": `0px 1px 12px ${withAlpha("#000000", 0.08)}`,
    "--duckai-box-shadow-scroll-top-dark": `0px 1px 12px 0px ${withAlpha(bg, 0.7)}`,
    "--duckai-box-shadow-scroll-bottom-light": `0px -1px 12px ${withAlpha("#000000", 0.08)}`,
    "--duckai-box-shadow-scroll-bottom-dark": `0px -1px 12px 0px ${withAlpha(bg, 0.7)}`,
    "--duckai-color-anchor-sleep": withAlpha(fg, 0.36),
    "--duckai-color-border-05": withAlpha(fg, 0.09),
    "--duckai-color-layer4": withAlpha(fg, 0.06),
    "--duckai-color-fill-neutral": withAlpha(fg, 0.06),
    "--duckai-color-container-cream": tertiarySurface,
    "--duckai-color-drop-zone-bg": altPrimary,
    "--duckai-color-drop-zone-border": withAlpha(accent, 0.7),
    "--duckai-color-image-generation-shimmer": withAlpha(fg, 0.09),
    "--duckai-box-shadow-scroll-top": `0px 1px 12px ${withAlpha("#000000", isDark ? 0.3 : 0.08)}`,
    "--duckai-box-shadow-scroll-bottom": `0px -1px 12px ${withAlpha("#000000", isDark ? 0.3 : 0.08)}`,
    "--duckai-color-background-input-disabled-mobile": withAlpha(fg, 0.03),
    "--duckai-color-model-icon": muted,
    "--duckai-color-model-icon-active": fg,
    "--duckai-color-upsell-yellow": mix(bg, attention, 0.25),
    "--duckai-color-promo-card-bg-mobile-active": withAlpha(fg, 0.09),
    "--duckai-color-promo-card-border": withAlpha(fg, 0.09),
    "--duckai-color-attachment-bg": tertiarySurface,

    // ---- assorted --theme-* tokens used around Duck.ai/home ----
    "--theme-assist-bg-chat-system": altPrimary,
    "--theme-assist-button-border-color": withAlpha(accent, 0.5),
    "--theme-assist-bg-opt-in": altPrimary,
    "--theme-assist-bg-opt-in-border": withAlpha(accent, 0.8),
    "--theme-assist-gradient-stop": bg,
    "--theme-assist-btn-bg": tertiarySurface,
    "--theme-assist-bg-icon": tertiarySurface,
    "--theme-assist-txt-link": accent,
    "--theme-assist-txt-link-hover": accentSecondary,
    "--theme-assist-txt-link-active": accentTertiary,
    "--theme-assist-error-bg": withAlpha(danger, 0.2),
    "--theme-assist-error-border": withAlpha(fg, 0.06),
    "--theme-assist-button-background": tertiarySurface,
    "--theme-assist-button-border": `linear-gradient(91deg, ${altPrimary} 0%, ${altTertiary} 49.04%, ${danger} 100%)`,
    "--theme-assist-tab-background": accent,
    "--theme-assist-button-text": accent,
    "--theme-assist-border-glow": `conic-gradient(${altSecondary}, ${altTertiary}, ${withAlpha(danger, 0.7)}, ${altSecondary})`,
    "--theme-assist-button-selected-background": accentGlow,
    "--theme-bg-home": bg,
    "--theme-bg-home-canvas": bg,
    "--theme-bg-home-custom": bg,
    "--theme-text-home": fg,
    "--theme-text-home-custom": fg,
    "--theme-text-bg": fg,
    "--theme-sidemenu-bg": headerBg,
    "--theme-sidemenu-promo-border": withAlpha(fg, 0.12),
    "--theme-sidemenu-close": fg,
    "--theme-sidemenu-close--hover": accent,
    "--theme-accordion-text": fg,
    "--theme-button-ghost-bg--hover": withAlpha(fg, 0.06),
    "--result-item-bg": bg,
    "--result-item-bg-transparent": withAlpha(bg, 0),
  };

  // ---- legacy --theme-col-* tokens (SERP) ----
  const header=headerBg, card=tertiarySurface, raised=raisedSurface;
  Object.assign(vars, {
    "--theme-col-bg-page": bg,
    "--theme-col-bg-page-transparent": withAlpha(bg, 0),
    "--theme-col-bg-page-alt-1": secondarySurface,
    "--theme-col-bg-page-alt-2": bg,
    "--theme-col-bg-page-alt-3": bg,
    "--theme-col-bg-ui": card,
    "--theme-col-bg-ui-transparent": withAlpha(card, 0),
    "--theme-col-bg-ui-active": raised,
    "--theme-col-bg-header": header,
    "--theme-col-bg-header-transparent": withAlpha(header, 0),
    "--theme-col-bg-header-modal": card,
    "--theme-col-header-divider": withAlpha(fg, 0.1),
    "--theme-col-bg-search": raised,
    "--theme-col-txt-search-input": fg,
    "--theme-col-txt-search-button": withAlpha(fg, 0.45),
    "--theme-col-bg-search-bar-separator": withAlpha(fg, 0.15),
    "--theme-col-metabar-bg": card,
    "--theme-col-metabar-transparent": withAlpha(card, 0),
    "--theme-col-bg-card": card,
    "--theme-col-bg-card-header": secondarySurface,
    "--theme-col-bg-result-item-divider": withAlpha(fg, 0.08),
    "--theme-col-bg-ext-dropdown": raised,
    "--theme-col-bg-modal": raised,
    "--theme-col-bg-dialog-overlay": withAlpha("#000000", 0.5),
    "--theme-col-bg-dialog-install-overlay": withAlpha("#000000", 0.8),
    "--theme-col-bg-dialog-gradient": `radial-gradient(50% 50% at 50% 50%, ${mix(bg, accent, 0.35)} 0%, ${bg} 100%)`,
    "--theme-col-bg-pill": secondarySurface,
    "--theme-col-bg-bar": withAlpha(fg, 0.09),
    "--theme-col-bg-expandcollapse": card,
    "--theme-col-bg-expandcollapse-hover": raised,
    "--theme-col-bg-button-expandcollapse": card,
    "--theme-col-bg-button-expandcollapse-hover": raised,
    "--theme-col-bg-button-expandcollapse-active": secondarySurface,
    "--theme-col-bg-textarea": inputBg,
    "--theme-col-bg-lightbox": withAlpha(bg, 0.82),
    "--theme-col-lightbox": withAlpha(bg, 0.82),
    "--theme-col-image-preload": secondarySurface,
    "--theme-col-missing-asset": muted,
    "--theme-col-bg-promo-bar": `linear-gradient(90deg, ${altPrimary} 0%, ${altSecondary} 33%, ${bg} 66%, ${bg} 100%)`,
    "--theme-col-bg-promo-bar-hover": `linear-gradient(0deg, ${withAlpha(accent, 0.2)}, ${withAlpha(accent, 0.2)}), linear-gradient(90deg, ${altPrimary} 0%, ${altSecondary} 33%, ${bg} 66%, ${altTertiary} 100%)`,

    "--theme-col-bg-button-primary": accent,
    "--theme-col-bg-button-primary-hover": accentSecondary,
    "--theme-col-bg-button-primary-active": accentTertiary,
    "--theme-col-bg-button-primary-disabled": withAlpha(fg, 0.06),
    "--theme-col-txt-button-primary": onAccent,
    "--theme-col-txt-button-primary-disabled": withAlpha(fg, 0.36),
    "--theme-col-bg-button-secondary": controlPrimaryBg,
    "--theme-col-bg-button-secondary-hover": controlSecondaryBg,
    "--theme-col-bg-button-secondary-active": withAlpha(fg, isDark ? 0.24 : 0.18),
    "--theme-col-bg-button-secondary-disabled": withAlpha(fg, 0.04),
    "--theme-col-txt-button-secondary": fg,
    "--theme-col-txt-button-secondary-disabled": withAlpha(fg, 0.36),
    "--theme-col-bg-button-tertiary": "transparent",
    "--theme-col-bg-button-tertiary-hover": withAlpha(fg, 0.06),
    "--theme-col-bg-button-tertiary-active": withAlpha(fg, 0.12),
    "--theme-col-bg-button-tertiary-disabled": "transparent",
    "--theme-col-border-button-tertiary": withAlpha(fg, 0.12),
    "--theme-col-border-button-tertiary-hover": withAlpha(fg, 0.18),
    "--theme-col-border-button-tertiary-active": withAlpha(fg, 0.36),
    "--theme-col-border-button-tertiary-disabled": withAlpha(fg, 0.12),
    "--theme-col-txt-button-tertiary": fg,
    "--theme-col-txt-button-tertiary-disabled": withAlpha(fg, 0.36),
    "--theme-col-bg-button-ghost": "transparent",
    "--theme-col-bg-button-ghost-hover": withAlpha(fg, 0.06),
    "--theme-col-bg-button-ghost-active": withAlpha(fg, 0.12),
    "--theme-col-bg-button-ghost-disabled": "transparent",
    "--theme-col-txt-button-ghost": accent,
    "--theme-col-txt-button-ghost-hover": accentSecondary,
    "--theme-col-txt-button-ghost-active": accentTertiary,
    "--theme-col-txt-button-ghost-disabled": withAlpha(fg, 0.36),
    "--theme-col-bg-button-ghostsecondary": "transparent",
    "--theme-col-bg-button-ghostsecondary-hover": withAlpha(fg, 0.06),
    "--theme-col-bg-button-ghostsecondary-active": withAlpha(fg, 0.12),
    "--theme-col-border-button-ghostsecondary": withAlpha(fg, 0.12),
    "--theme-col-border-button-ghostsecondary-hover": withAlpha(fg, 0.18),
    "--theme-col-border-button-ghostsecondary-active": withAlpha(fg, 0.36),
    "--theme-col-txt-button-ghostsecondary": muted,
    "--theme-col-bg-button-qna": card,
    "--theme-col-bg-button-qna-hover": raised,
    "--theme-col-border-button-qna": withAlpha(fg, 0.12),
    "--theme-col-border-button-qna-hover": withAlpha(fg, 0.2),
    "--theme-col-bg-button-tab": raised,
    "--theme-col-bg-button-tab-hover": secondarySurface,
    "--theme-col-bg-button-tab-active": fg,
    "--theme-col-txt-button-tab": fg,
    "--theme-col-txt-button-tab-active": bg,
    "--theme-col-bg-txt-1": fg,
    "--theme-col-bg-txt-2": fg,
    "--theme-col-bg-txt-3": fg,

    "--theme-col-border-ui": withAlpha(fg, 0.12),
    "--theme-col-separator": withAlpha(fg, 0.1),
    "--theme-col-separator-active": withAlpha(fg, 0.2),
    "--theme-col-border-expandcollapse": withAlpha(fg, 0.12),
    "--theme-col-border-input-alternate": withAlpha(fg, 0.12),
    "--theme-col-border-card-nested": withAlpha(fg, 0.1),
    "--theme-col-card-inner-border": withAlpha(fg, 0.1),
    "--theme-col-border-dashed": withAlpha(fg, 0.18),
    "--theme-col-modal-border": withAlpha(fg, 0.12),
    "--theme-col-modal-header-border": withAlpha(fg, 0.12),
    "--theme-col-menu-promo-border": withAlpha(fg, 0.12),
    "--theme-col-border-qna-list-sep": withAlpha(fg, 0.1),
    "--theme-col-border-large-tab-selected": fg,

    "--theme-col-txt-title": accent,
    "--theme-col-txt-title-visited": linkVisited,
    "--theme-col-txt-snippet": fg,
    "--theme-col-txt-url": successText,
    "--theme-col-txt-url-domain": muted,
    "--theme-col-txt-url-path": muted,
    "--theme-col-txt-card": fg,
    "--theme-col-txt-card-title": fg,
    "--theme-col-txt-card-subtitle": muted,
    "--theme-col-txt-card-body": fg,
    "--theme-col-txt-card-body-light": muted,
    "--theme-col-txt-card-aside": faint,
    "--theme-col-txt-msg": fg,
    "--theme-col-txt-expandcollapse": fg,
    "--theme-col-txt-large-tab": fg,
    "--theme-col-txt-header": fg,
    "--theme-col-txt-header-hover": accent,
    "--theme-col-txt-header-link": muted,
    "--theme-col-txt-header-link-hover": accent,
    "--theme-col-txt-header-search": fg,
    "--theme-col-txt-header-search-secondary": muted,
    "--theme-col-txt-tertiary": faint,
    "--theme-col-txt-qna-answer": fg,
    "--theme-col-txt-qna-details": muted,
    "--theme-col-txt-textarea": fg,
    "--theme-col-txt-textarea-placeholder": faint,
    "--theme-col-txt-bar": withAlpha(fg, 0.84),
    "--theme-col-about-link": accent,
    "--theme-col-module-link-new-ux": accent,
    "--theme-col-sports-team-link": accent,

    "--theme-col-icon": withAlpha(fg, 0.8),
    "--theme-col-icon-qna": fg,
    "--theme-col-icon-button-expandcollapse": withAlpha(fg, 0.7),
    "--theme-col-newtab-globe": withAlpha(fg, 0.48),
    "--theme-col-sitefilter-disabled-reddit-circle": withAlpha(fg, 0.4),
    "--theme-col-sitefilter-enabled-card-bg": altPrimary,
    "--theme-col-success": success,
    "--theme-col-error": danger,
    "--theme-col-glow": withAlpha(accent, 0.2),
  });

  return vars;
}

function ddgPinPolarity(isDark) {
  const h = document.documentElement;
  if (!h) return;
  // Homepage/app theme class.
  h.classList.toggle("theme-dark", isDark);
  h.classList.toggle("theme-light", !isDark);
  // SERP theme branches (legacy set-theme/class selectors).
  h.classList.toggle("set-theme--dark", isDark);
  h.classList.toggle("set-theme--light", !isDark);
  h.classList.toggle("dark-bg", isDark);
  h.classList.toggle("dark-header", isDark);
  h.classList.remove("no-theme", "set-theme--terminal");
}

// ---------------------------------------------------------------------------
// Legacy SERP literal-color remapping (full tier).
//
// In dark mode DuckDuckGo's SERP JS injects big <style> blocks whose colors are
// LITERAL values — a computed copy of its dark palette (#181818, #161616, #222,
// #333, #eeeeee, ...). Those rules sit after our variable sheet and win over the
// --theme-col-* / --ds-* tokens because they never reference a variable, so a
// variable-only pack leaves the SERP on DDG's stock palette.
//
// Instead of hand-maintaining selectors for those blocks, duplicate their rules
// into our own sheet with !important, mapping every literal color by its role
// (background / text / border / shadow) and source value onto the active
// Noctalia palette. The remap table covers DDG's light and dark ramps, link /
// visited accents, status colors and primary-button states. Non-theme
// chromatic brand values are left alone.

const DDG_ACCENT_HUES = [205, 255]; // link / primary-button blues

function ddgSplitSelectors(selectorText) {
  const out = [];
  let cur = "";
  let depthP = 0;
  let depthB = 0;
  let quote = null;
  for (let i = 0; i < selectorText.length; i++) {
    const ch = selectorText[i];
    if (quote) {
      cur += ch;
      if (ch === quote && selectorText[i - 1] !== "\\") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "(" || ch === "[") {
      if (ch === "(") depthP++;
      else depthB++;
      cur += ch;
      continue;
    }
    if (ch === ")" || ch === "]") {
      if (ch === ")") depthP = Math.max(0, depthP - 1);
      else depthB = Math.max(0, depthB - 1);
      cur += ch;
      continue;
    }
    if (ch === "," && depthP === 0 && depthB === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function ddgParseDecls(cssText) {
  const out = [];
  let cur = "";
  let depth = 0;
  let quote = null;
  const flush = () => {
    const idx = cur.indexOf(":");
    if (idx > 0) {
      const prop = cur.slice(0, idx).trim().toLowerCase();
      const value = cur.slice(idx + 1).trim().replace(/\s*!important\s*$/i, "");
      if (prop && value) out.push([prop, value]);
    }
    cur = "";
  };
  for (let i = 0; i < cssText.length; i++) {
    const ch = cssText[i];
    if (quote) {
      cur += ch;
      if (ch === quote && cssText[i - 1] !== "\\") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === ";" && depth === 0) {
      flush();
      continue;
    }
    cur += ch;
  }
  flush();
  return out;
}

function ddgColorRole(prop) {
  if (
    prop === "color" ||
    prop === "fill" ||
    prop === "stroke" ||
    prop === "text-decoration-color" ||
    prop === "caret-color" ||
    prop === "-webkit-text-fill-color"
  ) return "text";
  if (prop.includes("shadow")) return "shadow";
  if (prop.includes("border") || prop.includes("outline")) return "border";
  if (prop.includes("background")) return "bg";
  return null;
}

function ddgSelectorState(sel) {
  // `:not(.is-disabled)` is a NEGATED condition — strip it before looking for
  // disabled/active/hover state markers or the positive selector looks off.
  const s = sel.toLowerCase().replace(/:not\([^()]*\)/g, "");
  if (/(:disabled\b|\.is-disabled\b)/.test(s)) return "disabled";
  if (/(:active\b|\.is-active\b)/.test(s)) return "active";
  if (/(:hover\b|:focus\b)/.test(s)) return "hover";
  return "base";
}

function ddgIsPrimaryControl(sel) {
  const s = sel.toLowerCase();
  if (/\.(btn--primary|anomaly-modal__submit|atb-banner__btn--standalone)\b/.test(s)) return true;
  return /\.is-checked\s+\.frm__switch__label\b/.test(s);
}

function ddgHexOf(c) {
  const h = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
}

function ddgHsv(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max === 0 ? 0 : d / max, v: max };
}

function ddgNeutralBg(avg, sel, s, core) {
  const low = sel.toLowerCase();
  const isChrome = /header|metabar|footer|nav/.test(low);
  if (avg <= 27) {
    if (isChrome) return core.headerBg;
    return avg >= 23 ? core.bg : core.backdrop;
  }
  if (avg <= 45) return core.secondarySurface;
  if (avg <= 62) return core.tertiarySurface;
  if (avg <= 82) return core.raisedSurface;
  if (avg <= 106) return core.raisedSecondary;
  if (avg <= 155) return withAlpha(s.fg, 0.2);
  if (avg <= 198) return withAlpha(s.fg, 0.14);
  if (avg <= 226) return core.controlSecondaryBg;
  if (avg <= 249) return core.secondarySurface;
  // Near-white surfaces: pages take the canvas, cards/controls take tertiary.
  if (
    /(^|[,\s>+~])(html|body)(\s|,|$|\.|\[|:)/.test(low) ||
    low === "html" ||
    low === "body"
  ) return core.bg;
  return core.tertiarySurface;
}

function ddgMapColor(token, prop, sel, theme, s, core) {
  const role = ddgColorRole(prop);
  if (!role) return null;
  const c = cssColorToRgb(token);
  if (!c) return null;
  const { r, g, b } = c;
  const alpha = c.a == null ? 1 : c.a;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const avg = (r + g + b) / 3;
  const hsv = ddgHsv(r, g, b);
  const state = ddgSelectorState(sel);
  const primary = ddgIsPrimaryControl(sel);
  const isUpperLink = /:visited/.test(sel.toLowerCase());

  if (role === "shadow") {
    if (alpha < 0.999) {
      return withAlpha("#000000", s.isDark ? Math.min(0.45, alpha * 0.65) : Math.min(0.22, alpha * 0.5));
    }
    if (avg < 100) return withAlpha(s.fg, 0.12);
    return withAlpha("#000000", s.isDark ? 0.35 : 0.15);
  }

  // Transparent overlays: black scrims stay black, white tint follows the ink.
  if (alpha < 0.999) {
    if (max <= 24) {
      if (role === "bg") return null;
      return withAlpha(s.fg, role === "text" ? Math.max(alpha, 0.45) : alpha);
    }
    if (min >= 232) {
      return withAlpha(s.fg, role === "border" ? alpha * 0.7 : alpha);
    }
  }

  // Primary buttons / checked switches: drive bg, border and label as a unit.
  if (primary) {
    if (state === "disabled") {
      if (role === "bg") return core.controlPrimaryBg;
      if (role === "border") return withAlpha(s.fg, 0.12);
      return core.faint;
    }
    const fill =
      state === "hover" ? core.accentHover :
      state === "active" ? core.accentActive :
      core.accent;
    if (role === "bg" || role === "border") return fill;
    return core.onAccent;
  }

  const solid = (base) => (alpha < 0.999 ? withAlpha(base, alpha) : base);

  // Chromatic values by hue family.
  if (max - min > 18 || hsv.s > 0.12) {
    const hex = ddgHexOf(c);
    // Link-visited purples (stock light #6c00a2 and dark #a591dc).
    const visitedPurple =
      hex === "#a591dc" || hex === "#6c00a2" ||
      (hsv.h >= 250 && hsv.h <= 335 && hsv.s >= 0.2 && hsv.v >= 0.3);
    if (visitedPurple) {
      if (role === "bg") return solid(core.accentTertiary);
      if (role === "border") return solid(withAlpha(core.linkVisited, 0.7));
      return solid(core.linkVisited);
    }

    if (hsv.h >= DDG_ACCENT_HUES[0] && hsv.h <= DDG_ACCENT_HUES[1] && hsv.s >= 0.25 && hsv.v >= 0.3) {
      if (role === "bg") {
        const fill =
          state === "hover" ? core.accentHover :
          state === "active" ? core.accentActive :
          core.accent;
        return solid(fill);
      }
      if (role === "border") {
        const fill =
          state === "hover" ? core.accentHover :
          state === "active" ? core.accentActive :
          core.accent;
        return solid(fill);
      }
      return solid(isUpperLink ? core.linkVisited : core.accent);
    }

    if ((hsv.h <= 32 || hsv.h >= 345) && hsv.s >= 0.3 && hsv.v >= 0.3) {
      if (role === "bg") return solid(core.danger);
      if (role === "border") return solid(core.danger);
      return solid(isUpperLink ? core.dangerSecondaryText : core.dangerText);
    }
    if (hsv.h >= 78 && hsv.h <= 175 && hsv.s >= 0.25 && hsv.v >= 0.25) {
      if (role === "bg") return solid(core.success);
      if (role === "border") return solid(core.success);
      return solid(isUpperLink ? core.success : core.successText);
    }
    if (hsv.h >= 33 && hsv.h <= 77 && hsv.s >= 0.35 && hsv.v >= 0.4) {
      if (role === "bg") return solid(core.attention);
      if (role === "border") return solid(core.attention);
      return solid(s.isDark ? mix(core.attention, core.fg, 0.22) : shade(core.attention, -0.1));
    }
    // Unknown chromatic brand hue: leave it alone.
    return null;
  }

  // Neutral ramps.
  if (role === "bg") {
    const mapped = ddgNeutralBg(avg, sel, s, core);
    return alpha < 0.999 ? mapped : mapped;
  }
  if (role === "text") {
    let mapped;
    if (avg >= 215) mapped = core.fg;
    else if (avg >= 168) mapped = core.muted;
    else if (avg >= 88) mapped = core.faint;
    else mapped = core.fg;
    return solid(mapped);
  }
  // border
  let mapped;
  if (avg >= 195) mapped = withAlpha(s.fg, 0.3);
  else if (avg <= 70) mapped = withAlpha(s.fg, 0.12);
  else mapped = withAlpha(s.fg, 0.18);
  return alpha < 0.999 ? mapped : mapped;
}

function ddgRemapValue(prop, value, sel, theme, s, core) {
  if (/var\(|url\(|env\(/i.test(value)) return null;
  let changed = false;
  const mapped = value.replace(
    /rgba?\([^()]*\)|hsla?\([^()]*\)|#[0-9a-fA-F]{3,8}\b/g,
    (token) => {
      const next = ddgMapColor(token, prop, sel, theme, s, core);
      if (next) {
        changed = true;
        return next;
      }
      return token;
    }
  );
  return changed ? mapped : null;
}

// Raise specificity over DuckDuckGo's own rule for the same selector without
// changing which elements match. The extra :not(#...) adds one ID to the target
// compound (pseudo-elements must stay last).
function ddgBoostSelector(sel) {
  const m = sel.match(/(::[\w-]+|:(?:before|after|first-line|first-letter))\s*$/i);
  const guard = ":not(#noctalia-webapp-never)";
  if (m) return sel.slice(0, m.index) + guard + m[0];
  return sel + guard;
}

function ddgRulesToOverrides(rules, theme, s, core) {
  let out = "";
  for (const rule of rules) {
    if (!rule.selectorText && rule.cssRules) {
      if (!rule.conditionText) continue;
      const full = rule.cssText || "";
      const brace = full.indexOf("{");
      const prelude = brace > 0 ? full.slice(0, brace).trim() : "";
      if (!/^@(media|supports|container|layer)\b/i.test(prelude)) continue;
      const inner = ddgRulesToOverrides(rule.cssRules, theme, s, core);
      if (inner) out += `${prelude}{${inner}}`;
      continue;
    }
    if (!rule.selectorText || !rule.style) continue;
    const cssText = rule.style.cssText;
    if (!cssText || !/(#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\()/.test(cssText)) continue;
    const decls = ddgParseDecls(cssText);
    if (!decls.length) continue;
    const selectors = ddgSplitSelectors(rule.selectorText);
    for (const sel of selectors) {
      const mappedDecls = [];
      for (const [prop, value] of decls) {
        if (prop.startsWith("--") || prop.includes("tab-highlight")) continue;
        const mapped = ddgRemapValue(prop, value, sel, theme, s, core);
        if (mapped && mapped !== value) mappedDecls.push(`${prop}:${mapped} !important`);
      }
      if (mappedDecls.length) out += `${ddgBoostSelector(sel)}{${mappedDecls.join(";")}}`;
    }
  }
  return out;
}

let ddgLinkedCache = { key: "", text: "" };

function ddgGeneratedOverrides(theme, s) {
  const core = ddgCore(theme, s);
  const linkedKey = JSON.stringify([
    theme.bg, theme.fg, theme.accent, s.isDark, s.bg, s.fg, s.accent,
    s.chromeBg, s.sidebarMuted, theme.colors || null,
    [...document.styleSheets].map((ss) => ss.href || ""),
  ]);
  const needLinked = ddgLinkedCache.key !== linkedKey;
  let linked = needLinked ? "" : ddgLinkedCache.text;
  let inline = "";
  for (const sheet of document.styleSheets) {
    const owner = sheet.ownerNode;
    if (!owner) continue;
    if ((owner.id || "").startsWith("noctalia-")) continue;
    let rules;
    try {
      rules = sheet.cssRules;
    } catch (_) {
      continue;
    }
    if (!rules || !rules.length) continue;
    if (sheet.href) {
      if (needLinked) linked += ddgRulesToOverrides(rules, theme, s, core);
      continue;
    }
    if (owner.tagName === "STYLE") {
      inline += ddgRulesToOverrides(rules, theme, s, core);
    }
  }
  if (needLinked) ddgLinkedCache = { key: linkedKey, text: linked };
  return linked + inline;
}

const DDG_BASE_CSS = `
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body {
  background-color: var(--ds-surface-canvas) !important;
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body input, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body select, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body textarea, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body button {
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body input::placeholder, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body textarea::placeholder {
  color: var(--ds-text-tertiary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--primary, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .anomaly-modal__submit, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .atb-banner__btn--standalone,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .is-checked .frm__switch__label {
  background-color: var(--theme-col-bg-button-primary) !important;
  border-color: var(--theme-col-bg-button-primary) !important;
  color: var(--theme-col-txt-button-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--primary:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--primary:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .anomaly-modal__submit:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .anomaly-modal__submit:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .atb-banner__btn--standalone:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .atb-banner__btn--standalone:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .is-checked .frm__switch__label:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .is-checked .frm__switch__label:focus {
  background-color: var(--theme-col-bg-button-primary-hover) !important;
  border-color: var(--theme-col-bg-button-primary-hover) !important;
  color: var(--theme-col-txt-button-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--primary:active, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .anomaly-modal__submit:active,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .atb-banner__btn--standalone:active, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .is-checked .frm__switch__label:active {
  background-color: var(--theme-col-bg-button-primary-active) !important;
  border-color: var(--theme-col-bg-button-primary-active) !important;
  color: var(--theme-col-txt-button-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--primary.is-disabled, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--primary:disabled {
  background-color: var(--theme-col-bg-button-primary-disabled) !important;
  border-color: var(--theme-col-border-ui) !important;
  color: var(--theme-col-txt-button-primary-disabled) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .search--header, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .search--home {
  background-color: var(--theme-col-bg-search) !important;
  border-color: var(--theme-col-border-ui) !important;
  box-shadow: none !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .search--header .search__input, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .search--home .search__input {
  color: var(--theme-col-txt-search-input) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__a, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result a.result__a {
  color: var(--ds-link-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__a:visited, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result a.result__a:visited {
  color: var(--ds-link-primary-visited) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__a:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result a.result__a:hover {
  color: var(--ds-link-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__snippet, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__snippet b, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__snippet strong {
  color: var(--theme-col-txt-snippet) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__url, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__url:visited, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__url:active,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__url:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result__url:focus {
  color: var(--theme-col-txt-url) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .zci a, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .zci__body a, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module a, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .msg a,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .footer a, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .modal a, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .dropdown a,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result a:not(.btn):not(.badge--ad):not(.result__snippet):not(.result__url) {
  color: var(--ds-link-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .zci a:visited, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .zci__body a:visited, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module a:visited,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .msg a:visited, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .footer a:visited, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .modal a:visited,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .dropdown a:visited,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .result a:not(.btn):not(.badge--ad):not(.result__snippet):not(.result__url):visited {
  color: var(--ds-link-primary-visited) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module:not(.module--carousel):not(.module--placeholder):not(.module--translations):not(.module__chromeless) {
  background-color: var(--theme-col-bg-card) !important;
  border-color: var(--theme-col-border-card-nested) !important;
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module .module__title, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module .module__text,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module .tile__title, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module .module__body {
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module .module__link, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .module .module__link:visited {
  color: var(--ds-link-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .modal__box {
  background-color: var(--theme-col-bg-modal) !important;
  border-color: var(--theme-col-border-ui) !important;
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .modal__header {
  background-color: var(--theme-col-bg-card-header) !important;
  border-bottom-color: var(--theme-col-border-ui) !important;
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .msg--result.highlight, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .msg__box, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .msg--box {
  background-color: var(--theme-col-bg-card) !important;
  border-color: var(--theme-col-border-ui) !important;
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--critical, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--critical:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--critical:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--critical:active {
  background-color: var(--theme-col-error) !important;
  border-color: var(--theme-col-error) !important;
  color: var(--ds-destructive-primary-content-color) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn:not(.btn--primary):not(.btn--critical), html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .button,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .header__button, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--icon, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--top,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--secondary, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--dark {
  background-color: var(--sds-color-background-utility) !important;
  border-color: var(--theme-col-border-ui) !important;
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn:not(.btn--primary):not(.btn--critical):hover,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn:not(.btn--primary):not(.btn--critical):focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .button:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .button:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .header__button:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .header__button:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--icon:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--icon:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--top:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--top:focus,
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--secondary:hover, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .btn--secondary:focus {
  background-color: var(--sds-color-background-utility-state-01) !important;
  color: var(--ds-text-primary) !important;
}
html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .header-wrap, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .header--fixed, html:not(#noctalia-webapp-never):not(#noctalia-webapp-priority) body .header--hero {
  background-color: var(--theme-col-bg-header) !important;
  border-color: var(--theme-col-border-ui) !important;
}
`;

let ddgOverrideTheme = null;
let ddgOverrideSurfaces = null;
let ddgRebuildTimer = null;

function ddgBuildOverrideSheet(theme, s) {
  if (!theme || !s || !document.documentElement) return;
  let style = document.getElementById("noctalia-duckduckgo-css");
  if (!style) {
    style = document.createElement("style");
    style.id = "noctalia-duckduckgo-css";
  }
  const css = DDG_BASE_CSS + "\n" + ddgGeneratedOverrides(theme, s);
  if (style.textContent !== css) style.textContent = css;
  const parent = document.head || document.documentElement;
  if (style.parentNode !== parent || parent.lastElementChild !== style) {
    parent.appendChild(style);
  }
}

function ddgScheduleOverrideRebuild() {
  if (!ddgOverrideTheme || !ddgOverrideSurfaces) return;
  if (ddgRebuildTimer) clearTimeout(ddgRebuildTimer);
  ddgRebuildTimer = setTimeout(() => {
    ddgRebuildTimer = null;
    ddgBuildOverrideSheet(ddgOverrideTheme, ddgOverrideSurfaces);
  }, 60);
}

NoctaliaTheme.register({
  id: "duckduckgo",
  cssVars: ddgPackVars,
  apply(theme, surfaces) {
    ddgOverrideTheme = theme;
    ddgOverrideSurfaces = surfaces;
    ddgPinPolarity(surfaces.isDark);
    // DuckDuckGo's SERP JS sometimes re-applies its own theme classes after a
    // settings read; keep the polarity we painted until the next apply.
    ddgScheduleClassPin(surfaces.isDark);
    ddgScheduleOverrideRebuild();
  },
  onColorMode(isDark) {
    ddgPinPolarity(isDark);
  },
});

let ddgClassObserver = null;
let ddgDesiredPolarity = null;
let ddgPinTimer = null;
let ddgStyleObserver = null;

function ddgPinClassesOnce() {
  if (ddgDesiredPolarity == null) return;
  ddgPinPolarity(ddgDesiredPolarity);
}

function ddgScheduleClassPin(isDark) {
  ddgDesiredPolarity = isDark;
  if (!ddgClassObserver && document.documentElement) {
    ddgClassObserver = new MutationObserver(() => {
      const h = document.documentElement;
      const want = ddgDesiredPolarity;
      const pinned =
        h.classList.contains("theme-dark") === want &&
        h.classList.contains("theme-light") === !want &&
        h.classList.contains("set-theme--dark") === want &&
        h.classList.contains("dark-bg") === want &&
        h.classList.contains("dark-header") === want &&
        !h.classList.contains("no-theme");
      if (!pinned) ddgPinClassesOnce();
    });
    ddgClassObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
  if (!ddgStyleObserver && document.documentElement) {
    ddgStyleObserver = new MutationObserver((mutations) => {
      let relevant = false;
      for (const m of mutations) {
        if (m.type === "childList") {
          for (const n of m.addedNodes) {
            if (n.nodeType !== 1) continue;
            if (n.id && String(n.id).startsWith("noctalia-")) continue;
            if (n.tagName === "STYLE" || (n.tagName === "LINK" && /stylesheet/i.test(n.rel || ""))) {
              relevant = true;
              break;
            }
          }
          if (!relevant) {
            for (const n of m.removedNodes) {
              if (n.nodeType !== 1) continue;
              if (n.id && String(n.id).startsWith("noctalia-")) continue;
              if (n.tagName === "STYLE") {
                relevant = true;
                break;
              }
            }
          }
        } else if (m.type === "characterData") {
          const p = m.target.parentElement;
          if (p && p.tagName === "STYLE" && !(p.id || "").startsWith("noctalia-")) relevant = true;
        }
        if (relevant) break;
      }
      if (relevant) ddgScheduleOverrideRebuild();
    });
    ddgStyleObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }
  if (ddgPinTimer) clearTimeout(ddgPinTimer);
  ddgPinTimer = setTimeout(() => {
    ddgPinTimer = null;
    ddgPinClassesOnce();
    ddgScheduleOverrideRebuild();
  }, 50);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    ddgScheduleClassPin(ddgDesiredPolarity == null ? false : ddgDesiredPolarity);
    ddgScheduleOverrideRebuild();
  }, { once: true });
  window.addEventListener("load", () => ddgScheduleOverrideRebuild(), { once: true });
}
