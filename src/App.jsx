import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowIHelp from './components/HowIHelp'
import Skills from './components/Skills'
import Work from './components/Work'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import CustomCursor from './components/CustomCursor'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowIHelp />
        <Skills />
        <Work />
        <Experience />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <CustomCursor />
    </>
  )
}