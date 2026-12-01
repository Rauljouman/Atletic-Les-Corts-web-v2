import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import { heroSlides } from '../../data/heroSlides'

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  function nextSlide() {
    setCurrentSlide(prev => (prev + 1) % heroSlides.length)
  }

  function previousSlide() {
    setCurrentSlide(prev =>
      (prev - 1 + heroSlides.length) % heroSlides.length
    )
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  const slide = heroSlides[currentSlide]

  return (
    <section className="relative flex min-h-[480px] items-center overflow-hidden bg-secondary md:min-h-[550px] lg:min-h-[650px]">

      {/* Imatge de fons */}
      {heroSlides.map((item, index) => (
        <img
          key={item.id}
          src={item.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-[center_35%] transition-opacity duration-700 lg:left-auto lg:right-0 lg:w-[50%] ${
            index === currentSlide
              ? 'opacity-100'
              : 'opacity-0'
          }`}
        />
      ))}

      {/* Gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10 lg:bg-linear-to-r lg:from-secondary lg:from-45% lg:via-secondary/60 lg:to-transparent" />
      {/* Contingut */}
      <div className="relative z-10 mx-auto w-full max-w-[1536px] px-8 py-20 sm:px-12 lg:px-20">

        <div className="max-w-3xl">

          <span className="mb-4 block text-lg font-bold uppercase tracking-widest text-primary">
            Atlètic Les Corts Futsal
          </span>

          <h1 className="mb-6 text-5xl font-extrabold uppercase leading-none text-white md:text-7xl lg:text-8xl">
            {slide.title}
          </h1>

          <p className="mb-8 max-w-xl text-lg leading-relaxed text-gray-200 md:text-xl">
            {slide.description}
          </p>

          <div className="flex flex-wrap gap-4">

            <Link
              to="/equips"
              className="inline-flex items-center gap-3 rounded-md bg-primary px-6 py-3 font-bold text-secondary transition-colors hover:bg-primary-dark"
            >
              Veure equips
              <ArrowRight size={20} />
            </Link>

            <Link
              to="/club"
              className="rounded-md border-2 border-white px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-secondary"
            >
              Coneix el club
            </Link>

          </div>
        </div>
      </div>

      {/* Fletxes */}
      <button
        type="button"
        onClick={previousSlide}
        aria-label="Diapositiva anterior"
        className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/40 p-3 text-white hover:bg-primary md:block"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Diapositiva següent"
        className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-black/40 p-3 text-white hover:bg-primary md:block"
      >
        <ChevronRight size={28} />
      </button>

      {/* Indicadors */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {heroSlides.map((item, index) => (
          <img
            key={item.id}
            src={item.image}
            alt=""
            className={`absolute inset-0 h-full w-full 
              transition-opacity duration-700
              lg:left-auto lg:right-0 lg:w-[50%]
              ${item.imageClass}
              ${
                index === currentSlide
                  ? 'opacity-100'
                  : 'opacity-0'
              }`}
          />
        ))}
      </div>

    </section>
  )
}