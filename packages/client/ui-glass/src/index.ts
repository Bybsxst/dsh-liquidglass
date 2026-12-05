/**
 * Host registration for the Liquid Glass material: one settings namespace
 * (`ui-glass`) whose lenses are volatile, and the bootstrap row that plants
 * them on the document body before the shell mounts.
 * @module @deepseek-ai/dsh-client-ui-glass
 */
import type {} from '@deepseek-ai/dsh-settings'
import type { Volatile } from '@deepseek-ai/cordis'
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-host-webserver'
import z from '@deepseek-ai/schemastery'
import { bootGlassInjections } from './boot-glass.ts'
import { GlassSettingsSchema, type GlassSection } from './glass-settings.ts'

export {
  DEFAULT_GLASS, GLASS_ATTRIBUTE, GLASS_ENABLED_FIELD, GLASS_LENSES, GLASS_LENS_SPECS,
  GLASS_RGB_VARIABLE, GLASS_SETTINGS_NAMESPACE, GlassSettingsSchema, glassLensValue, isGlassLensValue,
  sameGlass, sectionGlass,
  type GlassLens, type GlassLensSpec, type GlassSection, type GlassSettings,
} from './glass-settings.ts'

/** Live material preferences projected to the browser. */
export interface Config {
  /** Whether the Liquid Glass material is applied. */
  glassEnabled: Volatile<boolean>
  /** Backdrop blur radius in px. */
  glassBlur: Volatile<number>
  /** Backdrop saturation percentage. */
  glassSaturation: Volatile<number>
  /** Backdrop brightness percentage. */
  glassBrightness: Volatile<number>
  /** White-tint alpha percentage. */
  glassAlpha: Volatile<number>
  /** Floating-panel corner radius in px. */
  glassRadius: Volatile<number>
  /** Rim highlight strength percentage. */
  glassSpecular: Volatile<number>
  /** Drop-shadow strength percentage. */
  glassShadow: Volatile<number>
  /** Edge light band width in px. */
  glassRefract: Volatile<number>
}

/** Live material lens values. */
export const Config = z.object({
  glassEnabled: GlassSettingsSchema.glassEnabled.volatile(),
  glassBlur: GlassSettingsSchema.glassBlur.volatile(),
  glassSaturation: GlassSettingsSchema.glassSaturation.volatile(),
  glassBrightness: GlassSettingsSchema.glassBrightness.volatile(),
  glassAlpha: GlassSettingsSchema.glassAlpha.volatile(),
  glassRadius: GlassSettingsSchema.glassRadius.volatile(),
  glassSpecular: GlassSettingsSchema.glassSpecular.volatile(),
  glassShadow: GlassSettingsSchema.glassShadow.volatile(),
  glassRefract: GlassSettingsSchema.glassRefract.volatile(),
})

/**
 * Register the namespace policy and inject the material bootstrap row.
 * @param ctx - Host plugin context.
 * @param config - validated live material preferences.
 */
export function apply(ctx: Context, config: Config): void {
  ctx.inject(['settings'], (child) => { child.effect(() => child.settings.configure({ auto: false }, ctx.fiber)) })
  const current = (): GlassSection => ({
    glassEnabled: config.glassEnabled.get(),
    glassBlur: config.glassBlur.get(),
    glassSaturation: config.glassSaturation.get(),
    glassBrightness: config.glassBrightness.get(),
    glassAlpha: config.glassAlpha.get(),
    glassRadius: config.glassRadius.get(),
    glassSpecular: config.glassSpecular.get(),
    glassShadow: config.glassShadow.get(),
    glassRefract: config.glassRefract.get(),
  })
  ctx.on('webserver/index-inject', (table) => {
    const section = current()
    const settings = {
      enabled: section.glassEnabled,
      blur: section.glassBlur,
      saturation: section.glassSaturation,
      brightness: section.glassBrightness,
      alpha: section.glassAlpha,
      radius: section.glassRadius,
      specular: section.glassSpecular,
      shadow: section.glassShadow,
      refract: section.glassRefract,
    }
    table.push(...bootGlassInjections(Object.freeze(settings)))
  })
}
