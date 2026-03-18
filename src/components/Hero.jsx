import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero - Mantenimiento e Ingenieria Zarval"
    >
      {/* Imagen de fondo como elemento <img> absoluto para evitar tintes o overlays inesperados */}
      <img
        src="/nuevo_fondo_marzo.jpeg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        style={{ mixBlendMode: 'normal', opacity: 1, filter: 'none', WebkitFilter: 'none' }}
      />

      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="max-w-xl sm:-ml-4 md:-ml-8 lg:-ml-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-left"
          >
            <div className="bg-transparent rounded-lg p-2 sm:p-4 inline-flex items-stretch z-20" style={{ textShadow: '0 10px 25px rgba(0,0,0,0.65)' }}>
              <span className="w-2 md:w-3 h-full bg-white mr-4 rounded-sm self-stretch" aria-hidden="true"></span>
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight uppercase" style={{ textShadow: '0 12px 28px rgba(0,0,0,0.75)' }}>
                  <span className="block text-white">MANTENIMIENTO E INGENIERIA</span>
                  <span className="block text-orange-400 md:text-orange-500">ZARVAL S.A.C.</span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-white mb-8 leading-relaxed italic max-w-lg font-semibold" style={{ textShadow: '0 6px 16px rgba(0,0,0,0.6)' }}>
                  Tu socio estratégico en mantenimiento integral. Atención confiable, calidad técnica y resultados que perduran.
                </p>
              </div>
            </div>

            {/* Botones eliminados por petición del usuario */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;