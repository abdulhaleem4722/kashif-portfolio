import './App.css'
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
    </>
  )
}