import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Trophy, Users, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center px-4">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/gaming/1920/1080?blur=10')] bg-cover bg-center opacity-20 grayscale" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-3 py-1 mb-6 text-[10px] font-bold uppercase tracking-[0.3em] border border-white/20 rounded-full">
              Madagascar Elite Guild
            </span>
            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-8">
              #42 <span className="text-outline text-transparent">Squad</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 font-medium">
              Rejoignez l'élite. Dominez le champ de bataille avec la guilde la plus disciplinée de Madagascar.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/recrutement"
                className="group relative px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Rejoindre <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </span>
                <div className="absolute inset-0 bg-white group-hover:bg-white/90 transition-colors" />
              </Link>
              <Link
                to="/guilde"
                className="px-8 py-4 border border-white/20 hover:border-white transition-colors font-bold uppercase tracking-widest text-sm"
              >
                Découvrir
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <div className="w-px h-12 bg-white" />
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-24 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Membres', value: '42+', icon: Users },
              { label: 'Trophées', value: '150+', icon: Trophy },
              { label: 'Niveau', value: 'MAX', icon: Zap },
              { label: 'Région', value: 'MG', icon: Shield },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="mx-auto mb-4 opacity-20" size={32} />
                <div className="text-4xl md:text-6xl font-black tracking-tighter mb-2">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-widest font-bold opacity-50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gameplay */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Gameplay <span className="text-white/30 italic">Highlights</span></h2>
              <p className="text-white/50 text-sm tracking-wide">Découvrez les performances de nos meilleurs joueurs en action.</p>
            </div>
            <Link to="/galerie" className="text-xs font-bold uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-colors">Voir tout</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((id) => (
              <div key={id} className="group relative aspect-video bg-white/5 overflow-hidden border border-white/10">
                <img
                  src={`https://picsum.photos/seed/gameplay${id}/1280/720`}
                  alt="Gameplay"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-tighter mb-2">Squad Wipe #0{id}</h3>
                    <p className="text-xs text-white/60 uppercase tracking-widest">Par Player_Name</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
