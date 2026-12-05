export const KEY = 'kashif-theme'

// Page khulte hi saved theme lagao (default: dark)
export function applyStoredTheme() {
  let t = 'dark'
  try {
    t = localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'
  } catch {
    /* private mode: default dark */
  }
  document.documentElement.dataset.theme = t
  return t
}
