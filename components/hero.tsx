"use client"

import gsap from "gsap"
import { ChevronDown } from "lucide-react"
import { useEffect, useRef } from "react"
import { siteData } from "@/lib/data"
import { handleSmoothScroll } from "./smooth-scroll"

export default function Hero() {
    const heroRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline()

            tl.from(".hero-name-first", {
                y: 100,
                opacity: 0,
                duration: 0.8,
                stagger: 0.05,
                ease: "power3.out",
            })
                .from(
                    ".hero-name-last",
                    {
                        y: 100,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.05,
                        ease: "power3.out",
                    },
                    "-=0.4",
                )
                .from(
                    ".hero-tagline",
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.3",
                )
                .from(
                    ".hero-button",
                    {
                        y: 30,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.3",
                )
                .from(
                    ".hero-scroll",
                    {
                        y: 20,
                        opacity: 0,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    "-=0.2",
                )
        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={heroRef}
            className="relative flex flex-col justify-center items-center px-6 min-h-screen"
        >
            <div className="text-center">
                <h1 className="mb-4 font-display font-bold text-primary text-5xl md:text-7xl lg:text-8xl uppercase tracking-wider hero-name-first">{siteData.firstName}</h1>
                <h1 className="mb-8 font-display font-bold text-foreground text-5xl md:text-7xl lg:text-8xl uppercase tracking-wider hero-name-last">{siteData.lastName}</h1>
                <p className="mx-auto mb-10 max-w-xl text-muted-foreground text-lg hero-tagline">{siteData.tagline}</p>
                <a
                    href="#works"
                    onClick={(e) => handleSmoothScroll(e, "#works")}
                    className="inline-block bg-primary px-8 py-3 rounded-md font-medium text-primary-foreground hover:scale-105 transition-transform hero-button"
                >
                    View My Work
                </a>
            </div>
            <div
                onClick={(e) => handleSmoothScroll(e, "#about")}
                className="bottom-10 absolute animate-bounce cursor-pointer hero-scroll"
            >
                <ChevronDown
                    className="text-primary"
                    size={32}
                />
            </div>
        </section>
    )
}
