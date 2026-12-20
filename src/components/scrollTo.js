// HashRouter memakai "#" untuk route, jadi anchor biasa (#about) tidak boleh dipakai.
// Gunakan onClick={go('about')} pada link yang menuju section di halaman yang sama.
export const go = (id, after) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  after?.()
}
