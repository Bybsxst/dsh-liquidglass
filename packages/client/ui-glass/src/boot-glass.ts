/**
 * Liquid Glass bootstrap row: installs the durable material values as body
 * variables before the shell mounts, so the first painted frame already has
 * the user's blur/tint rather than the stylesheet defaults.
 * @module @deepseek-ai/dsh-client-ui-glass/boot-glass
 */
import type { IndexInjection } from '@deepseek-ai/dsh-host-webserver'
import {
  DEFAULT_GLASS, GLASS_ATTRIBUTE, GLASS_LENSES, GLASS_LENS_SPECS, glassLensValue,
  type GlassSettings,
} from './glass-settings.ts'

/**
 * Build the body script that plants the material variables.
 * @param glass - current material values.
 * @returns the inline script text.
 */
export function bootGlassBodyScript(glass: GlassSettings): string {
  const lenses = GLASS_LENSES.map(lens =>
    `\n  document.body.style.setProperty(${JSON.stringify(GLASS_LENS_SPECS[lens].variable)}, ${JSON.stringify(glassLensValue(lens, glass[lens]))})`).join('')
  const off = glass.enabled ? '' : `\n  document.body.setAttribute(${JSON.stringify(GLASS_ATTRIBUTE)}, 'off')`
  return `(() => {${lenses}${off}
})()`
}

/**
 * Bootstrap rows for the material.
 * @param glass - current Host-backed material values.
 * @returns the body script row.
 */
export function bootGlassInjections(glass: GlassSettings = DEFAULT_GLASS): IndexInjection[] {
  return [{ kind: 'script', placement: 'body', text: bootGlassBodyScript(glass) }]
}
