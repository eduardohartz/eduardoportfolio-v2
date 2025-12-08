'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { aboutData, siteData } from '@/lib/data'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const aboutRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-image', {
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      gsap.from('.about-text', {
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, aboutRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={aboutRef}
      id="about"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 font-display text-4xl md:text-5xl lg:text-6xl text-center uppercase tracking-[0.3em]">
          <span className="text-primary">A</span>
          BOUT
        </h2>
        <div className="items-center gap-12 grid md:grid-cols-2 about-content">
          <div className="relative about-image">
            <div className="relative border-4 border-primary/30 rounded-lg overflow-hidden">
              <Image
                src={aboutData.image || '/placeholder.svg'}
                alt="Profile"
                width={350}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
          <div className="about-text">
            <h3 className="mb-6 font-bold text-2xl md:text-3xl">
              <span className="text-primary">{aboutData.greeting}</span>
              {' '}
              {siteData.name}
            </h3>
            {aboutData.bio.map((paragraph, index) => (
              <p
                key={index}
                className="mb-4 text-muted-foreground leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
            <div className="gap-6 grid grid-cols-2 mt-8">
              <div>
                <p className="text-muted-foreground text-sm">Location:</p>
                <p className="font-medium">{aboutData.details.location}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Experience:</p>
                <p className="font-medium">{aboutData.details.experience}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Email:</p>
                <p className="font-medium">{aboutData.details.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Availability:</p>
                <p className="font-medium">{aboutData.details.availability}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
