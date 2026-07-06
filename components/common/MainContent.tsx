import React from 'react'
import { cn } from '@/utils' // Sesuaikan path lokasi fungsi cn Anda

interface MainLayoutProps extends React.ComponentPropsWithoutRef<'main'> {
  children: React.ReactNode
}

export default function MainContent({ children, className, ...props }: MainLayoutProps) {
  return (
    <main 
      className={cn(
        "flex-1 min-w-0 w-full bg-card border border-border/60 rounded-lg p-4 sm:p-6 shadow-sm",
        className // Kelas tambahan dari luar akan digabungkan di sini
      )}
      {...props} // Mendukung atribut native HTML lainnya seperti id, aria-label, dll.
    >
      {children}
    </main>
  )
}
