import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import Lenis from 'lenis'

import Navbar from './layouts/Navbar'
import Footer from './layouts/Footer'

import Hero from './sections/Hero'
import About from './sections/About'
import Products from './sections/Products'
import Contact from './sections/Contact'

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Helmet>
        <title>ASMI PLASTOTECH | Advanced Polymer & Plastic Manufacturing</title>
        <meta name="description" content="Engineering the future of plastic manufacturing. ASMI PLASTOTECH delivers precision injection molding, custom polymers, and industrial packaging solutions." />
        <meta name="keywords" content="ASMI PLASTOTECH, Plastic Manufacturing, Injection Molding, Custom Polymers, Industrial Packaging, Material Engineering" />
        <meta property="og:title" content="ASMI PLASTOTECH | Advanced Polymer Manufacturing" />
        <meta property="og:description" content="State-of-the-art facilities combining legacy craftsmanship with next-generation polymer science." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <html lang="en" />
      </Helmet>
      
      <div className="min-h-screen bg-industrial-blue selection:bg-tech-cyan selection:text-industrial-blue text-polymer-white">
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Products />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App
