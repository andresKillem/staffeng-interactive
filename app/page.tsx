'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Circle } from 'lucide-react';
import { arquetipos, pilaresOperativos, guias, historias, preguntasFrecuentes, sobreElLibro } from '@/lib/data';

export default function Home() {
  const [slideActual, setSlideActual] = useState(0);

  const slides = [
    // Slide 1: Portada
    {
      tipo: 'portada',
      titulo: 'Staff Engineer',
      subtitulo: sobreElLibro.tagline,
      autor: `Por ${sobreElLibro.autor}`,
    },
    // Slide 2: Contexto
    {
      tipo: 'contenido',
      titulo: 'El Contexto de Carrera',
      contenido: sobreElLibro.contextoCarrera,
      puntos: null,
    },
    // Slide 3: Introducción a Arquetipos
    {
      tipo: 'seccion',
      titulo: '4 Arquetipos de Staff Engineer',
      subtitulo: 'Diferentes formas de aportar valor al nivel Staff',
    },
    // Slides 4-7: Arquetipos
    ...arquetipos.map((arq) => ({
      tipo: 'arquetipo',
      data: arq,
    })),
    // Slide 8: Introducción a Pilares
    {
      tipo: 'seccion',
      titulo: '8 Pilares Operativos',
      subtitulo: 'Framework esencial para operar al nivel Staff',
    },
    // Slides 9-16: Pilares Operativos
    ...pilaresOperativos.map((pilar) => ({
      tipo: 'pilar',
      data: pilar,
    })),
    // Slide 17: Introducción a Guías
    {
      tipo: 'seccion',
      titulo: 'Guías Prácticas',
      subtitulo: 'Navegando el camino hacia Staff Engineer',
    },
    // Slides 18-29: Guías
    ...guias.map((guia) => ({
      tipo: 'guia',
      data: guia,
    })),
    // Slide 30: Introducción a Historias
    {
      tipo: 'seccion',
      titulo: 'Historias Reales',
      subtitulo: 'Lecciones de Staff Engineers en la industria',
    },
    // Slides 31-35: Historias
    ...historias.map((historia) => ({
      tipo: 'historia',
      data: historia,
    })),
    // Slide 36: FAQ
    {
      tipo: 'faq',
      titulo: 'Preguntas Frecuentes',
      data: preguntasFrecuentes,
    },
    // Slide 37: Cierre
    {
      tipo: 'cierre',
      titulo: '¿Es el camino Staff para ti?',
      puntos: sobreElLibro.objetivos,
    },
  ];

  const totalSlides = slides.length;
  const slideActiva = slides[slideActual];

  const siguiente = () => {
    if (slideActual < totalSlides - 1) {
      setSlideActual(slideActual + 1);
    }
  };

  const anterior = () => {
    if (slideActual > 0) {
      setSlideActual(slideActual - 1);
    }
  };

  const irASlide = (index: number) => {
    setSlideActual(index);
  };

  return (
    <div className="min-h-screen bg-white text-deuna-dark">
      {/* Contador de Slides */}
      <div className="fixed top-6 right-6 z-50 text-sm font-mono text-gray-400">
        {slideActual + 1} / {totalSlides}
      </div>

      {/* Contenedor Principal del Slide */}
      <div className="min-h-screen flex items-center justify-center p-8 md:p-16">
        <div className="w-full max-w-6xl">
          {/* Renderizado condicional según tipo de slide */}

          {/* PORTADA */}
          {slideActiva.tipo === 'portada' && (
            <div className="text-center space-y-8 animate-fade-in">
              <h1 className="text-7xl md:text-9xl font-bold text-deuna-dark">
                {slideActiva.titulo}
              </h1>
              <p className="text-3xl md:text-5xl text-deuna-blue italic">
                {slideActiva.subtitulo}
              </p>
              <p className="text-2xl text-gray-600 mt-12">
                {slideActiva.autor}
              </p>
            </div>
          )}

          {/* SECCIÓN */}
          {slideActiva.tipo === 'seccion' && (
            <div className="text-center space-y-6 animate-fade-in">
              <div className="w-24 h-1 bg-deuna-orange mx-auto mb-8"></div>
              <h2 className="text-6xl md:text-8xl font-bold text-deuna-dark">
                {slideActiva.titulo}
              </h2>
              <p className="text-2xl md:text-3xl text-deuna-blue">
                {slideActiva.subtitulo}
              </p>
            </div>
          )}

          {/* CONTENIDO */}
          {slideActiva.tipo === 'contenido' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-5xl md:text-6xl font-bold text-deuna-dark border-l-8 border-deuna-orange pl-8">
                {slideActiva.titulo}
              </h2>
              <p className="text-2xl md:text-3xl text-gray-700 leading-relaxed pl-8">
                {slideActiva.contenido}
              </p>
            </div>
          )}

          {/* ARQUETIPO */}
          {slideActiva.tipo === 'arquetipo' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center gap-6 border-b-4 border-deuna-orange pb-6">
                <div className="text-7xl">{slideActiva.data.nombre}</div>
                <h2 className="text-6xl font-bold text-deuna-dark">
                  {slideActiva.data.nombre}
                </h2>
              </div>

              <p className="text-2xl text-gray-700 leading-relaxed">
                {slideActiva.data.definicion}
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="slide-card p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-deuna-blue mb-4">Características</h3>
                  <ul className="space-y-3">
                    {slideActiva.data.caracteristicas.map((car: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <Circle className="w-3 h-3 fill-deuna-orange text-deuna-orange mt-1.5 flex-shrink-0" />
                        <span className="text-lg text-gray-700">{car}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="slide-card p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-deuna-blue mb-4">Actividades</h3>
                  <ul className="space-y-3">
                    {slideActiva.data.actividades.map((act: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <Circle className="w-3 h-3 fill-deuna-blue text-deuna-blue mt-1.5 flex-shrink-0" />
                        <span className="text-lg text-gray-700">{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-6 mt-8">
                <div className="slide-card p-4 rounded flex-1">
                  <span className="text-sm font-semibold text-deuna-orange">Relaciones</span>
                  <p className="text-gray-700">{slideActiva.data.relaciones}</p>
                </div>
                <div className="slide-card p-4 rounded flex-1">
                  <span className="text-sm font-semibold text-deuna-blue">Visibilidad</span>
                  <p className="text-gray-700">{slideActiva.data.visibilidad}</p>
                </div>
              </div>
            </div>
          )}

          {/* PILAR */}
          {slideActiva.tipo === 'pilar' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-baseline gap-4">
                <span className="text-6xl font-bold text-deuna-orange">#{slideActiva.data.id}</span>
                <h2 className="text-5xl md:text-6xl font-bold text-deuna-dark">
                  {slideActiva.data.titulo}
                </h2>
              </div>

              <p className="text-xl text-deuna-blue italic pl-20">
                {slideActiva.data.descripcion}
              </p>

              <div className="pl-20 space-y-6">
                <p className="text-2xl text-gray-700 leading-relaxed">
                  {slideActiva.data.contenido}
                </p>

                {slideActiva.data.principios && (
                  <div className="slide-card p-8 rounded-lg">
                    <h3 className="text-xl font-bold text-deuna-dark mb-4">Principios Clave</h3>
                    <ul className="space-y-3">
                      {slideActiva.data.principios.map((principio: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                          <Circle className="w-3 h-3 fill-deuna-orange text-deuna-orange mt-1.5 flex-shrink-0" />
                          <span className="text-lg text-gray-700">{principio}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {slideActiva.data.componentes && (
                  <div className="slide-card p-8 rounded-lg">
                    <h3 className="text-xl font-bold text-deuna-dark mb-4">Componentes</h3>
                    <ul className="space-y-3">
                      {slideActiva.data.componentes.map((comp: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                          <Circle className="w-3 h-3 fill-deuna-blue text-deuna-blue mt-1.5 flex-shrink-0" />
                          <span className="text-lg text-gray-700">{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {slideActiva.data.enfoques && (
                  <div className="grid grid-cols-2 gap-4">
                    {slideActiva.data.enfoques.map((enfoque: string, i: number) => (
                      <div key={i} className="slide-card p-4 rounded">
                        <span className="text-gray-700">{enfoque}</span>
                      </div>
                    ))}
                  </div>
                )}

                {slideActiva.data.tacticas && (
                  <div className="grid grid-cols-2 gap-4">
                    {slideActiva.data.tacticas.map((tactica: string, i: number) => (
                      <div key={i} className="slide-card p-4 rounded">
                        <span className="text-gray-700">{tactica}</span>
                      </div>
                    ))}
                  </div>
                )}

                {slideActiva.data.aspectos && (
                  <div className="grid grid-cols-2 gap-4">
                    {slideActiva.data.aspectos.map((aspecto: string, i: number) => (
                      <div key={i} className="slide-card p-4 rounded">
                        <span className="text-gray-700">{aspecto}</span>
                      </div>
                    ))}
                  </div>
                )}

                {slideActiva.data.practicas && (
                  <div className="grid grid-cols-2 gap-4">
                    {slideActiva.data.practicas.map((practica: string, i: number) => (
                      <div key={i} className="slide-card p-4 rounded">
                        <span className="text-gray-700">{practica}</span>
                      </div>
                    ))}
                  </div>
                )}

                {slideActiva.data.formas && (
                  <div className="grid grid-cols-2 gap-4">
                    {slideActiva.data.formas.map((forma: string, i: number) => (
                      <div key={i} className="slide-card p-4 rounded">
                        <span className="text-gray-700">{forma}</span>
                      </div>
                    ))}
                  </div>
                )}

                {slideActiva.data.beneficios && (
                  <div className="grid grid-cols-2 gap-4">
                    {slideActiva.data.beneficios.map((beneficio: string, i: number) => (
                      <div key={i} className="slide-card p-4 rounded">
                        <span className="text-gray-700">{beneficio}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* GUÍA */}
          {slideActiva.tipo === 'guia' && (
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <span className="inline-block px-4 py-2 bg-deuna-blue text-white text-sm font-semibold rounded">
                  {slideActiva.data.categoria}
                </span>
                <h2 className="text-5xl md:text-6xl font-bold text-deuna-dark">
                  {slideActiva.data.titulo}
                </h2>
                <p className="text-2xl text-gray-700">
                  {slideActiva.data.descripcion}
                </p>
              </div>

              <div className="slide-card p-8 rounded-lg">
                <h3 className="text-xl font-bold text-deuna-orange mb-6">Puntos Clave</h3>
                <ul className="space-y-4">
                  {slideActiva.data.puntosClave.map((punto: string, i: number) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="text-3xl font-bold text-deuna-orange">{i + 1}</span>
                      <span className="text-xl text-gray-700 pt-1">{punto}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* HISTORIA */}
          {slideActiva.tipo === 'historia' && (
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h2 className="text-6xl font-bold text-deuna-dark">
                  {slideActiva.data.nombre}
                </h2>
                <p className="text-2xl text-deuna-blue">
                  {slideActiva.data.titulo} @ {slideActiva.data.empresa}
                </p>
                <p className="text-xl text-gray-600">
                  Foco: {slideActiva.data.foco}
                </p>
              </div>

              <div className="slide-card p-8 rounded-lg bg-deuna-orange/5 border-l-8 border-deuna-orange">
                <p className="text-3xl text-gray-800 italic leading-relaxed">
                  &quot;{slideActiva.data.cita}&quot;
                </p>
              </div>

              <div className="slide-card p-8 rounded-lg">
                <h3 className="text-xl font-bold text-deuna-blue mb-4">Lección Principal</h3>
                <p className="text-2xl text-gray-700 leading-relaxed">
                  {slideActiva.data.leccion}
                </p>
              </div>
            </div>
          )}

          {/* FAQ */}
          {slideActiva.tipo === 'faq' && (
            <div className="space-y-8 animate-fade-in">
              <h2 className="text-5xl md:text-6xl font-bold text-deuna-dark border-l-8 border-deuna-orange pl-8 mb-12">
                {slideActiva.titulo}
              </h2>

              <div className="space-y-6">
                {slideActiva.data.slice(0, 3).map((faq: any) => (
                  <div key={faq.id} className="slide-card p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-deuna-blue mb-4">
                      {faq.pregunta}
                    </h3>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      {faq.respuesta}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CIERRE */}
          {slideActiva.tipo === 'cierre' && (
            <div className="text-center space-y-12 animate-fade-in">
              <h2 className="text-6xl md:text-7xl font-bold text-deuna-dark">
                {slideActiva.titulo}
              </h2>

              <div className="max-w-4xl mx-auto space-y-6">
                {slideActiva.puntos.map((punto: string, i: number) => (
                  <div key={i} className="slide-card p-6 rounded-lg text-left">
                    <p className="text-xl text-gray-700 flex items-start gap-4">
                      <Circle className="w-3 h-3 fill-deuna-orange text-deuna-orange mt-2 flex-shrink-0" />
                      {punto}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-12">
                <p className="text-3xl text-deuna-blue font-bold">
                  staffeng.com
                </p>
                <p className="text-xl text-gray-600 mt-4">
                  Por Will Larson
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controles de Navegación */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="flex items-center gap-4 bg-white shadow-lg rounded-full px-6 py-4 border border-gray-200">
          <button
            onClick={anterior}
            disabled={slideActual === 0}
            className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-6 h-6 text-deuna-dark" />
          </button>

          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => irASlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === slideActual
                    ? 'bg-deuna-orange w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir a slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={siguiente}
            disabled={slideActual === totalSlides - 1}
            className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Siguiente slide"
          >
            <ChevronRight className="w-6 h-6 text-deuna-dark" />
          </button>
        </div>
      </div>

      {/* Indicador de Progreso */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-deuna-orange transition-all duration-300"
          style={{ width: `${((slideActual + 1) / totalSlides) * 100}%` }}
        />
      </div>
    </div>
  );
}
