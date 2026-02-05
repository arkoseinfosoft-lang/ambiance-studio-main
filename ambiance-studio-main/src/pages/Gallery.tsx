import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import restaurantInterior from '@/assets/restaurant-interior.jpg';
import dishButterChicken from '@/assets/dish-butter-chicken.jpg';
import dishBiryani from '@/assets/dish-biryani.jpg';
import dishSamosa from '@/assets/dish-samosa.jpg';
import dishPrawns from '@/assets/dish-prawns.jpg';
import AnimatedText from '@/components/ui/AnimatedText';

const galleryImages = [
  { src: gallery1, alt: 'Elegant dining room', category: 'Ambience' },
  { src: dishButterChicken, alt: 'Butter Chicken', category: 'Food' },
  { src: gallery2, alt: 'Fresh naan from tandoor', category: 'Kitchen' },
  { src: restaurantInterior, alt: 'Restaurant interior', category: 'Ambience' },
  { src: dishBiryani, alt: 'Royal Biryani', category: 'Food' },
  { src: gallery3, alt: 'Aromatic spices', category: 'Kitchen' },
  { src: dishSamosa, alt: 'Crispy Samosas', category: 'Food' },
  { src: dishPrawns, alt: 'Tandoori Prawns', category: 'Food' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container-wide">
          <div className="text-center max-w-3xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="caption"
            >
              Visual Journey
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="heading-hero mt-4"
            >
              Our <span className="text-primary">Gallery</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="body-large mt-6"
            >
              A glimpse into the world of Saffron & Sage—our food, our space, 
              and the passion behind every detail.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20 md:pb-28">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {galleryImages.map((image, index) => (
              <AnimatedText key={index} delay={index * 0.05}>
                <motion.button
                  whileHover={{ scale: 0.98 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedImage(image)}
                  className={`relative overflow-hidden rounded-sm cursor-pointer group ${
                    index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  } ${index === 3 ? 'lg:col-span-2' : ''}`}
                >
                  <div className={`aspect-square ${index === 0 ? 'md:aspect-[4/3]' : ''} ${index === 3 ? 'lg:aspect-[2/1]' : ''}`}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <p className="text-white font-serif text-lg">{image.alt}</p>
                    <p className="text-white/70 text-sm">{image.category}</p>
                  </div>
                </motion.button>
              </AnimatedText>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-6 right-6 p-2 text-white hover:text-primary transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </motion.button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-sm"
              onClick={(e) => e.stopPropagation()}
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
            >
              <p className="text-white font-serif text-xl">{selectedImage.alt}</p>
              <p className="text-white/60 text-sm mt-1">{selectedImage.category}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
