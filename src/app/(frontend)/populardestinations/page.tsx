// app/popular-destinations/page.tsx
'use client'

import { Media } from '@/payload-types'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const gridClassMap: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
} 

interface Destination {
  id: string
  name: string
  image: string | Media
  rating: number
  price: number
  description: string
}

interface DestinationSection {
  title: string
  subtitle: string
  gridColumns: number
  destinations: Destination[]
}


// const destinations = [
//   {
//     id: 1,
//     name: "Santorini, Greece",
//     image: "/PopularDestinations/santorini.jpg",
//     rating: 4.9,
//     price: "₹1,29,999",
//     description: "Stunning sunsets and white-washed buildings",
//   },
//   {
//     id: 2,
//     name: "Bali, Indonesia",
//     image: "/PopularDestinations/bali.jpg",
//     rating: 4.8,
//     price: "₹89,999",
//     description: "Tropical paradise with ancient temples",
//   },
//   {
//     id: 3,
//     name: "Machu Picchu, Peru",
//     image: "/PopularDestinations/machupicchu.jpg",
//     rating: 4.9,
//     price: "₹1,59,999",
//     description: "Ancient Incan citadel in the clouds",
//   },
//   {
//     id: 4,
//     name: "Tokyo, Japan",
//     image: "/PopularDestinations/tokyo.jpg",
//     rating: 4.7,
//     price: "₹1,19,999",
//     description: "Modern metropolis meets traditional culture",
//   },
//   {
//     id: 5,
//     name: "Iceland",
//     image: "/PopularDestinations/iceland.jpg",
//     rating: 4.8,
//     price: "₹1,79,999",
//     description: "Land of fire, ice, and northern lights",
//   },
//   {
//     id: 6,
//     name: "Maldives",
//     image: "/PopularDestinations/maldives.jpg",
//     rating: 4.9,
//     price: "₹2,29,999",
//     description: "Crystal clear waters and overwater bungalows",
//   },
// ];

export default function PopularDestinationsPage() {
  const [section, setSection] = useState<DestinationSection | null>(null)

  useEffect(() => {
    fetch('/my-route/home')
      .then((res) => res.json())
      .then((data) => {
        setSection(data.destinationSection || null)
      })
      .catch((err) => {
        console.error('Error fetching destinations:', err)
      })
  }, [])

  if (!section) {
    return null
  }


  const { title, subtitle, gridColumns, destinations } = section
  return (
    <section className="py-16 bg-[#ffffff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${gridClassMap[gridColumns]} gap-6`}>
          {destinations.map((destination) => {
            const imageUrl = typeof destination.image === 'string' ? destination.image :(destination.image as Media)?.url
            return (
          
            <div
              key={destination.id}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 group"
            >
              {/* Image */}
              <div className="relative">
                <Image
                  src={imageUrl || ''}
                  alt={destination.name}
                  width={600}
                  height={300}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 bg-white text-[#2bbdb7] px-2 py-1 rounded text-sm font-semibold shadow">
                  ⭐ {destination.rating}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold">{destination.name}</h3>
                  <span className="text-[#2bbdb7] font-semibold">${destination.price}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{destination.description}</p>
                <div className="flex items-center text-sm text-gray-500 hover:text-[#2bbdb7] cursor-pointer">
                  📍 View Details
                </div>
              </div>
            </div>
            )
         })}
        </div>
      </div>
    </section>
  )
}
