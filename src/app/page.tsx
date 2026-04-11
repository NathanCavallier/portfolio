import Navbar from '@/components/Navbar'
import UnifiedNav from '@/components/UnifiedNav'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Parcours from '@/components/sections/Parcours'
import Hobbies from '@/components/sections/Hobbies'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/Footer'
import Loader from '@/components/ui/Loader'
import CustomCursor from '@/components/ui/CustomCursor'

export default function Home() {
  return (
    <main className="relative">
      <Loader />
      <CustomCursor />
      <UnifiedNav currentApp="portfolio" />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Parcours />
      <Hobbies />
      <Contact />
      <Footer />
    </main>
  )
}
