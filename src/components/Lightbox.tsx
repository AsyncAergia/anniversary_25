import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

type LightboxProps = {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
};

export default function Lightbox({ isOpen, images, currentIndex, onClose, onNavigate }: LightboxProps) {
  
  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + images.length) % images.length);
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-white text-4xl p-4 z-50 font-light"
          >
            &times;
          </button>

          {/* Previous Button */}
          {images.length > 1 && (
            <button 
              onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
              className="absolute left-4 md:left-10 text-white/50 hover:text-white text-5xl p-4 z-50"
            >
              &#8249;
            </button>
          )}

          {/* Image Display */}
          <div className="relative w-full h-full max-w-5xl max-h-[85vh] p-4 flex items-center justify-center pointer-events-none">
            <motion.img
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              src={images[currentIndex]}
              alt={`Gallery image ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain pointer-events-auto shadow-2xl"
            />
          </div>

          {/* Next Button */}
          {images.length > 1 && (
            <button 
              onClick={() => onNavigate((currentIndex + 1) % images.length)}
              className="absolute right-4 md:right-10 text-white/50 hover:text-white text-5xl p-4 z-50"
            >
              &#8250;
            </button>
          )}

          {/* Dots Indicator */}
          {images.length > 1 && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
              {images.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-white' : 'bg-white/30'}`}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
