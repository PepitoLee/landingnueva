import React from 'react';
import { AlertTriangle, TrendingUp, BatteryCharging, ShieldCheck, Ban, CheckCircle2 } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="relative bg-white py-24 overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-brand-red via-red-500 to-brand-red"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        
        {/* HEADLINE: Direct & Urgent */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-red-50 text-brand-red rounded-full font-bold text-xs tracking-widest uppercase mb-6 border border-red-100">
            <AlertTriangle className="w-3 h-3" />
            Mensaje para Padres Visionarios
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            El Futuro de su Hijo <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-pink-600">
              Comienza en 7 Semanas
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            La mayoría de los adolescentes son <strong>espectadores</strong> de la era digital. 
            Nosotros los convertimos en <strong>protagonistas</strong>.
          </p>
        </div>

        {/* THE GAP: Side by Side Comparison (No Cards, just clean layout) */}
        <div className="flex flex-col md:flex-row items-stretch max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
          
          {/* LEFT: The Problem (Red/Light Tone) */}
          <div className="w-full md:w-1/2 bg-slate-50 p-10 md:p-16 flex flex-col justify-center border-r border-slate-200">
            <div className="mb-6">
              <Ban className="w-12 h-12 text-brand-red mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Pasividad Digital</h3>
              <div className="h-1 w-12 bg-brand-red mb-6"></div>
            </div>
            
            <p className="text-slate-700 text-lg mb-6 leading-relaxed">
              La realidad incómoda: Su hijo pasa horas enriqueciendo a otros en redes sociales sin generar un solo ingreso.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-600">
                <span className="text-brand-red font-bold">✕</span>
                <span>Consumidor pasivo de contenido</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <span className="text-brand-red font-bold">✕</span>
                <span>Sin herramientas para la presión social</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <span className="text-brand-red font-bold">✕</span>
                <span>Vulnerable a la ansiedad y el fracaso</span>
              </li>
            </ul>
          </div>

          {/* RIGHT: The Solution (Dark/Gold Tone) */}
          <div className="w-full md:w-1/2 bg-slate-900 p-10 md:p-16 flex flex-col justify-center text-white relative overflow-hidden">
            {/* Abstract bg accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10">
              <div className="mb-6">
                <TrendingUp className="w-12 h-12 text-brand-gold mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Creadores de Riqueza</h3>
                <div className="h-1 w-12 bg-brand-gold mb-6"></div>
              </div>

              <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                No solo enseñamos software. Formamos el carácter, la brújula moral y la mentalidad financiera.
              </p>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <span><strong className="text-white">Liderazgo Resiliente:</strong> Madurez para enfrentar retos.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <span><strong className="text-white">Propósito Financiero:</strong> Crear, no solo gastar.</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold flex-shrink-0" />
                  <span><strong className="text-white">Integridad:</strong> Valores inquebrantables.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bridge text */}
        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm uppercase tracking-widest">¿El resultado?</p>
          <p className="text-2xl font-medium text-slate-800 mt-2">
            Jóvenes brillantes con carácter y capacidad de acción.
          </p>
        </div>

      </div>
    </section>
  );
};