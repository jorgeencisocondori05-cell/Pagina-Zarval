import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Home, Building2, Zap, Droplet, PaintBucket } from 'lucide-react';

const Services = () => {

  const services = [
    {
      icon: Wrench,
      title: 'Mantenimiento General',
      description: 'Soluciones integrales de mantenimiento para todas las necesidades de su propiedad',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Home,
      title: 'Servicios Residenciales',
      description: 'Servicios expertos de mantenimiento y reparación del hogar',
      color: 'from-orange-400 to-orange-500'
    },
    {
      icon: Building2,
      title: 'Instalaciones Comerciales',
      description: 'Mantenimiento profesional para propiedades comerciales',
      color: 'from-orange-600 to-orange-700'
    },
    {
      icon: Zap,
      title: 'Trabajos Eléctricos',
      description: 'Servicios licenciados de instalación y reparación eléctrica',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Droplet,
      title: 'Servicios de Plomería',
      description: 'Soluciones completas de plomería y reparaciones de emergencia',
      color: 'from-orange-400 to-orange-500'
    },
    {
      icon: PaintBucket,
      title: 'Pintura y Acabados',
      description: 'Servicios profesionales de pintura y acabados',
      color: 'from-orange-600 to-orange-700'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Nuestros Servicios</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
            Lo Que Ofrecemos
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Soluciones integrales de mantenimiento adaptadas a sus necesidades
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {service.description}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a href={`/service${index + 1}_1.jpg`} target="_blank" rel="noopener noreferrer">
                  <img src={`/service${index + 1}_1.jpg`} alt={`${service.title} 1`} className="w-full h-20 object-cover rounded-lg hover:opacity-80 transition-opacity" />
                </a>
                <a href={`/service${index + 1}_2.jpg`} target="_blank" rel="noopener noreferrer">
                  <img src={`/service${index + 1}_2.jpg`} alt={`${service.title} 2`} className="w-full h-20 object-cover rounded-lg hover:opacity-80 transition-opacity" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;