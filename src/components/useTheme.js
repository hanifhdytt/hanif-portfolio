import { useEffect } from 'react'

// Ganti warna body saat masuk halaman, supaya transisi antar "dunia" terasa utuh
export default function useTheme(bg, color) {
  useEffect(() => {
    const prev = [document.body.style.background, document.body.style.color]
    document.body.style.background = bg
    document.body.style.color = color
    window.scrollTo(0, 0)
    return () => { document.body.style.background = prev[0]; document.body.style.color = prev[1] }
  }, [bg, color])
}
