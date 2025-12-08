"use client"

import { Github, Linkedin, Mail, ShieldUserIcon } from "lucide-react"
import { socialLinks } from "@/lib/data"

export default function Footer() {
    return (
        <footer className="px-6 py-12 border-border border-t">
            <div className="mx-auto max-w-6xl text-center">
                <div className="flex justify-center gap-6 mb-6">
                    <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="GitHub"
                    >
                        <Github size={24} />
                    </a>
                    <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={24} />
                    </a>
                    <a
                        href={socialLinks.email}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Email"
                    >
                        <Mail size={24} />
                    </a>
                    <a
                        href={socialLinks.dash}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Dashboard"
                    >
                        <ShieldUserIcon size={24} />
                    </a>
                </div>
                <p className="text-muted-foreground text-sm">©{new Date().getFullYear()} • Designed & Built with ❤️ by EHs</p>
            </div>
        </footer>
    )
}
