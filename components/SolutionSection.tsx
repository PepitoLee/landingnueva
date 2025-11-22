import React from 'react';
import { Brain, Activity, Heart, MessageCircle, Anchor, DollarSign, Cpu, Check, Star, ArrowRight } from 'lucide-react';
import { Intelligence } from '../types';

const intelligences: Intelligence[] = [
  { id: 1, title: "Inteligencia Mental", description: "Claridad de pensamiento, enfoque absoluto y propósito definido.", icon: Brain },
  { id: 2, title: "Inteligencia Física", description: "Disciplina de hábitos, gestión de energía y salud.", icon: Activity },
  { id: 3, title: "Inteligencia Emocional", description: "Resiliencia ante el fracaso, manejo de ansiedad y estrés.", icon: Heart },
  { id: 4, title: "Inteligencia Social", description: "Comunicación asertiva, negociación y networking de valor.", icon: MessageCircle },
  { id: 5, title: "Inteligencia Espiritual", description: "Fundamentación en valores (Integridad, Servicio) y Mayordomía.", icon: Anchor },
  { id: 6, title: "Inteligencia Financiera", description: "Entender el valor, el ahorro y la multiplicación de recursos.", icon: DollarSign },
  { id: 7, title: "Inteligencia Tecnológica & IA", description: "Dominio de IA para la creación de valor y ventas digitales.", icon: Cpu },
];

export const SolutionSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 relative">
       {/* Decorative blurred spots */}
       <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
       <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: The Methodology (List Style) - Span 7 cols */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                Metodología Patentada: <br />
                <span className="text-brand-gold">7 Inteligencias, 1 Líder.</span>
              </h2>
              <p className="text-slate-400 text-lg">
                No enseñamos teoría. Instalamos las habilidades esenciales que todo líder necesita para el éxito en 2026.
              </p>
            </div>

            {/* The Clean List */}
            <div className="space-y-6">
              {intelligences.map((item) => (
                <div key={item.id} className="group flex items-start gap-5 p-4 rounded-xl hover:bg-slate-900/80 transition-colors border border-transparent hover:border-slate-800">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform shadow-lg">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: The Offer & ROI (Sticky Card) - Span 5 cols */}
          <div className="lg:col-span-5 sticky top-8">
            <div className="bg-gradient-to-b from-slate-900 to-black border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-black/50 relative overflow-hidden group">
              
              {/* Glowing Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-brand-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              {/* Header of Card */}
              <div className="text-center border-b border-slate-800 pb-8 mb-8">
                <div className="inline-block bg-brand-gold text-slate-950 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                  Oferta Exclusiva
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">CEO JUNIOR <span className="text-slate-500 text-lg font-normal">2026</span></h3>
                <p className="text-slate-400 text-sm">Certificación Internacional de Verano</p>
              </div>

              {/* Pricing */}
              <div className="text-center mb-8">
                 <p className="text-slate-500 line-through text-sm mb-1">Precio Regular: $300 USD</p>
                 <div className="flex items-center justify-center gap-2 text-white">
                   <span className="text-6xl font-extrabold tracking-tighter">$45</span>
                   <span className="text-xl font-medium text-slate-400">USD</span>
                 </div>
                 <p className="text-red-400 text-xs mt-2 font-bold animate-pulse">
                   ¡El precio sube después del 15 de Diciembre!
                 </p>
              </div>

              {/* The ROI List */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-0.5 bg-green-500/20 rounded-full">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <p className="text-sm text-slate-300"><strong>7 Semanas</strong> de formación intensiva</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-0.5 bg-green-500/20 rounded-full">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <p className="text-sm text-slate-300"><strong>Certificación Internacional</strong> (Ventaja competitiva para la universidad)</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-0.5 bg-green-500/20 rounded-full">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <p className="text-sm text-slate-300">Acceso a <strong>StarEduca Mastermind</strong></p>
                </div>
                 <div className="flex items-start gap-3">
                  <div className="mt-1 p-0.5 bg-green-500/20 rounded-full">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <p className="text-sm text-slate-300">Mentalidad de liderazgo y valores</p>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full bg-gradient-to-r from-brand-gold to-yellow-500 hover:to-yellow-400 text-slate-950 font-bold py-4 px-6 rounded-xl shadow-lg shadow-yellow-500/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 group-hover:shadow-yellow-500/40">
                INSCRIPCIÓN SEGURA
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <p className="text-center text-slate-600 text-xs mt-4">
                Garantía de satisfacción. Inicio: 6 de Enero.
              </p>
            </div>
            
            {/* Social Proof / Trust Snippet below card */}
            <div className="mt-6 flex items-center justify-center gap-2 text-slate-500 text-sm">
              <Star className="w-4 h-4 fill-slate-500 text-slate-500" />
              <span>Inversión en el carácter de su hijo</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};