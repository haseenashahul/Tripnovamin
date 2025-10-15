'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faVideo } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface YouTubeSection {
  title: string;
  subtitle: string;
  videoUrl: string;
  videoTitle: string;
  videoDescription: string;
  videos: string;
  subscribers: string;
  views: string;
}

const YouTubeVideo: React.FC = () => {
  const [section, setSection] = useState<YouTubeSection | null>(null);

  useEffect(() => {
    fetch('/my-route/home')
      .then((res) => res.json())
      .then((data) => {
        setSection(data.youtubeSection);
      });
  }, []);

  
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      {section && (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            {section.subtitle}
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div 
          className="relative"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {/* Video Wrapper */}
          <div className="relative w-full max-w-4xl mx-auto">
            {/* YouTube Video Embed */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src={section.videoUrl}
                title="Travel Video"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Play Button Overlay (optional decorative element) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
                <FontAwesomeIcon 
                  icon={faPlay} 
                  className="text-white text-2xl"
                />
              </div>
            </div>
          </div>

                     {/* Video Info */}
           <div className="mt-8 text-center">
             <div className="flex items-center justify-center gap-2 mb-4">
               <FontAwesomeIcon icon={faVideo} className="text-[#f5b033] text-xl" />
               <span className="text-gray-600 font-medium">YouTube</span>
             </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {section.videoTitle}
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {section.videoDescription}
            </p>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-12"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
                     <Link href="https://youtube.com/@trip.nomavi?si=B7jus2SrEATg2kOa" target="_blank" rel="noopener noreferrer">
                       <button className="bg-[#f5b033] hover:bg-[#e09a2a] text-white px-8 py-3 rounded-xl font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mx-auto">
                         <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                         </svg>
                         <span>Subscribe to Our Channel</span>
                       </button>
                     </Link>
        </motion.div>

        {/* Video Stats */}
        <motion.div 
          className="mt-8 flex justify-center items-center gap-8 text-gray-500"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-[#2bbdb7]">{section.videos}</div>
            <div className="text-sm">Videos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#2bbdb7]">{section.subscribers}</div>
            <div className="text-sm">Subscribers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#2bbdb7]">{section.views}</div>
            <div className="text-sm">Views</div>
          </div>
        </motion.div>
      </div>
      )}
    </section>
  );
};

export default YouTubeVideo;
