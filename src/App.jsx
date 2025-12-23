import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <>
      <Helmet>
        <title>ZARVAL S.A.C - Servicios de Mantenimiento Profesional</title>
        <meta name="description" content="ZARVAL S.A.C ofrece servicios expertos de mantenimiento para propiedades residenciales y comerciales. Confíe en nuestro equipo experimentado para todas sus necesidades de mantenimiento." />
      </Helmet>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <Services />
        <About />
        <Contact />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;