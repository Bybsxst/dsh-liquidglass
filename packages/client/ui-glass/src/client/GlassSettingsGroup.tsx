/**
 * Liquid Glass settings group: one row in the General section that owns the
 * material — the on/off switch and eight lenses (blur, saturation, brightness,
 * tint alpha, panel radius, rim specular, shadow, edge light band). The lenses
 * expand under the row; values are read from the persisted settings document
 * through the row store, never from the click echo.
 */
import { useId, useState, type CSSProperties } from 'react'
import { Switch } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { PropsLocale, PropsRuntime, PropsStore } from '@deepseek-ai/dsh-client-ui-slots/client'
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import { GLASS_LENSES, GLASS_LENS_SPECS, type GlassLens } from '../glass-settings.ts'
import type { createGlassRowStore } from './settings-store.ts'
import css from './GlassSettingsGroup.module.css'

/** Injected business face: the material writers supplied by the plugin. */
export interface GlassSettingsInjected {
  /** Switch the material on or off. */
  setEnabled: (enabled: boolean) => void
  /** Change one lens (integer within its range). */
  setLens: (lens: GlassLens, value: number) => void
  /** Restore every lens to its default. */
  reset: () => void
}

/** Full component props: runtime share + store share + locale seat + injected face. */
export type GlassSettingsGroupProps =
  PropsRuntime<'settings.general.item'> & PropsStore<ReturnType<typeof createGlassRowStore>>
  & PropsLocale<'settings.glass'> & GlassSettingsInjected

/**
 * Render the material row and its lens region.
 * @param props - composed slot props.
 * @returns the General settings row for Liquid Glass.
 */
export function GlassSettingsGroup({ setEnabled, setLens, reset, ...shared }: GlassSettingsGroupProps) {
  const [open, setOpen] = useState(false)
  const regionId = useId()
  const { useStore, t } = shared
  const glass = useStore(state => state.glass)
  return (
    <div className={css.group}>
      <div className={css.row}>
        <div className={css.rowText}>
          <div className={css.title}>{t('glass.title')}</div>
          <div className={css.desc}>{t('glass.description')}</div>
        </div>
        <div className={css.control}>
          <button
            type="button"
            className={css.more}
            aria-expanded={open}
            aria-controls={regionId}
            onClick={() => { setOpen(value => !value) }}
          >
            {t(open ? 'glass.collapse' : 'glass.expand')}
          </button>
          <Switch
            checked={glass.enabled}
            label={t('glass.enable')}
            onChange={(enabled) => { setEnabled(enabled) }}
          />
        </div>
      </div>
      {open && (
        <div id={regionId} className={css.region}>
          {GLASS_LENSES.map((lens) => {
            const spec = GLASS_LENS_SPECS[lens]
            return (
              <label key={lens} className={css.lens}>
                <span className={css.lensName}>{t(`glass.lens.${lens}` as const)}</span>
                <input
                  className={css.range}
                  type="range"
                  min={spec.min}
                  max={spec.max}
                  step={1}
                  value={glass[lens]}
                  aria-label={t(`glass.lens.${lens}` as const)}
                  style={{ '--dsh-range-fill': `${Math.round(((glass[lens] - spec.min) / (spec.max - spec.min)) * 100)}%` } as CSSProperties}
                  onChange={(event) => { setLens(lens, Number(event.currentTarget.value)) }}
                />
                <span className={css.lensValue}>{glass[lens]}{spec.unit === '%' ? '%' : 'px'}</span>
              </label>
            )
          })}
          <div className={css.footer}>
            <span className={css.hint}>{t('glass.hint')}</span>
            <button type="button" className={css.reset} onClick={() => { reset() }}>
              {t('glass.reset')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
