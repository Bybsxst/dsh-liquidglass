/**
 * Liquid Glass material contract: the eight lenses (settings field, CSS
 * variable, range, default, unit), the persisted section shape, and the
 * projections both the Host bootstrap and the browser presenter share.
 * @module @deepseek-ai/dsh-client-ui-glass/glass-settings
 */
import z from '@deepseek-ai/schemastery'

/** Settings namespace owning the material. */
export const GLASS_SETTINGS_NAMESPACE = 'ui-glass'

/** One glass lens: settings field, CSS variable, accepted range, and default. */
export interface GlassLensSpec {
  /** Settings field carrying the lens. */
  field: string
  /** Body CSS custom property the lens drives. */
  variable: string
  /** Smallest accepted value. */
  min: number
  /** Largest accepted value. */
  max: number
  /** Value when the user-settings document has no override. */
  default: number
  /** Unit appended when projecting the lens onto the document. */
  unit: 'px' | '%'
}

/** Settings field enabling or disabling the glass material. */
export const GLASS_ENABLED_FIELD = 'glassEnabled'

/**
 * The eight material lenses, in settings order. Percent lenses are stored as
 * integers and projected as `<n>%`; px lenses as `<n>px`. `--glass-alpha` is
 * therefore stored as 26, not 0.26.
 */
export const GLASS_LENS_SPECS = {
  blur: { field: 'glassBlur', variable: '--glass-blur', min: 0, max: 60, default: 20, unit: 'px' },
  saturation: { field: 'glassSaturation', variable: '--glass-sat', min: 60, max: 300, default: 181, unit: '%' },
  brightness: { field: 'glassBrightness', variable: '--glass-bri', min: 60, max: 180, default: 106, unit: '%' },
  alpha: { field: 'glassAlpha', variable: '--glass-alpha', min: 0, max: 80, default: 26, unit: '%' },
  radius: { field: 'glassRadius', variable: '--glass-radius-panel', min: 0, max: 48, default: 26, unit: 'px' },
  specular: { field: 'glassSpecular', variable: '--glass-spec', min: 0, max: 120, default: 68, unit: '%' },
  shadow: { field: 'glassShadow', variable: '--glass-shadow', min: 0, max: 100, default: 28, unit: '%' },
  refract: { field: 'glassRefract', variable: '--glass-refract', min: 0, max: 40, default: 25, unit: 'px' },
} as const satisfies Record<string, GlassLensSpec>

/** Keys of the configurable material lenses. */
export type GlassLens = keyof typeof GLASS_LENS_SPECS

/** Lens keys in settings-panel order. */
export const GLASS_LENSES: readonly GlassLens[] = ['blur', 'saturation', 'brightness', 'alpha', 'radius', 'specular', 'shadow', 'refract']

/** Material values as stored and projected. */
export interface GlassSettings {
  /** Whether the glass material is applied at all. */
  enabled: boolean
  /** Backdrop blur radius in px. */
  blur: number
  /** Backdrop saturation percentage. */
  saturation: number
  /** Backdrop brightness percentage. */
  brightness: number
  /** White-tint alpha percentage. */
  alpha: number
  /** Floating-panel corner radius in px. */
  radius: number
  /** Rim highlight strength percentage. */
  specular: number
  /** Drop-shadow strength percentage. */
  shadow: number
  /** Edge light band width in px. */
  refract: number
}

/** Material values applied when the user-settings document has no override. */
export const DEFAULT_GLASS: GlassSettings = Object.freeze({
  enabled: true,
  blur: GLASS_LENS_SPECS.blur.default,
  saturation: GLASS_LENS_SPECS.saturation.default,
  brightness: GLASS_LENS_SPECS.brightness.default,
  alpha: GLASS_LENS_SPECS.alpha.default,
  radius: GLASS_LENS_SPECS.radius.default,
  specular: GLASS_LENS_SPECS.specular.default,
  shadow: GLASS_LENS_SPECS.shadow.default,
  refract: GLASS_LENS_SPECS.refract.default,
})

