'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faWater, 
  faMountain, 
  faCity, 
  faTree, 
  faCompass, 
  faPlane 
} from '@fortawesome/free-solid-svg-icons';

const iconMap: Record<string, any> = {
  faWater: faWater,
  faMountain: faMountain,
  faCity: faCity,
  faTree: faTree,
  faCompass: faCompass,
  faPlane: faPlane,
};

const gridClassMap: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
  6: 'md:grid-cols-6',
  7: 'md:grid-cols-7',
  8: 'md:grid-cols-8',
  9: 'md:grid-cols-9',
  10: 'md:grid-cols-10',
} 

interface Category {
  id?: string;
  name: string;
  description: string;
  icon: string;
  bgColor: string;
}

// const categories: CategoryCard[] = [
//   {
//     id: 1,
//     name: "Beach",
//     description: "Tropical beaches and coastal getaways",
//     icon: faWater,
//     color: "text-[#2bbdb7]",
//     bgColor: "bg-[#2bbdb7]/10"
//   },
//   {
//     id: 2,
//     name: "Mountain",
//     description: "Adventures in peaks and valleys",
//     icon: faMountain,
//     color: "text-[#f5b033]",
//     bgColor: "bg-[#f5b033]/10"
//   },
//   {
//     id: 3,
//     name: "City",
//     description: "Urban exploration and culture",
//     icon: faCity,
//     color: "text-[#2bbdb7]",
//     bgColor: "bg-[#2bbdb7]/10"
//   },
//   {
//     id: 4,
//     name: "Forest",
//     description: "Nature retreats and wildlife",
//     icon: faTree,
//     color: "text-[#f5b033]",
//     bgColor: "bg-[#f5b033]/10"
//   },
//   {
//     id: 5,
//     name: "Adventure",
//     description: "Thrilling outdoor activities",
//     icon: faCompass,
//     color: "text-[#2bbdb7]",
//     bgColor: "bg-[#2bbdb7]/10"
//   },
//   {
//     id: 6,
//     name: "Luxury",
//     description: "Premium travel experiences",
//     icon: faPlane,
//     color: "text-[#f5b033]",
//     bgColor: "bg-[#f5b033]/10"
//   }
// ];

const ExploreByCategory: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [section, setSection] = useState<any>(null);

  useEffect(()=>{
    fetch('/my-route/home')
    .then(res => res.json())
    .then((data)=>{
      setSection(data.categorySection)
      setCategories(data.categorySection?.categories || [])
    })

  },[])

  if (!section) return null;

  return (
    <section className="py-16 bg-[#f9f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div 
          className="text-center mb-12"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {section.title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {section.subtitle}
          </p>
        </motion.div>

        {/* Category Grid */}
        <div className={`grid grid-cols-1 ${gridClassMap[section.gridColumns]} gap-4`}>
          {categories.map((category, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-6 border border-gray-200 transition-all duration-300 cursor-pointer group text-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto"
              style={{ backgroundColor: `${category.bgColor}1A` }}>
                <FontAwesomeIcon 
                  icon={iconMap[category.icon]}
                  style={{ color: category.bgColor }}
                  className="text-2xl"
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-md font-bold text-gray-900 mb-2 group-hover:text-[#2bbdb7] transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-8 h-0.5 rounded-full mx-auto" style={{ backgroundColor: category.bgColor }}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-12"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <button className="bg-[#f5b033] hover:bg-[#e09a2a] text-white px-8 py-3 rounded-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl">
            Explore All Categories
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ExploreByCategory;
