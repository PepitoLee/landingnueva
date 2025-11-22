import React from 'react';
import { CheckCircle2, Play, ShoppingCart, Star, Trophy, Users, BrainCircuit } from 'lucide-react';

export const CurriculumSection: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-slate-950 text-white py-20 overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-700/50 backdrop-blur-sm mb-6">
            <Star className="w-4 h-4 text-amber-400 fill-current" />
            <span className="text-sm font-medium text-slate-300 tracking-wide uppercase">Plan de Estudios 2026</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 leading-tight">
            Desbloquea su <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
              Potencial Ilimitado
            </span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Más que un curso, es una experiencia de transformación diseñada para forjar el carácter y las habilidades de los líderes del mañana.
          </p>
        </div>

        {/* Video Showcase with Glow Effect */}
        <div className="relative max-w-5xl mx-auto mb-24 group">
          {/* Glow behind video */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative aspect-video bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
             {/* Video Content Placeholder */}
             <div className="absolute inset-0 flex items-center justify-center bg-slate-900 cursor-pointer overflow-hidden">
                <img 
                  src="https://picsum.photos/1920/1080?grayscale&blur=2" 
                  alt="Video Preview" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                
                {/* Play Button */}
                <div className="absolute z-20 flex flex-col items-center gap-4">
                  <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-[0_0_40px_rgba(251,191,36,0.3)] group-hover:scale-110 transition-all duration-300">
                     <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </div>
                  <span className="text-white font-medium tracking-widest uppercase text-sm bg-black/50 px-4 py-1 rounded-full backdrop-blur-sm">Ver Intro</span>
                </div>
             </div>
          </div>
        </div>

        {/* Feature Grid - Bento Grid Style */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-24">
           {/* Card 1 */}
           <div className="group p-8 bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 rounded-3xl hover:border-amber-500/30 transition-all hover:shadow-2xl hover:shadow-amber-500/10">
              <div className="w-14 h-14 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-colors">
                <Trophy className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Liderazgo de Alto Impacto</h3>
              <p className="text-slate-400 leading-relaxed">
                Aprenderán a tomar decisiones bajo presión, gestionar su tiempo y asumir responsabilidad extrema por sus resultados.
              </p>
           </div>

           {/* Card 2 */}
           <div className="group p-8 bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 rounded-3xl hover:border-purple-500/30 transition-all hover:shadow-2xl hover:shadow-purple-500/10">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                <Users className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Comunicación Persuasiva</h3>
              <p className="text-slate-400 leading-relaxed">
                Dominarán el arte de hablar en público, la negociación efectiva y cómo conectar emocionalmente con los demás.
              </p>
           </div>

           {/* Card 3 */}
           <div className="group p-8 bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 rounded-3xl hover:border-emerald-500/30 transition-all hover:shadow-2xl hover:shadow-emerald-500/10">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
                <BrainCircuit className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Inteligencia Financiera</h3>
              <p className="text-slate-400 leading-relaxed">
                Entenderán el valor del dinero, cómo funciona el ahorro y los principios básicos de inversión desde una edad temprana.
              </p>
           </div>

           {/* Card 4 */}
           <div className="group p-8 bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 rounded-3xl hover:border-rose-500/30 transition-all hover:shadow-2xl hover:shadow-rose-500/10">
              <div className="w-14 h-14 bg-rose-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-rose-500/20 transition-colors">
                <CheckCircle2 className="w-7 h-7 text-rose-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Resiliencia Mental</h3>
              <p className="text-slate-400 leading-relaxed">
                Desarrollarán una mentalidad a prueba de balas para superar el fracaso y ver los obstáculos como oportunidades.
              </p>
           </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto relative">
           {/* Decorative gradient behind CTA */}
           <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-purple-600/20 blur-3xl rounded-full transform scale-75 opacity-60"></div>
           
           <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 text-center overflow-hidden">
              {/* Shine effect */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                ¿Estás listo para invertir en su futuro?
              </h3>
              <p className="text-slate-300 mb-8 max-w-lg mx-auto">
                El precio de lanzamiento termina pronto. Únete a los padres que están tomando acción hoy.
              </p>
              
              <button className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-slate-900 font-bold text-lg rounded-xl overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] hover:scale-105">
                 <div className="absolute inset-0 bg-white/20 translate-y-full skew-y-12 group-hover:translate-y-0 transition-transform duration-500"></div>
                 <ShoppingCart className="w-5 h-5 relative z-10" />
                 <span className="relative z-10">ACCEDER AL PROGRAMA - $45 USD</span>
              </button>
              
              <p className="mt-6 text-sm text-slate-500">
                Garantía de satisfacción de 30 días o te devolvemos tu dinero.
              </p>
           </div>
        </div>

      </div>
    </section>
  );
};