import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Video } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/people/ZARVAL-SAC/100089829405504/', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/ZARVALSAC/', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/ZARVAL-SAC-299993370/', label: 'LinkedIn' },
    { icon: Video, href: 'https://www.tiktok.com/@ZARVAL16?_r=1&_t=ZS-92RDCtF4cGf', label: 'TikTok' }
  ];

  const quickLinks = [
    { text: 'Servicios', href: '#services' },
    { text: 'Sobre Nosotros', href: '#about' },
    { text: 'Contacto', href: '#contact' }
  ];

  const services = [
    'Mantenimiento General',
    'Servicios Residenciales',
    'Instalaciones Comerciales',
    'Trabajos Eléctricos',
    'Servicios de Plomería',
    'Pintura y Acabados'
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <img
                src="/logo.jpg"
                alt="ZARVAL S.A.C Logo"
                className="w-10 h-10 rounded-lg"
              />
              <span className="text-2xl font-bold">
                ZARVAL <span className="text-orange-500">S.A.C</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Servicios de mantenimiento profesional en los que puede confiar. Excelencia en cada proyecto, compromiso en cada servicio.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-lg font-bold mb-6 block">Enlaces Rápidos</span>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-gray-400 hover:text-orange-500 transition-colors"
                >
                  {link.text}
                </a>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-lg font-bold mb-6 block">Nuestros Servicios</span>
            <nav className="space-y-3">
              {services.map((service, index) => (
                <span
                  key={index}
                  className="block text-gray-400"
                >
                  {service}
                </span>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="text-lg font-bold mb-6 block">Información de Contacto</span>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">944968036</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">ventas@ZARVAL.pe</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">Cerca de Portada del Sol 290 -296, Lima 15009</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} ZARVAL S.A.C. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <span className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                Política de Privacidad
              </span>
              <span className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                Términos de Servicio
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;