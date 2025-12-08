'use client'

import type { projectsData } from '@/lib/data'
import gsap from 'gsap'
import { ExternalLink, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

interface ProjectModalProps {
  project: (typeof projectsData)[0] | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' })
      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, delay: 0.1, ease: 'power3.out' },
      )
    }
    else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  if (!project)
    return null

  const handleClose = () => {
    gsap.to(contentRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.3,
      ease: 'power3.in',
    })
    gsap.to(modalRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      onComplete: onClose,
    })
  }

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl border border-border p-6 md:p-8"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl md:text-3xl font-bold tracking-wider mb-6">
          {project.title.split(' ').map((word, i) => (
            <span key={i}>
              <span className="text-primary font-bold">{word.charAt(0)}</span>
              <span className="text-foreground/80">{word.slice(1)}</span>
              {' '}
            </span>
          ))}
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative aspect-video overflow-hidden rounded-lg border border-border">
            <Image src={project.image || '/placeholder.svg'} alt={project.title} fill className="object-cover" />
          </div>

          <div>
            <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-lg bg-primary/20 text-foreground font-medium hover:bg-primary/30 transition-colors"
            >
              View Project
              {' '}
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
