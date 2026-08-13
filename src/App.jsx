import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './navbar'
import Hero from './hero'
import About from './about'
import Services from './service'
import Footer from './footer'
import Contact from './contact'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar />
     <Hero />
     <About />
     <Services />
     <Contact />
     <Footer />
    </>
  )
}

export default App
