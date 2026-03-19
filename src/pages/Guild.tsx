import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Target, Zap, Globe, Heart } from 'lucide-react';

export default function Guild() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      {/* Header */}
      <div className="mb-24 text-center">
        <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-8">L'Esprit <span className="text-white/30 italic">Squad</span></h1>
        <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto leading-relaxed">
          Fondée sur les principes de discipline et d'excellence, #42-SQUAD n'est pas seulement une guilde, c'est une famille de compétiteurs acharnés.
        </p>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
        {[
          { title: 'Excellence', icon: Target, desc: 'Nous visons la perfection dans chaque mouvement, chaque tir, chaque décision stratégique.' },
          { title: 'Discipline', icon: Shield, desc: 'La rigueur est notre force. Le respect des consignes assure notre victoire collective.' },
          { title: 'Fraternité', icon: Heart, desc: 'Un pour tous, tous pour un. La solidarité entre membres est le ciment de notre réussite.' },
        ].map((value, i) => (
          <div key={i} className="group p-8 border border-white/10 hover:border-white transition-all duration-500">
            <value.icon className="mb-6 opacity-30 group-hover:opacity-100 transition-opacity" size={40} />
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">{value.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{value.desc}</p>
          </div>
        ))}
      </div>

      {/* History / Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
        <div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">Notre <span className="text-white/30">Histoire</span></h2>
          <div className="space-y-6 text-white/60 leading-relaxed">
            <p>
              Née de la volonté de regrouper les meilleurs talents de Madagascar, #42-SQUAD a rapidement gravi les échelons pour devenir une force incontournable sur la scène compétitive.
            </p>
            <p>
              Notre nom, inspiré par la quête de la réponse ultime, symbolise notre recherche constante de solutions tactiques et de dépassement de soi.
            </p>
            <div className="pt-8 grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-black text-white mb-1">2024</div>
                <div className="text-[10px] uppercase tracking-widest font-bold opacity-40">Année de Fondation</div>
              </div>
              <div>
                <div className="text-3xl font-black text-white mb-1">MG</div>
                <div className="text-[10px] uppercase tracking-widest font-bold opacity-40">Siège Social</div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative aspect-square">
          <div className="absolute inset-0 border border-white/10 translate-x-4 translate-y-4" />
          <img
            src="https://picsum.photos/seed/squad-history/800/800"
            alt="Squad History"
            className="relative z-10 w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Team Section */}
      <section>
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12 text-center">Le <span className="text-white/30">Staff</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: 'SQUAD_LEADER', role: 'Fondateur' },
            { name: 'NIGHT_STALKER', role: 'Co-Fondateur' },
            { name: 'GHOST_MG', role: 'Capitaine' },
            { name: 'RAZOR_BLADE', role: 'Recruteur' },
          ].map((member, i) => (
            <div key={i} className="text-center">
              <div className="aspect-square bg-white/5 mb-6 border border-white/10 overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/member${i}/400/400`}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-tighter">{member.name}</h4>
              <p className="text-[10px] uppercase tracking-widest font-bold text-white/30">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
