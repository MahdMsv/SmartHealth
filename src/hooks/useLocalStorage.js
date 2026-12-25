import { useCallback, useState } from 'react'

// Reads JSON from localStorage. Falls back to `initial` for missing,
// corrupted, or invalid (per optional `validate`) data.
export function readStorage(key, initial, validate) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return initial
    const parsed = JSON.parse(raw)
    if (validate && !validate(parsed)) return initial
    return parsed
  } catch {
    return initial
  }
}

export default function useLocalStorage(key, initial, validate) {
  const [value, setValue] = useState(() => readStorage(key, initial, validate))

  const setStored = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next
        try {
          localStorage.setItem(key, JSON.stringify(resolved))
        } catch {
          /* storage full or blocked: keep working in memory */
        }
        return resolved
      })
    },
    [key],
  )

  return [value, setStored]
}
