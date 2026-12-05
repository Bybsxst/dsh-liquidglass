/** Liquid Glass stylesheet: parameter block, wallpaper, and the reduced-transparency fallback. */
import type { Context } from '@deepseek-ai/cordis'
import '../styles/glass.css'

/**
 * Install the material stylesheet for the plugin lifetime.
 * @param ctx - owning plugin context.
 */
export function installGlassStyles(ctx: Context): void {
  // The stylesheet is a static module resource; nothing to undo beyond the
  // module lifetime the bundle owns.
  void ctx
}
