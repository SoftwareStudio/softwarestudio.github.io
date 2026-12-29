// Keep explicit choices independent of the current OS appearance.
const key = 'vitepress-theme-appearance'
let sessionMode = 'auto'
function validate(mode: string | null): string {
  return mode === 'dark' || mode === 'light' ? mode : 'auto'
}
export function getThemeMode(): string {
  try { return validate(localStorage.getItem(key)) } catch { return sessionMode }
}
function applyMode(mode: string) {
  document.documentElement.classList.toggle('dark', mode === 'dark' ||
    (mode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches))
}
export function setThemeMode(mode: string) {
  sessionMode = validate(mode)
  try { localStorage.setItem(key, sessionMode) } catch { /* current visit only */ }
  applyMode(sessionMode)
}
export function syncThemeMode() { applyMode(getThemeMode()) }
