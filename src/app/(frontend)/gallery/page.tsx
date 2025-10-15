'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faTimes, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';

interface GalleryCategory{
  id:string;
  name:string ;
}

interface GalleryImage {
  id: string;
  image: { url: string };
  category: GalleryCategory;
  location: string;
  title: string;
}

// const galleryImages: GalleryImage[] = [
//   {
//     id: 1,
//     src: "/gallery/santorini.jpg",
//     alt: "Santorini Sunset",
//     category: "beach",
//     location: "Santorini, Greece",
//     title: "Stunning Sunset Views"
//   },
//   {
//     id: 2,
//     src: "/gallery/swissalps.jpg",
//     alt: "Mountain Peak",
//     category: "mountain",
//     location: "Swiss Alps",
//     title: "Alpine Adventure"
//   },
//   {
//     id: 3,
//     src: "/gallery/tokyo.jpg",
//     alt: "City Skyline",
//     category: "city",
//     location: "Tokyo, Japan",
//     title: "Urban Exploration"
//   },
//   {
//     id: 4,
//     src: "/gallery/maldives.jpg",
//     alt: "Tropical Beach",
//     category: "beach",
//     location: "Maldives",
//     title: "Paradise Found"
//   },
//   {
//     id: 5,
//     src: "/gallery/amazonforest.jpg",
//     alt: "Forest Trail",
//     category: "nature",
//     location: "Amazon Rainforest",
//     title: "Nature's Path"
//   },
//   {
//     id: 6,
//     src: "/gallery/saharadesert.jpg",
//     alt: "Desert Landscape",
//     category: "adventure",
//     location: "Sahara Desert",
//     title: "Desert Expedition"
//   },
//   {
//     id: 7,
//     src: "/gallery/borabora.jpg",
//     alt: "Luxury Resort",
//     category: "luxury",
//     location: "Bali, Indonesia",
//     title: "Luxury Retreat"
//   },
//   {
//     id: 8,
//     src: "/gallery/rome.jpg",
//     alt: "Historic Architecture",
//     category: "culture",
//     location: "Rome, Italy",
//     title: "Ancient Wonders"
//   },
//   {
//     id: 9,
//     src: "/gallery/iceland.jpg",
//     alt: "Aurora Borealis",
//     category: "adventure",
//     location: "Iceland",
//     title: "Northern Lights"
//   },
//   {
//     id: 10,
//     src: "/gallery/borabora.jpg",
//     alt: "Crystal Clear Waters",
//     category: "beach",
//     location: "Bora Bora",
//     title: "Crystal Waters"
//   },
//   {
//     id: 11,
//     src: "/gallery/CanadianRockies.jpg",
//     alt: "Mountain Lake",
//     category: "mountain",
//     location: "Canadian Rockies",
//     title: "Mountain Reflections"
//   },
//   {
//     id: 12,
//     src: "/gallery/Marrakech.jpg",
//     alt: "Street Market",
//     category: "culture",
//     location: "Marrakech, Morocco",
//     title: "Colorful Markets"
//   }
// ];

// const categories = [
//   { id: 'all', name: 'All' },
//   { id: 'beach', name: 'Beach' },
//   { id: 'mountain', name: 'Mountain' },
//   { id: 'city', name: 'City' },
//   { id: 'nature', name: 'Nature' },
//   { id: 'adventure', name: 'Adventure' },
//   { id: 'luxury', name: 'Luxury' },
//   { id: 'culture', name: 'Culture' }
// ];

const TravelGallery: React.FC = () => {
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [section, setSection] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    fetch('/my-route/home')
      .then((res) => res.json())
      .then((data) => {
        const gallery = data.gallerySection || {};
        const galleryImages = gallery.images || [];
        setSection(gallery);

        // Build unique category list from images
        const cats = Array.from(
          new Set(galleryImages.map((img: any) => img.category?.name))
        )
          .filter((name): name is string => typeof name === 'string' && !!name)
          .map((name) => ({ id: name.toLowerCase(), name }));

        setCategories([{ id: 'all', name: 'All' }, ...cats]);
        setImages(galleryImages);
      });
  }, []);
 

  const filteredImages = images.filter((img) =>
    selectedCategory === 'all'
      ? true
      : img.category?.name.toLowerCase() === selectedCategory
  );

  const openModal = (image: GalleryImage) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {section && (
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
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed mb-8">
            {section.subtitle}
          </p>
          
          
        </motion.div>
        )}

        {/* Search and Filter */}
        <motion.div 
          className="mb-8"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Search Bar */}
          {/* <div className="relative max-w-md mx-auto mb-6">
            <FontAwesomeIcon 
              icon={faSearch} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2bbdb7] focus:border-transparent"
            />
          </div> */}

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-[#f5b033] text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {(category.name).charAt(0).toUpperCase() + (category.name).slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <AnimatePresence mode="wait">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => openModal(image)}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="aspect-square relative">
                    <Image
                      src={image.image.url}
                      alt={image.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300">
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                          <FontAwesomeIcon icon={faSearch} className="text-white text-xl" />
                        </div>
                      </div>
                    </div>

                    {/* Location Badge */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="text-red-500" />
                        <span>{image.location}</span>
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 bg-[#2bbdb7] text-white px-2 py-1 rounded-full text-xs font-medium">
                      {image.category?.name}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Explore Gallery Button */}
        <motion.button
            onClick={() => {
              const galleryGrid = document.querySelector('.grid');
              if (galleryGrid) {
                galleryGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="bg-[#f5b033] hover:bg-[#e09a2a] text-white px-8 py-3 rounded-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mx-auto mt-12"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            
            <span>Explore Gallery</span>
          </motion.button>

        {/* No Results */}
        {filteredImages.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-500 text-lg">No images found matching your criteria.</p>
          </motion.div>
        )}

        {/* Image Counter */}
        {/* <motion.div 
          className="text-center mt-8 text-gray-600"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-sm">
            Showing {filteredImages.length} of {galleryImages.length} images
          </p>
        </motion.div> */}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors duration-300"
              >
                <FontAwesomeIcon icon={faTimes} className="text-white text-xl" />
              </button>

              {/* Image */}
              <div className="relative aspect-video">
                <Image
                  src={selectedImage.image.url}
                  alt={selectedImage.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Image Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedImage.title}
                </h3>
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-red-500" />
                  <span>{selectedImage.location}</span>
                </div>
                <p className="text-gray-600">
                  Experience the beauty and wonder of this incredible destination. 
                  Each image tells a story of adventure, culture, and unforgettable memories.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TravelGallery;
