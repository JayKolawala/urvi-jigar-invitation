import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Heart } from 'lucide-react';
import SectionDivider from './SectionDivider';

import coupleSwingImg from '../assets/gallery/couple-swing.jpg';
import brideImg from '../assets/gallery/bride.jpg';
import coupleArchImg from '../assets/gallery/couple-arch.jpg';
import groomImg from '../assets/gallery/groom.jpg';

const photos = [
  {
    id: 1,
    src: coupleSwingImg,
    title: 'Urvi & Jigar',
    subtitle: 'Hand in Hand Forever',
    caption: 'Two hearts embarking on an eternal sacred journey.',
    aspect: 'aspect-[4/5]',
    colSpan: 'md:col-span-5',
    objectPosition: 'object-center',
  },
  {
    id: 2,
    src: coupleArchImg,
    title: 'Better Together',
    subtitle: 'Our Engagement Portrait',
    caption: 'A promise sealed with rings, smiles, and endless love.',
    aspect: 'aspect-[4/3]',
    colSpan: 'md:col-span-7',
    objectPosition: 'object-center',
  },
  {
    id: 3,
    src: brideImg,
    title: 'Urvi',
    subtitle: 'The Radiant Bride',
    caption: 'Grace, warmth, and joy ready for a beautiful new chapter.',
    aspect: 'aspect-[4/5]',
    colSpan: 'md:col-span-6',
    objectPosition: 'object-top',
  },
  {
    id: 4,
    src: groomImg,
    title: 'Jigar',
    subtitle: 'The Royal Groom',
    caption: 'Stepping into forever with love, devotion, and a smile.',
    aspect: 'aspect-[4/5]',
    colSpan: 'md:col-span-6',
    objectPosition: 'object-top',
  },
];

export default function CoupleGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
  };

  const closeLightbox = () => {
    setActivePhotoIndex(null);
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    setActivePhotoIndex((prev) => (prev > 0 ? prev - 1 : photos.length - 1));
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    setActivePhotoIndex((prev) => (prev < photos.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden scroll-mt-16 sm:scroll-mt-20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-ih-gold/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-ih-maroon/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="font-editorial text-[10px] sm:text-xs md:text-sm tracking-[0.3em] uppercase text-ih-maroon font-semibold block mb-2">
            Captured Moments
          </span>
          <h2 className="font-cormorant text-3xl sm:text-5xl md:text-6xl text-ih-ink font-normal">
            Moments of Forever
          </h2>
          <p className="font-cormorant italic text-base sm:text-lg text-ih-ink-muted mt-2 max-w-md mx-auto">
            &ldquo;Every photograph tells the story of our love and cherished celebrations.&rdquo;
          </p>
        </motion.div>

        <SectionDivider className="my-6 sm:my-8" />

        {/* Asymmetrical Luxury Editorial Gallery Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-stretch mt-6">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.7 }}
              className={`${photo.colSpan} flex flex-col`}
            >
              <div
                onClick={() => openLightbox(idx)}
                className="group relative w-full h-full rounded-2xl overflow-hidden bg-ih-ivory-card border-2 border-ih-gold/65 hover:border-ih-maroon/70 shadow-card hover:shadow-luxury transition-all duration-500 cursor-pointer flex flex-col justify-between"
              >
                {/* Photo Container */}
                <div className={`relative w-full ${photo.aspect} overflow-hidden bg-ih-ivory-alt`}>
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className={`w-full h-full object-cover ${photo.objectPosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-108`}
                    loading="lazy"
                  />

                  {/* Gradient Shadow Inset */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ih-velvet/55 via-transparent to-transparent opacity-70 group-hover:opacity-45 transition-opacity" />

                  {/* Hover Zoom Icon Pill */}
                  <div className="absolute top-4 right-4 p-2.5 rounded-full bg-ih-maroon/90 backdrop-blur-md border border-ih-gold text-ih-on-maroon opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-ih-gold pointer-events-none" />
                </div>

                {/* Caption Strip */}
                <div className="p-4 sm:p-5 border-t border-ih-maroon/15 flex flex-col justify-between flex-grow bg-gradient-to-b from-ih-ivory-card to-ih-ivory-alt/65">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-ih-red font-semibold">
                      {photo.subtitle}
                    </span>
                    <Heart className="w-3.5 h-3.5 text-ih-maroon/65 group-hover:text-ih-maroon transition-colors" />
                  </div>
                  <h3 className="font-cormorant text-xl sm:text-2xl text-ih-ink font-semibold mt-1">
                    {photo.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-ih-ink-muted mt-1 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-screen Lightbox Modal */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-ih-ink/90 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Image Lightbox"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 sm:top-8 sm:right-8 z-50 p-2.5 rounded-full bg-ih-maroon/90 border border-ih-gold text-ih-on-maroon hover:bg-ih-gold hover:text-ih-on-gold transition-all cursor-pointer"
              aria-label="Close photo view"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev Photo Button */}
            <button
              onClick={prevPhoto}
              className="absolute left-3 sm:left-6 z-50 p-3 rounded-full bg-ih-maroon/90 border border-ih-gold text-ih-on-maroon hover:bg-ih-gold hover:text-ih-on-gold transition-all cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Photo Button */}
            <button
              onClick={nextPhoto}
              className="absolute right-3 sm:right-6 z-50 p-3 rounded-full bg-ih-maroon/90 border border-ih-gold text-ih-on-maroon hover:bg-ih-gold hover:text-ih-on-gold transition-all cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Active Photo Container */}
            <motion.div
              key={activePhotoIndex}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl max-h-[85vh] flex flex-col items-center justify-center rounded-2xl overflow-hidden border-2 border-ih-gold shadow-2xl bg-ih-velvet"
            >
              <img
                src={photos[activePhotoIndex].src}
                alt={photos[activePhotoIndex].title}
                className="max-w-full max-h-[70vh] object-contain"
              />
              <div className="w-full p-4 sm:p-5 text-center bg-ih-velvet border-t border-ih-gold/40">
                <span className="font-editorial text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-ih-gold font-semibold">
                  {photos[activePhotoIndex].subtitle}
                </span>
                <h3 className="font-cormorant text-2xl text-ih-on-maroon font-semibold mt-0.5">
                  {photos[activePhotoIndex].title}
                </h3>
                <p className="font-cormorant italic text-sm text-ih-on-maroon/80 mt-1">
                  &ldquo;{photos[activePhotoIndex].caption}&rdquo;
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

