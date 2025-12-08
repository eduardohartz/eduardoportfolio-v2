import About from '@/components/about'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import Hero from '@/components/hero'
import Navbar from '@/components/navbar'
import Skills from '@/components/skills'
import SmoothScroll from '@/components/smooth-scroll'
import Works from '@/components/works'

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-background text-foreground">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Works />
        <Contact />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
