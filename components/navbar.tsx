"use client"

import gsap from "gsap"
import { Github } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { navLinks, siteData, socialLinks } from "@/lib/data"
import { handleSmoothScroll } from "./smooth-scroll"

export default function Navbar() {
    const navRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".nav-item", {
                y: -20,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out",
            })
        }, navRef)

        return () => ctx.revert()
    }, [])

    return (
        <nav
            ref={navRef}
            className="top-0 right-0 left-0 z-50 fixed bg-background/80 backdrop-blur-sm px-6 md:px-12 py-4 font-sans"
        >
            <div className="flex justify-between items-center mx-auto max-w-7xl">
                <Link
                    href="/"
                    className="nav-item shrink-0"
                >
                    <Image
                        src={siteData.logo || "/placeholder.svg"}
                        alt="Logo"
                        width={40}
                        height={40}
                    />
                </Link>

                <div className="left-1/2 absolute flex items-center gap-6 md:gap-8 -translate-x-1/2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleSmoothScroll(e, link.href)}
                            className="font-semibold text-muted-foreground hover:text-foreground text-sm uppercase tracking-wider transition-colors nav-item"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <Link
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors nav-item shrink-0"
                    aria-label="GitHub Profile"
                >
                    <Github size={20} />
                </Link>
            </div>
        </nav>
    )
}
