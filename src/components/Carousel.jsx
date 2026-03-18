import React from 'react';

const Carousel = ({ images = [] }) => {
  const imgs = images.length ? images : Array.from({ length: 10 }, (_, i) => `/i${i + 1}.png`);
  // Duplicar las imágenes varias veces para efecto infinito más suave
  const loop = [...imgs, ...imgs, ...imgs, ...imgs];

  return (
    <div className="w-full py-16 overflow-hidden bg-white">
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-25% - 0px));
          }
        }
        
        .carousel-wrapper {
          overflow: hidden;
          width: 100%;
        }
        
        .carousel-track {
          display: flex;
          gap: 1rem;
          animation: scroll 40s linear infinite;
          width: fit-content;
        }
        
        .carousel-track:hover {
          animation-play-state: paused;
        }
        
        .carousel-item {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      <div className="carousel-wrapper">
        <div className="carousel-track">
          {loop.map((src, idx) => (
            <div key={`carousel-${idx}`} className="carousel-item w-32 md:w-40 lg:w-48">
              <img 
                src={src} 
                alt={`Logo ${idx}`} 
                className="h-20 md:h-28 lg:h-32 w-auto max-w-full object-contain" 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
