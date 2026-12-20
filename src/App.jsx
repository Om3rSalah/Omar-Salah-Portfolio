import useTheme from './hooks/useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'

export default function App() {
  const { isDark, toggle } = useTheme()

  return (
    <>
    <Toaster/>
      <Navbar isDark={isDark} onToggleTheme={toggle} />
      <main className="max-w-6xl mx-auto px-page-margin overflow-x-clip">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
