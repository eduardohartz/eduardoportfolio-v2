import type { Metadata } from "next"
import type React from "react"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
    title: "Portfolio",
    description: "Full-stack developer portfolio",
    icons: {
        icon: [
            {
                url: "/logo.png",
                media: "(prefers-color-scheme: light)",
            },
            {
                url: "/logo.png",
                media: "(prefers-color-scheme: dark)",
            },
            {
                url: "/logo.png",
                type: "image/png",
            },
        ],
        apple: "/apple-icon.png",
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <head>
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Major+Mono+Display&display=swap"
                />
            </head>
            <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
        </html>
    )
}
