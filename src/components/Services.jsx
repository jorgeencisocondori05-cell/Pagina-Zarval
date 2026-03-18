import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {

  const services = [
    {
      image: '/emoji1.png',
      title: 'Pintado',
      slug: 'pintado'
    },
    {
      image: '/emoji2.png',
      title: 'Electricidad',
      slug: 'electricidad'
    },
    {
      image: '/emoji3.png',
      title: 'Gasfitería',
      slug: 'gasfiteria'
    },
    {
      image: '/emoji4.png',
      title: 'Complementarios',
      slug: 'complementarios'
    }
  ];

  return (
    <section id="services" className="py-60" style={{ backgroundColor: '#1c263d' }}>
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-orange-500 mt-2">Nuestros Servicios</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="bg-white rounded-2xl p-12 shadow-lg flex flex-col items-center min-h-[320px] hover:shadow-2xl transition-transform transform hover:-translate-y-1"
            >
              <div>
                <img src={service.image} alt={service.title} className="w-20 h-20 object-contain mb-6" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 text-center mb-6">{service.title}</h3>

              <div>
                <Link to={`/servicios/${service.slug}`} className="mt-4 inline-flex items-center px-8 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition">Ver más</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;