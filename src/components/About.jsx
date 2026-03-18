import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, ThumbsUp } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, value: '6+', label: 'Años de Experiencia' }, // Changed from '15+' to '10+'
    { icon: Users, value: '500+', label: 'Clientes Felices' },
    { icon: ThumbsUp, value: '1000+', label: 'Proyectos Completados' },
    { icon: CheckCircle2, value: '100%', label: 'Tasa de Satisfacción' }
  ];

  const features = [
    'Profesionales licenciados y asegurados',
    'Disponibles para servicios de emergencia',
    'Precios competitivos y cotizaciones',
    'Calidad de mano de obra garantizada',
    'Equipos y técnicas modernas',
    'Compromiso con la satisfacción del cliente'
  ];

  return (
    <section id="about" className="py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-[600px] object-cover"
                alt="Imagen representativa sobre ZARVAL"
                src="/sobreN.jpeg" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-orange-100">
                <Users className="w-7 h-7 text-orange-500" />
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-orange-500 mt-2 mb-6">
              Sobre Nosotros
            </h2>

            <p className="text-lg mb-6 leading-relaxed text-justify" style={{ color: '#323181' }}>
              En <span className="font-bold">ZARVAL S.A.C.</span>, brindamos soluciones técnicas de mantenimiento con enfoque estratégico, atención confiable y resultados que perduran. Con más de seis años de experiencia en el sector, nos especializamos en intervenciones preventivas, correctivas y proyectos de mejora para instalaciones eléctricas, sanitarias, civiles y complementarias.
            </p>


          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;