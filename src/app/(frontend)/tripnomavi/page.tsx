'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

interface welcomeSection {
  logo?: { url: string }
  title: string
  subtitle: string
  description: string
  gradientColor1: string
  gradientColor2: string
  divColor: string
  textColor: string
}

const TripNomavi: React.FC = () => {
  const [welcomeSection, setWelcomeSection] = useState<welcomeSection | null>(null)

  useEffect(() => {
    fetch('/my-route/home')
      .then((res) => res.json())
      .then((data) => {
        setWelcomeSection(data.welcomeSection)
      })
      .catch((err) => console.error('Error fetching welcome section:', err))
  }, [])

  if (!welcomeSection) {
    return null
  }

  return (
    <section
      className="min-h-screen flex items-center justify-center"
      style={{
        background: `linear-gradient(to right, ${welcomeSection.gradientColor1}, ${welcomeSection.gradientColor2})`,
      }}
    >
      <div
        className=" rounded-2xl p-8 md:p-12 text-center w-full max-w-4xl mx-4"
        style={{ backgroundColor: welcomeSection.divColor, color: welcomeSection.textColor }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center"
        >
          {/* Nomavi Logo */}
          {welcomeSection.logo?.url && (
            <div className="mb-8">
              <Image
                src={welcomeSection.logo.url}
                alt="Nomavi"
                width={300}
                height={110}
                className="transition-all duration-300"
              />
            </div>
          )}

          {/* Welcome Text */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-6">{welcomeSection.title}</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">{welcomeSection.subtitle}</p>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="space-y-4"
          >
            <p className="text-lg opacity-80 mb-6">{welcomeSection.description}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/travelwebsite/aboutuspage">
                <button
                  className="bg-white hover:bg-gray-50 px-8 py-3 rounded-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl"
                  style={{
                    color: welcomeSection.gradientColor2,
                  }}
                >
                  About Us
                </button>
              </Link>
              <Link href="/travelwebsite/travelpackages">
                <button className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 px-8 py-3 rounded-xl font-semibold transition-colors duration-300 border border-white/30">
                  Travel Packages
                </button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default TripNomavi
