import React from 'react';
import { Calendar, Clock, Play } from 'lucide-react';

export const HeroSection: React.FC<{ onRegister: () => void }> = ({ onRegister }) => {
  return (
    <section className="relative min-h-screen bg-slate-950 text-white overflow-hidden flex items-center py-12 lg:py-0">
      {/* Background Ambient Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-brand-red/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-brand-gold/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Column: Copy & Form */}
          <div className="w-full lg:w-1/2 space-y-8 animate-slide-up">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 bg-brand-red/90 text-white text-xs font-bold tracking-widest rounded-sm uppercase">
                Últimos Cupos - Cierra 15 Dic
              </span>
              <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                CONQUISTA <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">
                  TU 2026
                </span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed">
                <strong>Presentamos CEO JUNIOR.</strong> El único programa de 7 semanas que garantiza la transformación de su adolescente (10-18 años) en un futuro líder.
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-gold" />
                  <span>Inicio: 6 de Enero</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  <span>7 Semanas Intensivas</span>
                </div>
              </div>
            </div>

            {/* Embedded High-Converting Form */}
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-xl p-6 lg:p-8 shadow-2xl shadow-black/50">
              <h3 className="text-xl font-semibold text-white mb-4">Regístrate a la Certificación</h3>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onRegister(); }}>
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-slate-400 mb-1 uppercase">Nombre del Padre/Madre *</label>
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="Tu nombre completo" 
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-slate-400 mb-1 uppercase">Correo Electrónico *</label>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="tu@correo.com" 
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all"
                  />
                </div>
                
                <button className="w-full group relative overflow-hidden bg-gradient-to-r from-brand-gold to-amber-500 text-slate-900 font-bold text-lg py-4 rounded-lg shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-300 transform hover:-translate-y-1">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    QUIERO INSCRIBIR A MI HIJO
                  </span>
                  <div className="absolute inset-0 h-full w-full scale-0 rounded-lg transition-all duration-300 group-hover:scale-100 group-hover:bg-white/20"></div>
                </button>
                
                <p className="text-center text-xs text-slate-500 mt-2">
                  Oferta de lanzamiento $45 USD. Cupos limitados.
                </p>
              </form>
            </div>
          </div>

          {/* Right Column: Visual / Phone Mockup */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end animate-fade-in relative">
             {/* Mockup Container */}
            <div className="relative w-[300px] h-[600px] lg:w-[360px] lg:h-[720px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden">
              {/* Screen Content */}
              <div className="absolute inset-0 bg-slate-800 flex items-center justify-center overflow-hidden group cursor-pointer">
                 <img 
                  src="https://picsum.photos/800/1200?grayscale" 
                  alt="CEO Junior Student" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                 
                 {/* Play Button Overlay */}
                 <div className="absolute z-10 flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30 mb-4 group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-white fill-current" />
                    </div>
                    <p className="text-white font-medium text-center px-8">Ver Metodología <br/> "7 Inteligencias"</p>
                 </div>
                 
                 {/* Bottom Text on Phone */}
                 <div className="absolute bottom-8 left-0 w-full px-6 text-center">
                    <p className="text-brand-gold font-bold text-xl">CEO JUNIOR</p>
                    <p className="text-white text-sm">Verano 2026</p>
                 </div>
              </div>
              
              {/* Phone Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20"></div>
            </div>

            {/* Decorative Elements around phone */}
            <div className="absolute top-1/4 -right-12 lg:-right-20 bg-slate-800/90 backdrop-blur p-4 rounded-xl border border-slate-700 shadow-xl hidden sm:block">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 font-bold">ROI</div>
                 <div>
                   <p className="text-white font-bold text-sm">Inversión Garantizada</p>
                   <p className="text-slate-400 text-xs">Habilidades para la vida</p>
                 </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};