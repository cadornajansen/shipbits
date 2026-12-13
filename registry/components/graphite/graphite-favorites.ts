"use client"

import { useMemo, useSyncExternalStore } from "react"

const empty = "[]"

function readIds(raw: string): Set<string> {
  try {
    const value: unknown = JSON.parse(raw)
    if (Array.isArray(value))
      return new Set(value.filter((id): id is string => typeof id === "string"))
  } catch {
    // A malformed entry can be replaced on the next favorite action.
  }
  return new Set()
}

function createFavoritesStore() {
  const storageKey = `shipbits:graphite:favorites:v1`
  const changeEvent = `shipbits:graphite-favorites-changed`
  let memoryOnly: string | undefined

  function snapshot(): string {
    if (memoryOnly !== undefined) return memoryOnly
    try {
      return window.localStorage.getItem(storageKey) ?? empty
    } catch {
      return empty
    }
  }

  function subscribe(notify: () => void): () => void {
    const externalChange = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        memoryOnly = undefined
        notify()
      }
    }
    window.addEventListener("storage", externalChange)
    window.addEventListener(changeEvent, notify)
    return () => {
      window.removeEventListener("storage", externalChange)
      window.removeEventListener(changeEvent, notify)
    }
  }

  function toggle(id: string): void {
    const ids = readIds(snapshot())
    const next = ids.delete(id) ? [...ids] : [id, ...ids]
    const raw = JSON.stringify(next)
    try {
      window.localStorage.setItem(storageKey, raw)
      memoryOnly = undefined
    } catch {
      memoryOnly = raw
    }
    window.dispatchEvent(new Event(changeEvent))
  }

  return { snapshot, subscribe, toggle }
}

const store = createFavoritesStore()

export function useGraphiteFavorites(): {
  favorites: ReadonlySet<string>
  toggleFavorite: (id: string) => void
} {
  const raw = useSyncExternalStore(store.subscribe, store.snapshot, () => empty)
  const favorites = useMemo(() => readIds(raw), [raw])
  return { favorites, toggleFavorite: store.toggle }
}
