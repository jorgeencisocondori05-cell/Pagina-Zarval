import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';

const SERVICE_MAP = {
  pintado: 'Pintado',
  electricidad: 'Electricidad',
  gasfiteria: 'Gasfitería',
  complementarios: 'Complementarios'
};

const ServiceDetail = () => {
  const { service } = useParams();
  const title = SERVICE_MAP[service] || 'Servicio';

  return (
    <main>
      <Helmet>
        <title>ZARVAL S.A.C - {title}</title>
        <meta name="description" content={`Detalle del servicio ${title} ofrecido por ZARVAL S.A.C`} />
      </Helmet>

      {service === 'pintado' ? (
        <>
          {/* Franja naranja con título centrado y Imagen5 como cuarto de círculo */}
          <section className="w-full relative overflow-hidden" style={{ backgroundColor: '#ff7a1a', height: 'clamp(250px, 35vh, 400px)' }}>
            <div className="container mx-auto h-full flex items-center justify-center px-4 md:px-6">
              <h1 style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 700 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center">
                <div>SERVICIO</div>
                <div>DE PINTADO</div>
              </h1>
            </div>

            {/* Imagen5 mostrada como primer cuadrante (quarter) usando SVG clipPath */}
            <div className="hidden sm:block absolute inset-y-0 right-0 overflow-hidden z-10 w-40 sm:w-56 md:w-72 lg:w-96" aria-hidden="true">
              <img src="/Imagen5.png" alt="" className="absolute right-0 top-0 bottom-0 h-full w-auto max-w-none object-cover object-right" />
            </div>
          </section>

          {/* Contenido blanco con Imagen3 a la izquierda (30%) y texto a la derecha */}
          <section className="bg-white min-h-[720px]" style={{ marginTop: '-4px' }}>
            <div className="container mx-auto px-4 grid md:grid-cols-12 gap-8 items-stretch h-full py-12">
              <div className="md:col-span-5 flex justify-center md:justify-start h-full">
                <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-4">
                  <div className="sm:row-span-2 sm:col-span-1 overflow-hidden rounded-lg shadow-2xl h-64 sm:h-auto">
                    <img src="/Imagen3.png" alt="Pintado 1" className="w-full h-full object-cover" />
                  </div>

                  <div className="overflow-hidden rounded-lg shadow-2xl h-32 sm:h-auto">
                    <img src="/final4.jpg" alt="Pintado 2" className="w-full h-full object-cover" />
                  </div>

                  <div className="overflow-hidden rounded-lg shadow-2xl h-32 sm:h-auto">
                    <img src="/final5.jpg" alt="Pintado 3" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 text-base md:text-lg leading-relaxed flex flex-col justify-center text-justify" style={{ color: '#323181' }}>
                <p className="mb-4">En <strong>ZARVAL</strong> ofrecemos soluciones profesionales de pintado para interiores, exteriores y estructuras metálicas, garantizando acabados duraderos y estéticos. Nuestro servicio incluye:</p>

                <ul className="list-disc ml-6 space-y-3">
                  <li><strong>Preparación de superficies:</strong> limpieza, lijado y aplicación de imprimantes anticorrosivos.</li>
                  <li><strong>Pintado de paredes:</strong> con materiales de alta calidad que aseguran resistencia, uniformidad y fácil mantenimiento.</li>
                  <li><strong>Protección de estructuras metálicas:</strong> aplicación de recubrimientos especializados contra la corrosión y el desgaste.</li>
                  <li><strong>Cumplimiento técnico y normativo:</strong> procesos seguros, eficientes y alineados con estándares de calidad.</li>
                </ul>

                <p className="mt-4">Con este servicio, <strong>ZARVAL</strong> S.A.C asegura ambientes renovados, mayor vida útil de las estructuras y una presentación impecable para cada proyecto.</p>

                <div className="mt-6">
                  <Link to="/" className="text-orange-500 font-semibold">← Volver al inicio</Link>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : service === 'electricidad' ? (
        <>
          {/* Franja naranja con título centrado e Imagen6 a la izquierda */}
          <section className="w-full relative overflow-hidden" style={{ backgroundColor: '#ff7a1a', height: 'clamp(250px, 35vh, 400px)' }}>
            <div className="container mx-auto h-full flex items-center justify-center px-4 md:px-6">
              <h1 style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 700 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center">
                <div>SERVICIO</div>
                <div>DE ELECTRICIDAD</div>
              </h1>
            </div>

            {/* Imagen6 mostrada en la izquierda */}
            <div className="hidden sm:block absolute inset-y-0 left-0 overflow-hidden z-10 w-40 sm:w-56 md:w-72 lg:w-96" aria-hidden="true">
              <img src="/Imagen6.png" alt="" className="absolute left-0 top-0 bottom-0 h-full w-auto max-w-none object-cover object-left" />
            </div>
          </section>

          {/* Contenido blanco con texto a la izquierda e Imagen13 a la derecha */}
          <section className="bg-white min-h-[720px]" style={{ marginTop: '-4px' }}>
            <div className="container mx-auto px-4 grid md:grid-cols-12 gap-8 items-stretch h-full py-12">
              <div className="md:col-span-7 text-base md:text-lg leading-relaxed flex flex-col justify-center text-justify" style={{ color: '#323181' }}>
                <p className="mb-4"><strong>ZARVAL</strong> ofrece <strong>soluciones integrales en electricidad</strong> para <strong>empresas y hogares</strong>, garantizando seguridad, eficiencia y cumplimiento normativo.</p>

                <p className="mb-4">Nuestros servicios incluyen instalación de sistemas eléctricos, mantenimiento preventivo y correctivo, reparación de fallas, ampliación de redes y asesoría técnica especializada.</p>

                <p>Trabajamos con materiales certificados y personal capacitado, asegurando continuidad operativa y confianza en cada proyecto.</p>

                <div className="mt-6">
                  <Link to="/" className="text-orange-500 font-semibold">← Volver al inicio</Link>
                </div>
              </div>

              <div className="md:col-span-5 flex justify-center md:justify-end items-center">
                <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-4">
                  <div className="sm:row-span-2 sm:col-span-1 overflow-hidden rounded-lg shadow-2xl h-64 sm:h-auto">
                    <img src="/Imagen13.png" alt="Electricidad 1" className="w-full h-full object-cover" />
                  </div>

                  <div className="overflow-hidden rounded-lg shadow-2xl h-32 sm:h-auto">
                    <img src="/final1.jpg" alt="Electricidad 2" className="w-full h-full object-cover" />
                  </div>

                  <div className="overflow-hidden rounded-lg shadow-2xl h-32 sm:h-auto">
                    <img src="/final2.jpg" alt="Electricidad 3" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : service === 'gasfiteria' ? (
        <>
          {/* Franja naranja con título centrado e Imagen7 como cuarto de círculo */}
          <section className="w-full relative overflow-hidden" style={{ backgroundColor: '#ff7a1a', height: 'clamp(250px, 35vh, 400px)' }}>
            <div className="container mx-auto h-full flex items-center justify-center px-4 md:px-6">
              <h1 style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 700 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center">
                <div>SERVICIO</div>
                <div>DE GASFITERÍA</div>
              </h1>
            </div>

            {/* Imagen7 mostrada como primer cuadrante (quarter) usando SVG clipPath */}
            <div className="hidden sm:block absolute inset-y-0 right-0 overflow-hidden z-10 w-40 sm:w-56 md:w-72 lg:w-96" aria-hidden="true">
              <img src="/Imagen7.png" alt="" className="absolute right-0 top-0 bottom-0 h-full w-auto max-w-none object-cover object-right" />
            </div>
          </section>

          {/* Contenido blanco con Imagen4 a la izquierda (30%) y texto a la derecha */}
          <section className="bg-white min-h-[720px]" style={{ marginTop: '-4px' }}>
            <div className="container mx-auto px-4 grid md:grid-cols-12 gap-8 items-stretch h-full py-12">
              <div className="md:col-span-5 flex justify-center md:justify-start h-full">
                <div className="w-full h-full grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-4">
                  <div className="sm:row-span-2 sm:col-span-1 overflow-hidden rounded-lg shadow-2xl h-64 sm:h-auto">
                    <img src="/gasfi.jpeg" alt="Gasfitería 1" className="w-full h-full object-cover" />
                  </div>

                  <div className="overflow-hidden rounded-lg shadow-2xl h-32 sm:h-auto">
                    <img src="/ulti2.jpeg" alt="Gasfitería 2" className="w-full h-full object-cover" />
                  </div>

                  <div className="overflow-hidden rounded-lg shadow-2xl h-32 sm:h-auto">
                    <img src="/ulti1.jpeg" alt="Gasfitería 3" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 text-base md:text-lg leading-relaxed flex flex-col justify-center text-justify" style={{ color: '#323181' }}>
                <p className="mb-4"><strong>ZARVAL</strong> brinda <strong>soluciones completas en gasfitería</strong>, orientadas a garantizar instalaciones seguras, eficientes y duraderas.</p>

                <p className="mb-4">Ofrecemos <strong>mantenimiento preventivo y correctivo</strong> de redes de agua y desagüe, reparación de fugas, instalación de sanitarios y accesorios, así como proyectos de ampliación y mejora de sistemas hidráulicos.</p>

                <p className="mb-4">Nuestro equipo técnico trabaja con materiales certificados y procedimientos estandarizados, asegurando calidad, cumplimiento normativo y confianza en cada servicio.</p>

                <div className="mt-6">
                  <Link to="/" className="text-orange-500 font-semibold">← Volver al inicio</Link>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : service === 'complementarios' ? (
        <>
          {/* Franja naranja con título centrado e Imagen8 a la izquierda */}
          <section className="w-full relative overflow-hidden" style={{ backgroundColor: '#ff7a1a', height: 'clamp(250px, 35vh, 400px)' }}>
            <div className="container mx-auto h-full flex items-center justify-center px-4 md:px-6">
              <h1 style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 700 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center">
                <div>SERVICIO</div>
                <div>COMPLEMENTARIOS</div>
              </h1>
            </div>

            {/* Imagen8 mostrada a la izquierda */}
            <div className="hidden sm:block absolute inset-y-0 left-0 overflow-hidden z-10 w-40 sm:w-56 md:w-72 lg:w-96" aria-hidden="true">
              <img src="/Imagen8.png" alt="" className="absolute left-0 top-0 bottom-0 h-full w-auto max-w-none object-cover object-left" />
            </div>
          </section>

          {/* Contenido blanco con texto a la izquierda y collage de 4 imágenes a la derecha */}
          <section className="bg-white min-h-[720px]" style={{ marginTop: '-4px' }}>
            <div className="container mx-auto px-4 grid md:grid-cols-12 gap-8 items-stretch h-full py-12">
              <div className="md:col-span-6 text-base md:text-lg leading-relaxed flex flex-col justify-center text-justify" style={{ color: '#323181' }}>
                <p className="mb-4">En <strong>ZARVAL</strong> ampliamos nuestras soluciones de mantenimiento y construcción con una gama de servicios complementarios, diseñados para cubrir necesidades específicas de nuestros clientes:</p>

                <ul className="list-disc ml-6 space-y-3">
                  <li><strong>Soldadura y estructuras metálicas:</strong> fabricación, reparación y refuerzo de piezas metálicas con acabados seguros y resistentes.</li>
                  <li><strong>Drywall y acabados interiores:</strong> instalación de tabiques, cielos rasos y revestimientos que optimizan la estética y funcionalidad de los espacios.</li>
                  <li><strong>Limpieza y acondicionamiento:</strong> servicios integrales de higiene y mantenimiento para ambientes laborales y residenciales.</li>
                  <li><strong>Laminado y colocación de espejos:</strong> soluciones decorativas y funcionales que aportan modernidad y estilo.</li>
                  <li><strong>Reparaciones menores y mantenimiento general:</strong> trabajos de albañilería, pintura y retoques que garantizan ambientes en óptimas condiciones.</li>
                </ul>

                <p className="mt-4">Con estos servicios, <strong>ZARVAL</strong> se convierte en un aliado integral, ofreciendo soluciones completas que van más allá del mantenimiento tradicional, asegurando calidad, seguridad y presentación en cada proyecto.</p>

                <div className="mt-6">
                  <Link to="/" className="text-orange-500 font-semibold">← Volver al inicio</Link>
                </div>
              </div>

              {/* Collage de 4 imágenes */}
              <div className="md:col-span-6 flex justify-center md:justify-end h-full">
                <div className="grid grid-cols-2 gap-0 w-full max-w-lg h-auto aspect-square shadow-lg rounded-lg overflow-hidden">
                  <div className="overflow-hidden">
                    <img src="/Imagen9.png" alt="Servicio complementario 1" className="w-full h-full object-cover" />
                  </div>
                  <div className="overflow-hidden">
                    <img src="/Imagen10.png" alt="Servicio complementario 2" className="w-full h-full object-cover" />
                  </div>
                  <div className="overflow-hidden">
                    <img src="/Imagen11.png" alt="Servicio complementario 3" className="w-full h-full object-cover" />
                  </div>
                  <div className="overflow-hidden">
                    <img src="/Imagen12.png" alt="Servicio complementario 4" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        // Default layout for other services
        <>
          <section className="w-full" style={{ backgroundColor: '#ff7a1a', height: '35vh' }}>
            <div className="container mx-auto h-full flex items-center">
              <h1 className="text-4xl md:text-6xl font-extrabold text-white">{title}</h1>
            </div>
          </section>

          <section className="py-20 container mx-auto px-4">
            <p className="text-gray-700 text-lg leading-relaxed">
              Aquí puedes añadir la descripción completa del servicio <strong>{title}</strong>. Incluye ventajas, alcances, casos de uso y cómo solicitarlo.
            </p>

            <div className="mt-8">
              <Link to="/" className="text-orange-500 font-semibold">← Volver al inicio</Link>
            </div>
          </section>
        </>
      )}
    </main>
  );
};

export default ServiceDetail;
