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
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Sobre Nosotros</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
              Su Socio de Mantenimiento de Confianza
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              ZARVAL S.A.C ha brindado servicios excepcionales de mantenimiento por más de 6 años. 
              Nuestro equipo de profesionales calificados se dedica a entregar mano de obra de calidad y 
              servicio confiable para todas sus necesidades de mantenimiento.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Nos enorgullecemos de nuestra atención al detalle, compromiso con la excelencia y 
              enfoque primero en el cliente. Ya sea una pequeña reparación o un proyecto a gran escala, 
              tratamos cada trabajo con el mismo nivel de profesionalismo y cuidado.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-[600px] object-cover"
                alt="Equipo de mantenimiento ZARVAL S.A.C"
               src="/equipo.jpg" />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white"
                >
                  <stat.icon className="w-8 h-8 mb-3" />
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-white/90">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;