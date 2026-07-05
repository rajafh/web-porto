'use client'

import { useEffect } from 'react'

export default function BackgroundGrid() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Menghitung pergerakan background secara berlawanan arah dengan kursor (efek paralaks)
      // Nilai pengali 0.05 menentukan seberapa cepat background bergerak (semakin kecil, semakin halus)
      const moveX = (e.clientX * -0.05);
      const moveY = (e.clientY * -0.05);
      
      // Mengubah posisi pattern background pada elemen body
      document.body.style.backgroundPosition = `${moveX}px ${moveY}px`;
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return null
}
