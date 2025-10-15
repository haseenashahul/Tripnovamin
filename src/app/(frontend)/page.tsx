'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { Media } from '@/payload-types'
import PopularDestinationsPage from './populardestinations/page'
import TripNomavi from './tripnomavi/page'
import ExploreByCategory from './explorebycategory/page'
import TravelGallery from './gallery/page'
import YouTubeVideo from './youtubevideo/page'
import TravelPackages from './travelpackages/page'

interface CarouselSlide {
  id: number
  image: string | Media
  title: string
  subtitle: string
  overlay: string
}

interface CarouselData {
  banners: CarouselSlide[]
  titleSubtitleColor: string
  overlayColor: string
}

const HomeBannerCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slides, setSlides] = useState<CarouselSlide[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [titleSubtitleColor, setTitleSubtitleColor] = useState('#ffffff')
  const [overlayColor, setOverlayColor] = useState('#ffff00')

  useEffect(() => {
    fetch('/my-route/home')
      .then((res) => res.json())
      .then((data) => {
        const bannerSection = data.bannerSection || {}
        setSlides(bannerSection.banners || [])
        setTitleSubtitleColor(bannerSection.titleSubtitleColor || '#ffffff')
        setOverlayColor(bannerSection.overlayColor || '#ffff00')
        setIsLoading(false)
      })
      .catch((err) => {
        console.error('Error fetching banners:', err)
        setIsLoading(false)
      })
  }, [])

  // Auto-advance carousel only when we have slides
  useEffect(() => {
    if (slides.length === 0) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    if (slides.length === 0) return
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    if (slides.length === 0) return
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    if (slides.length === 0) return
    setCurrentSlide(index)
  }

  // Show loading state or empty state
  if (isLoading) {
    return (
      <div className="relative h-screen w-full flex items-center justify-center bg-gray-200">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (slides.length === 0) {
    return (
      <div className="relative h-screen w-full flex items-center justify-center bg-gray-200">
        <div className="text-center">
          <p className="text-gray-600">No banners available</p>
        </div>
      </div>
    )
  }

  // Get current slide safely
  const currentSlideData = slides[currentSlide]
  const imageUrl =
    typeof currentSlideData.image === 'string'
      ? currentSlideData.image
      : (currentSlideData.image as Media)?.url

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Carousel Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${imageUrl})`,
            }}
          />

          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <div className="relative z-10 flex h-full items-center justify-center px-8 sm:px-12 md:px-16 lg:px-4">
            <div className="text-center max-w-4xl mx-auto">
              {/* Main Title */}
              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
                style={{ color: titleSubtitleColor }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                {currentSlideData.title}{' '}
                <span style={{ color: overlayColor }}>{currentSlideData.overlay}</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                className="text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
                style={{ color: titleSubtitleColor }}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                {currentSlideData.subtitle}
              </motion.p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 md:left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm transition-all duration-300"
        aria-label="Previous slide"
      >
        <FontAwesomeIcon icon={faChevronLeft} className="text-lg sm:text-xl" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 sm:p-3 rounded-full backdrop-blur-sm transition-all duration-300"
        aria-label="Next slide"
      >
        <FontAwesomeIcon icon={faChevronRight} className="text-lg sm:text-xl" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-8 right-8 z-20 text-white/80 text-sm">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  )
}

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <HomeBannerCarousel />
      <TripNomavi />
      <PopularDestinationsPage />
       <ExploreByCategory />
      <TravelPackages />
      <YouTubeVideo />
      <TravelGallery />
      {/* <Testimonials />  */}
    </div>
  )
}

export default HomePage
