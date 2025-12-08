'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { projectsData } from '@/lib/data'
import ProjectModal from './project-modal'

gsap.registerPlugin(ScrollTrigger)

export default function Works() {
  const worksRef = useRef<HTMLElement>(null)
  const [selectedProject, setSelectedProject] = useState<(typeof projectsData)[0] | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, worksRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={worksRef}
      id="works"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-16 font-display text-4xl md:text-5xl lg:text-6xl text-center uppercase tracking-[0.3em]">
          <span className="text-primary">W</span>
          ORKS
        </h2>
        <div className="gap-8 grid projects-grid md:grid-cols-2">
          {projectsData.map(project => (
            <div
              key={project.id}
              className="group relative rounded-lg overflow-hidden cursor-pointer project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative rounded-lg aspect-video overflow-hidden">
                <Image
                  src={project.image || '/placeholder.svg'}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent" />
                <div className="right-0 bottom-0 left-0 absolute p-6">
                  <h3 className="mb-2 font-bold text-xl tracking-wider">
                    {project.title.split(' ').map((word, i) => (
                      <span key={i}>
                        <span className="text-primary">{word.charAt(0)}</span>
                        {word.slice(1)}
                        {' '}
                      </span>
                    ))}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="bg-primary/20 px-3 py-1 rounded-full text-primary text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
