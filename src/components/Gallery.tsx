import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY } from "../data";

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const openLightbox = (imgId: string) => {
    const indexInGallery = GALLERY.findIndex(item => item.id === imgId);
    if (indexInGallery !== -1) {
      setActiveImageIndex(indexInGallery);
    }
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const navNext = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % GALLERY.length);
    }
  };

  const navPrev = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + GALLERY.length) % GALLERY.length);
    }
  };

  return (
    <section id="galeria" className="relative py-24 sm:py-32 bg-zinc-950 overflow-hidden">
      
      {/* Visual background accents */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-amber-605/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-full">
            EXPLORE O TEMPLO
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase mt-4 mb-6">
            Nossa Galeria de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 font-extrabold">
              Fotos & Instrutores
            </span>
          </h2>
          <p className="text-zinc-400 text-base max-w-2xl mx-auto leading-relaxed">
            Navegue pelas fotos oficiais da Coliseum e sinta a atmosfera, a ordem e os equipamentos biomecânicos dedicados à sua evolução física.
          </p>
        </div>

        {/* Grid Masonry Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-grid">
          <AnimatePresence mode="popLayout">
            {GALLERY.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-pointer aspect-video sm:aspect-square overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/60 shadow-lg"
                onClick={() => openLightbox(item.id)}
              >
                {/* Gym Image */}
                <picture>
                  <img
                    src={item.imageUrl}
                    alt={item.caption || item.category}
                    className="w-full h-full object-cover transition-transform duration-500 scale-100 group-hover:scale-105"
                    decoding="async"
                  />
                </picture>

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Content shown only on hover */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-amber-400 font-mono text-xs uppercase font-bold tracking-widest bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-md self-start mb-2">
                    {item.category}
                  </span>
                  <p className="text-white text-sm font-semibold leading-relaxed mb-1">
                    {item.caption}
                  </p>
                  <div className="flex items-center gap-1.5 text-zinc-400 text-[11px] group-hover:text-amber-400 transition-colors mt-2 font-semibold">
                    <Maximize2 className="h-3 w-3" />
                    <span>Clique para ampliar</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8"
            onClick={closeLightbox}
          >
            {/* Close trigger button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white bg-zinc-900/80 p-3 rounded-full border border-zinc-800 transition-colors z-50 cursor-pointer"
              aria-label="Fecar Lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation Left trigger button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navPrev();
              }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white bg-zinc-900/80 p-3.5 rounded-full border border-zinc-800 transition-all z-10 cursor-pointer hover:scale-105 active:scale-95"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Image Wrap */}
            <div
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center justify-center bg-transparent"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={activeImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                src={GALLERY[activeImageIndex].imageUrl}
                alt={GALLERY[activeImageIndex].caption || GALLERY[activeImageIndex].category}
                className="max-w-full max-h-[70vh] object-contain rounded-2xl border border-zinc-800/60 shadow-2xl"
                decoding="async"
              />

              {/* Caption Description in modal */}
              <div className="mt-4 text-center max-w-2xl">
                <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider bg-amber-400/10 border border-amber-400/20 px-2 py-1 rounded-md mb-2 inline-block">
                  {GALLERY[activeImageIndex].category}
                </span>
                <p className="text-white text-base font-semibold leading-relaxed">
                  {GALLERY[activeImageIndex].caption}
                </p>
                <p className="text-zinc-500 text-xs mt-1">
                  Foto {activeImageIndex + 1} de {GALLERY.length}
                </p>
              </div>
            </div>

            {/* Navigation Right trigger button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navNext();
              }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white bg-zinc-900/80 p-3.5 rounded-full border border-zinc-800 transition-all z-10 cursor-pointer hover:scale-105 active:scale-95"
              aria-label="Seguinte"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      
    </section>
  );
}
