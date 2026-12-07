// Danly Dela Cruz, danlydelacruz@gmail.com
// Image carousel (replaces the Bootstrap carousel). useState keeps the current slide index;
// useEffect runs the auto-slide timer, which pauses while the mouse is over the carousel.
import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function HeroCarousel({ slides, interval = 5000 }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const last = slides.length - 1

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setIndex((i) => (i === last ? 0 : i + 1)), interval)
    return () => clearInterval(timer)
  }, [paused, interval, last, index])

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide) => (
          <img key={slide.id} src={slide.src} alt={slide.alt} className="block h-[70vh] w-full shrink-0 object-cover" />
        ))}
      </div>

      {/* Dots */}
      <div className="absolute inset-x-[15%] bottom-0 z-10 mb-4 flex justify-center">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`mx-[3px] box-content h-[3px] w-[30px] cursor-pointer border-y-[10px] border-transparent bg-white bg-clip-padding p-0 transition-opacity duration-500 ${
              i === index ? 'opacity-100' : 'opacity-50'
            }`}
          />
        ))}
      </div>

      {/* Previous / next */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => setIndex(index === 0 ? last : index - 1)}
        className="absolute inset-y-0 left-0 z-10 flex w-[15%] cursor-pointer items-center justify-center text-white opacity-50 transition-opacity hover:opacity-90"
      >
        <FiChevronLeft size={32} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => setIndex(index === last ? 0 : index + 1)}
        className="absolute inset-y-0 right-0 z-10 flex w-[15%] cursor-pointer items-center justify-center text-white opacity-50 transition-opacity hover:opacity-90"
      >
        <FiChevronRight size={32} />
      </button>
    </div>
  )
}
