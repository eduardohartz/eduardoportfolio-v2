'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { skillsData } from '@/lib/data'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const skillsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-item', {
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, skillsRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={skillsRef}
      id="skills"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 font-display text-4xl md:text-5xl lg:text-6xl text-center uppercase tracking-[0.3em]">
          <span className="text-primary">S</span>
          KILLS
        </h2>
        <div className="gap-8 grid skills-grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {skillsData.map(skill => (
            <div
              key={skill.name}
              className="group flex flex-col items-center gap-3 skill-item"
            >
              <div className="flex justify-center items-center bg-card border border-border rounded-full w-20 h-20 group-hover:scale-110 transition-transform">
                <Image
                  src={skill.icon || '/placeholder.svg'}
                  alt={skill.name}
                  width={50}
                  height={50}
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span className="text-muted-foreground text-sm">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
