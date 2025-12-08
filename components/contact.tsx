'use client'

import type React from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import { siteData } from '@/lib/data'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const contactRef = useRef<HTMLElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-form', {
        scrollTrigger: {
          trigger: '.contact-form',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    }, contactRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    fetch(siteData.contactApi, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (response.ok) {
          setStatus('success')
          setFormData({ name: '', email: '', subject: '', message: '' })
        }
        else {
          setStatus('error')
        }
      })
      .catch(() => {
        setStatus('error')
      })
  }

  return (
    <section
      ref={contactRef}
      id="contact"
      className="px-6 py-24"
    >
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-16 font-display text-4xl md:text-5xl lg:text-6xl text-center uppercase tracking-[0.3em]">
          <span className="text-primary">C</span>
          ONTACT
        </h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-6 contact-form"
        >
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            className="bg-card px-4 py-3 border border-border focus:border-primary rounded-lg focus:outline-none w-full text-foreground placeholder:text-muted-foreground transition-colors"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
            className="bg-card px-4 py-3 border border-border focus:border-primary rounded-lg focus:outline-none w-full text-foreground placeholder:text-muted-foreground transition-colors"
            required
          />
          <input
            type="text"
            placeholder="Subject"
            value={formData.subject}
            onChange={e => setFormData({ ...formData, subject: e.target.value })}
            className="bg-card px-4 py-3 border border-border focus:border-primary rounded-lg focus:outline-none w-full text-foreground placeholder:text-muted-foreground transition-colors"
            required
          />
          <textarea
            placeholder="Message"
            value={formData.message}
            onChange={e => setFormData({ ...formData, message: e.target.value })}
            rows={5}
            className="bg-card px-4 py-3 border border-border focus:border-primary rounded-lg focus:outline-none w-full text-foreground placeholder:text-muted-foreground transition-colors resize-none"
            required
          />
          <button
            type="submit"
            disabled={status !== 'idle'}
            className="flex justify-center items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 py-4 rounded-lg w-full font-medium text-primary-foreground transition-colors disabled:cursor-not-allowed"
          >
            {status === 'loading' && (
              <svg
                className="w-5 h-5 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            )}
            {status === 'idle' && 'Send Message'}
            {status === 'loading' && 'Sending...'}
            {status === 'success' && 'Message Sent Successfully'}
            {status === 'error' && 'Failed to send message. Please reload the page and try again.'}
          </button>
        </form>
      </div>
    </section>
  )
}
