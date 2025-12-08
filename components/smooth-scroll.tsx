"use client"

import type React from "react"
import Lenis from "lenis"
import { useEffect, useRef } from "react"

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<Lenis | null>(null)

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
            orientation: "vertical",
            smoothWheel: true,
        })

        lenisRef.current = lenis
        ;(window as any).lenis = lenis

        function raf(time: number) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
            ;(window as any).lenis = null
        }
    }, [])

    return <>{children}</>
}

export const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLDivElement>, href: string) => {
    if (href.startsWith("#")) {
        e.preventDefault()
        const targetId = href.substring(1)
        const targetElement = document.getElementById(targetId)
        if (targetElement) {
            const lenis = (window as any).lenis
            if (lenis) {
                lenis.scrollTo(targetElement, { offset: -5 })
            } else {
                targetElement.scrollIntoView({ behavior: "smooth", block: "start" })
            }
        }
    }
}
