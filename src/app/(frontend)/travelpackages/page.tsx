'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStar, 
  faClock, 
  faUser, 
  faHeart,
  faQuestion,
  faCalendarAlt
} from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';
import Link from 'next/link';

interface TravelPackage {
  id: string;
  title: string;
  category: { id: string; title: string }; // relationship from gallery-category
  image: { url: string };
  originalPrice: string;
  discountedPrice: string;
  rating: number;
  reviews: number;
  duration: string;
  groupSize: string;
  isPopular?: boolean;
  isFavorite?: boolean;
}

interface TravelPackagesSection {
  title: string;
  subtitle: string;
  packages: TravelPackage[];
}

// const travelPackages: TravelPackage[] = [
//   {
//     id: 1,
//     title: "Luxury Maldives Escape",
//     category: "Luxury",
//     image: "/TravelPackages/LuxuryMaldivesEscape.jpg",
//     originalPrice: "₹4,99,999",
//     discountedPrice: "₹3,99,999",
//     rating: 4.9,
//     reviews: 124,
//     duration: "7 Days, 6 Nights",
//     groupSize: "2-4 People",
//     isPopular: true
//   },
//   {
//     id: 2,
//     title: "Alpine Adventure Trek",
//     category: "Adventure",
//     image: "/TravelPackages/AlpineAdventureTrek.jpg",
//     originalPrice: "₹2,79,999",
//     discountedPrice: "₹2,29,999",
//     rating: 4.8,
//     reviews: 89,
//     duration: "10 Days, 9 Nights",
//     groupSize: "8-12 People",
//     isFavorite: true
//   }
// ];

const TravelPackages: React.FC = () => {
  const [section, setSection] = useState<TravelPackagesSection | null>(null)

  useEffect(() => {
    fetch('/my-route/home')
      .then((res) => res.json())
      .then((data) => {
        setSection(data.travelPackagesSection)
      })
  }, [])

  if (!section) return null

  return (
    <section className="py-16 bg-gradient-to-b from-[#2bbdb7]/10 to-white">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Featured Packages Label */}
                      <div className="inline-block bg-[#2bbdb7]/20 text-[#2bbdb7] px-4 py-2 rounded-full text-sm font-medium mb-4">
            Featured Packages
          </div>
          
          {/* Main Title */}
          <h2 className="text-3xl md:text-4xl font-bold text-[#4f52fb] mb-4">
            {section.title}
          </h2>
          
          {/* Description */}
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            {section.subtitle}
            From luxury escapes to thrilling adventures, find your perfect getaway.
          </p>
        </motion.div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {section.packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <div className="group">
                  <Image
                    src={pkg.image?.url}
                    alt={pkg.title}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Popular Tag */}
                  {pkg.isPopular && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  
                  {/* Favorite Icon */}
                  {pkg.isFavorite && (
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <FontAwesomeIcon 
                        icon={faHeart} 
                        className="text-white text-lg"
                      />
                    </div>
                  )}
                  
                  {/* Price Overlay */}
                  <div className="absolute bottom-4 right-4 bg-[#f5f6f6] backdrop-blur-sm rounded-lg p-3 text-white">
                    <div className="text-right">
                      <div className="text-[#9394a1] text-sm line-through">
                        ${pkg.originalPrice}
                      </div>
                      <div className="text-xl text-[#030213] font-bold">
                        ${pkg.discountedPrice}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category and Rating */}
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                    {pkg.category?.title}
                  </span>
                  <div className="flex items-center text-gray-600">
                    <FontAwesomeIcon icon={faStar} className="text-yellow-400 mr-1" />
                    <span className="font-semibold">{pkg.rating}</span>
                    <span className="text-gray-500 ml-1">({pkg.reviews})</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {pkg.title}
                </h3>

                {/* Details */}
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <FontAwesomeIcon icon={faClock} className="mr-2 text-gray-400" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FontAwesomeIcon icon={faUser} className="mr-2 text-gray-400" />
                    <span>{pkg.groupSize}</span>
                  </div>
                </div>

                {/* Book Now Button */}
                <button className="w-full mt-6 bg-[#1c1b2a] hover:bg-[#2bbdb7] text-white py-3 rounded-xl font-semibold transition-colors duration-300">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Packages Button */}
        <motion.div 
          className="text-center mt-12"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <button className="bg-[#f5b033] hover:bg-[#e09a2a] text-white px-8 py-3 rounded-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl">
            View All Packages
          </button>
        </motion.div>

        {/* Custom Trip Planning Banner */}
        <motion.div 
          className="mt-16"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
                      <div className="bg-gradient-to-r from-[#f5b033] to-[#2bbdb7] rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Our travel experts can create a custom package tailored to your preferences, budget, and travel dates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#2bbdb7] hover:bg-gray-50 px-6 py-3 rounded-xl font-semibold transition-colors duration-300 flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faCalendarAlt} />
                <span>Plan Custom Trip</span>
              </button>
              <Link href="/travelwebsite/contactuspage">
                <button className="bg-white text-[#2bbdb7] hover:bg-gray-50 px-6 py-3 rounded-xl font-semibold transition-colors duration-300">
                  Contact Us
                </button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Help Button */}
        <motion.div 
          className="fixed bottom-6 right-6 z-50"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          {/* <button className="bg-gray-800 hover:bg-gray-900 text-white rounded-full p-3 shadow-lg transition-colors duration-300">
            <FontAwesomeIcon icon={faQuestion} className="text-lg" />
          </button> */}
        </motion.div>
      </div>
    </section>
  );
};

export default TravelPackages;