/** CSS variable carrying the near-white tint red/green/blue triplet of the material. */
export const GLASS_RGB_VARIABLE = '--glass-rgb'

/** Body attribute switching the material off (surfaces fall back to the opaque tokens). */
export const GLASS_ATTRIBUTE = 'data-ds-glass'

/**
 * Integer schema for one lens.
 * @param spec - the lens range and default.
 * @returns the validated number schema.
 */
export function glassLensSchema(spec: GlassLensSpec): z<number> {
  return z.number().step(1).min(spec.min).max(spec.max).default(spec.default)
}

/** Material schema fragment shared by the Host config and the browser scope. */
export const GlassSettingsSchema = {
  [GLASS_ENABLED_FIELD]: z.boolean().default(true),
  // Written out lens by lens: an Object.fromEntries spread erases the key
  // literal types, and the durable section type depends on them.
  glassBlur: glassLensSchema(GLASS_LENS_SPECS.blur),
  glassSaturation: glassLensSchema(GLASS_LENS_SPECS.saturation),
  glassBrightness: glassLensSchema(GLASS_LENS_SPECS.brightness),
  glassAlpha: glassLensSchema(GLASS_LENS_SPECS.alpha),
  glassRadius: glassLensSchema(GLASS_LENS_SPECS.radius),
  glassSpecular: glassLensSchema(GLASS_LENS_SPECS.specular),
  glassShadow: glassLensSchema(GLASS_LENS_SPECS.shadow),
  glassRefract: glassLensSchema(GLASS_LENS_SPECS.refract),
}

/** The persisted section as the wire and the Host config both carry it. */
export interface GlassSection {
  /** Whether the material is applied. */
  glassEnabled: boolean
  /** Blur radius in px. */
  glassBlur: number
  /** Saturation percentage. */
  glassSaturation: number
  /** Brightness percentage. */
  glassBrightness: number
  /** Tint alpha percentage. */
  glassAlpha: number
  /** Floating-panel radius in px. */
  glassRadius: number
  /** Rim highlight percentage. */
  glassSpecular: number
  /** Drop-shadow percentage. */
  glassShadow: number
  /** Edge light band in px. */
  glassRefract: number
}

/**
 * Collect the material settings from an accepted section.
 * @param section - accepted glass settings.
 * @returns the frozen material values.
 */
export function sectionGlass(section: GlassSection): GlassSettings {
  return Object.freeze({
    enabled: section.glassEnabled,
    blur: section.glassBlur,
    saturation: section.glassSaturation,
    brightness: section.glassBrightness,
    alpha: section.glassAlpha,
    radius: section.glassRadius,
    specular: section.glassSpecular,
    shadow: section.glassShadow,
    refract: section.glassRefract,
  })
}

/**
 * Project one lens onto its CSS value.
 * @param lens - lens key.
 * @param value - accepted integer value.
 * @returns the CSS value string, e.g. `20px` or `181%`.
 */
export function glassLensValue(lens: GlassLens, value: number): string {
  const spec = GLASS_LENS_SPECS[lens]
  return `${value}${spec.unit}`
}

/**
 * Whether two material settings are equal (used to skip redundant presents).
 * @param a - current values.
 * @param b - candidate values.
 * @returns true when every field matches.
 */
export function sameGlass(a: GlassSettings, b: GlassSettings): boolean {
  return a.enabled === b.enabled && GLASS_LENSES.every(lens => a[lens] === b[lens])
}

/**
 * Validate and narrow an accepted lens value.
 * @param lens - lens key.
 * @param value - candidate integer.
 * @returns true when the value is an integer inside the lens range.
 */
export function isGlassLensValue(lens: GlassLens, value: number): boolean {
  const spec = GLASS_LENS_SPECS[lens]
  return Number.isInteger(value) && value >= spec.min && value <= spec.max
}
