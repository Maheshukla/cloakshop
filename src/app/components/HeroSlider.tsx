'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const slides = [
  { id: 1, image: '/hero/slide1.jpg', title: 'New Winter Collection' },
  { id: 2, image: '/hero/slide2.jpg', title: 'Exclusive Deals on Electronics' },
  { id: 3, image: '/hero/slide3.jpg', title: 'Trending Fashion for Everyone' },
  { id: 4, image: '/hero/slide4.jpg', title: 'Upgrade Your Home' },
  { id: 5, image: '/hero/slide5.jpg', title: 'Biggest Sale of the Year!' },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextSlide = () => {
    setDirection(1)
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setDirection(-1)
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  // 🔹 Auto Slide
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [])

  // 🔹 Animation Variants
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 1,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 1,
    }),
  }

  return (
  <div className="relative w-full h-[190px] sm:h-[350px] md:h-[420px] overflow-hidden rounded-lg mt-[81.5px] md:mt-[23x]">
      <AnimatePresence custom={direction}>
        <motion.div
          key={slides[current].id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'tween', duration: 0.8 }}
          className="w-full h-full absolute"
        >
          <Image
            src={slides[current].image}
            alt={slides[current].title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white">
            <h2 className="text-xl md:text-3xl font-semibold">
              {slides[current].title}
            </h2>
            <button className="mt-2 px-4 py-2 bg-sky-500 rounded-full text-sm md:text-base font-medium hover:bg-sky-600">
              Shop Now
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 🔹 Prev Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-2 hover:bg-black/60 transition"
      >
        ⬅
      </button>

      {/* 🔹 Next Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full p-2 hover:bg-black/60 transition"
      >
        ➡
      </button>

      {/* 🔹 Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? 'bg-sky-500 scale-110' : 'bg-white/60'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          ></button>
        ))}
      </div>
    </div>
  )
}
