import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const MOCK_NEWS = [
  {
    id: 1,
    title: "Victoire éclatante au Tournoi National",
    excerpt: "Notre équipe A a dominé la compétition ce weekend, remportant la finale avec un score historique.",
    date: "15 Mars 2026",
    author: "SQUAD_LEADER",
    image: "https://picsum.photos/seed/news1/800/400"
  },
  {
    id: 2,
    title: "Session de recrutement ouverte",
    excerpt: "Nous recherchons de nouveaux talents pour renforcer nos rangs. Postulez dès maintenant via notre portail UID.",
    date: "10 Mars 2026",
    author: "RAZOR_BLADE",
    image: "https://picsum.photos/seed/news2/800/400"
  },
  {
    id: 3,
    title: "Nouveaux équipements de guilde",
    excerpt: "Découvrez les nouveaux skins et bannières officiels de la #42-SQUAD pour la saison 2026.",
    date: "05 Mars 2026",
    author: "NIGHT_STALKER",
    image: "https://picsum.photos/seed/news3/800/400"
  }
];

export default function News() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="mb-16">
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6">Actualités <span className="text-white/30 italic">& Blog</span></h1>
        <p className="text-white/50 max-w-xl">Restez informé des derniers événements, tournois et annonces de la guilde.</p>
      </div>

      <div className="grid grid-cols-1 gap-16">
        {MOCK_NEWS.map((item, i) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
          >
            <div className="aspect-[16/9] overflow-hidden border border-white/10">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold text-white/30">
                <span className="flex items-center"><Calendar size={12} className="mr-2" /> {item.date}</span>
                <span className="flex items-center"><User size={12} className="mr-2" /> {item.author}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none group-hover:text-white/80 transition-colors">
                {item.title}
              </h2>
              <p className="text-white/50 leading-relaxed max-w-lg">
                {item.excerpt}
              </p>
              <button className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-colors">
                <span>Lire la suite</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Newsletter / CTA */}
      <div className="mt-32 p-12 bg-white text-black text-center">
        <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">Ne manquez rien</h3>
        <p className="text-sm font-medium opacity-60 mb-8 max-w-md mx-auto">Inscrivez-vous pour recevoir les notifications de tournois et d'événements spéciaux.</p>
        <form className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
          <input
            type="email"
            placeholder="Votre email..."
            className="flex-1 bg-black/5 border border-black/10 px-4 py-3 text-black outline-none focus:border-black transition-colors"
          />
          <button className="px-8 py-3 bg-black text-white font-bold uppercase tracking-widest text-xs">S'inscrire</button>
        </form>
      </div>
    </div>
  );
}
