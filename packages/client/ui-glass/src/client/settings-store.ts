/**
 * Row store mirroring the material section from the Host settings snapshot.
 * The row renders the documented state, never the click echo: every write is
 * folded back by the Host and only then reaches the store.
 * @module @deepseek-ai/dsh-client-ui-glass/client/settings-store
 */
import { defineStore, type EngineStoreHandle } from '@deepseek-ai/dsh-client-store'
import { DEFAULT_GLASS, type GlassSettings } from '../glass-settings.ts'

/** Store state mirrored from the glass settings section. */
export interface GlassRowState {
  /** Persisted material values by lens plus the on/off switch. */
  glass: GlassSettings
  /** Service revision; -1 until first sync so revision 0 lands as a change. */
  revision: number
}

/** Declared action shape giving the exported factory a stable return type. */
type GlassRowActions = {
  sync: (draft: GlassRowState, glass: GlassSettings, revision: number) => void
}

/**
 * Declares the Liquid Glass row state and write surface.
 * @returns the store handle.
 */
export function createGlassRowStore(): EngineStoreHandle<GlassRowState, GlassRowActions> {
  return defineStore({
    init: (): GlassRowState => ({ glass: DEFAULT_GLASS, revision: -1 }),
    actions: {
      sync: (d, glass, revision) => {
        if (revision <= d.revision) return
        d.glass = glass
        d.revision = revision
      },
    },
  })
}
