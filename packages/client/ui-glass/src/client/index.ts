/**
 * Browser half of the Liquid Glass module: owns the `ui-glass` settings form,
 * plants the eight lenses on the document body (the only writer), and registers
 * the General-settings row that tunes them.
 * @module @deepseek-ai/dsh-client-ui-glass/client
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type { BoundActions } from '@deepseek-ai/dsh-client-ui-slots/client'
// Type-only: the ctx.configForms Context merge. Cross-plugin collaboration
// goes through the service, never a value import (client bundle purity gate).
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
// Type-only: pulls the SlotRegistry service merge (ctx.slots).
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import {
  DEFAULT_GLASS, GLASS_ATTRIBUTE, GLASS_ENABLED_FIELD, GLASS_LENS_SPECS, GLASS_SETTINGS_NAMESPACE,
  glassLensValue, isGlassLensValue, sameGlass, sectionGlass,
  type GlassLens, type GlassSection, type GlassSettings,
} from '../glass-settings.ts'
import { createGlassRowStore } from './settings-store.ts'
import type { GlassSettingsInjected } from './GlassSettingsGroup.tsx'
import { GlassSettingsGroup } from './GlassSettingsGroup.tsx'
import { de, en, es, fr, ja, pt, ru, zh, type GlassKey } from './locales.ts'
import { installGlassStyles } from './styles.ts'

/** Locale namespace of the settings row copy. */
export const GLASS_LOCALE_NAMESPACE = 'settings.glass'

declare module '@deepseek-ai/dsh-client-ui-slots/client' {
  interface LocaleNamespaceMap {
    /** Liquid Glass settings row copy. */
    'settings.glass': GlassKey
  }
}

/** Required services: settings transport plus slots/locale for the row. */
export const inject = ['slots', 'locale', 'remote', 'configForms']

/** Document-level presenter for the material: the only writer of `--glass-*`. */
class GlassPresenter {
  private glass: GlassSettings = DEFAULT_GLASS

  /**
   * @param host - the `ui-glass` settings form.
   */
  constructor(private readonly host: ConfigForm<GlassSection>) {}

  /** @returns the currently presented material. */
  getGlass(): GlassSettings {
    return this.glass
  }

  /**
   * Adopt the accepted section and project it onto the body.
   * @param section - accepted durable section.
   * @returns true when the document was touched.
   */
  adopt(section: GlassSection): boolean {
    const next = sectionGlass(section)
    if (sameGlass(this.glass, next)) return false
    this.glass = next
    this.present()
    return true
  }

  /** Write the current material onto the document. */
  present(): void {
    if (typeof document === 'undefined') return
    const body = document.body
    for (const lens of Object.keys(GLASS_LENS_SPECS) as GlassLens[]) {
      body.style.setProperty(GLASS_LENS_SPECS[lens].variable, glassLensValue(lens, this.glass[lens]))
    }
    if (this.glass.enabled) body.removeAttribute(GLASS_ATTRIBUTE)
    else body.setAttribute(GLASS_ATTRIBUTE, 'off')
  }

  /**
   * Change one lens and save it in the settings document.
   * @param lens - lens key.
   * @param value - integer within the lens range.
   */
  setLens(lens: GlassLens, value: number): void {
    if (!isGlassLensValue(lens, value)) {
      const spec = GLASS_LENS_SPECS[lens]
      throw new Error(`glass ${lens} ${value} is outside ${spec.min}..${spec.max}`)
    }
    if (this.glass[lens] === value) return
    this.glass = Object.freeze({ ...this.glass, [lens]: value })
    this.present()
    this.write(this.host.set(GLASS_LENS_SPECS[lens].field, value))
  }

  /**
   * Switch the material on or off.
   * @param enabled - requested state.
   */
  setEnabled(enabled: boolean): void {
    if (this.glass.enabled === enabled) return
    this.glass = Object.freeze({ ...this.glass, enabled })
    this.present()
    this.write(this.host.set(GLASS_ENABLED_FIELD, enabled))
  }

  /** Restore every lens to its default in one settings mutation. */
  reset(): void {
    if (sameGlass(this.glass, DEFAULT_GLASS)) return
    this.glass = DEFAULT_GLASS
    this.present()
    const ops = [
      { op: 'set' as const, path: [GLASS_ENABLED_FIELD], value: DEFAULT_GLASS.enabled },
      ...(Object.keys(GLASS_LENS_SPECS) as GlassLens[]).map(lens => ({
        op: 'set' as const, path: [GLASS_LENS_SPECS[lens].field], value: DEFAULT_GLASS[lens],
      })),
    ]
    this.write(this.host.mutate(ops))
  }

  /**
   * Queue one settings write and re-adopt the accepted section when it settles,
   * so a rejected write falls back to the durable value instead of the echo.
   * @param operation - the settings write.
   */
  private write(operation: Promise<boolean>): void {
    void operation.then(() => { this.adoptCurrent() }, () => { this.adoptCurrent() })
  }

  /** Re-read the accepted section after a write settles. */
  adoptCurrent(): void {
    const section = this.host.getSnapshot().value
    if (section !== undefined) this.adopt(section)
  }
}

/**
 * Client plugin body: install the stylesheet, own the material presenter, and
 * register the feature-owned settings row into the General section.
 * @param ctx - client cordis context.
 */
export function apply(ctx: ClientContext): void {
  installGlassStyles(ctx)
  ctx.effect(() => ctx.locale.register(GLASS_LOCALE_NAMESPACE, { zh, en, ja, es, fr, de, ru, pt }), 'ui-glass: settings row dictionaries')
  const host = ctx.configForms.get<GlassSection>(GLASS_SETTINGS_NAMESPACE)
  const presenter = new GlassPresenter(host)
  const store = createGlassRowStore()
  let bound: BoundActions<typeof store> | undefined
  const sync = (): void => {
    const section = host.getSnapshot().value
    if (section === undefined) return
    const glass = sectionGlass(section)
    presenter.adopt(section)
    bound?.sync(glass, host.getSnapshot().revision ?? 0)
  }
  const stop = host.subscribe(sync)
  ctx.effect(() => stop, 'ui-glass: settings subscription')
  // First paint after plugin start matches the document the bootstrap row drew.
  sync()

  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'liquid-glass',
    order: 12,
    store,
    locale: GLASS_LOCALE_NAMESPACE,
    inject: (actions: BoundActions<typeof store>): GlassSettingsInjected => {
      bound = actions
      sync()
      return {
        setEnabled: (enabled) => { presenter.setEnabled(enabled) },
        setLens: (lens, value) => { presenter.setLens(lens, value) },
        reset: () => { presenter.reset() },
      }
    },
  }, GlassSettingsGroup))
}
