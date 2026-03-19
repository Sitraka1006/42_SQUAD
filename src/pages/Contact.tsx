import React from 'react';
import { Mail, MapPin, Facebook, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Info */}
        <div>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8">Nous <span className="text-white/30 italic">Contacter</span></h1>
          <p className="text-lg text-white/50 mb-12 leading-relaxed">
            Une question sur le recrutement ? Un partenariat ? Ou simplement envie de discuter ? Notre équipe est à votre écoute.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold text-white/30 mb-1">Email</h4>
                <p className="text-lg font-bold">contact@42squad.mg</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Facebook size={20} />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold text-white/30 mb-1">Facebook</h4>
                <p className="text-lg font-bold">#42-SQUAD Official</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold text-white/30 mb-1">Localisation</h4>
                <p className="text-lg font-bold">Antananarivo, Madagascar</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white/5 border border-white/10 p-8 md:p-12">
          <h3 className="text-2xl font-black uppercase tracking-tighter mb-8">Envoyer un message</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/30">Nom complet</label>
                <input
                  type="text"
                  className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-white outline-none transition-colors"
                  placeholder="Votre nom..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/30">Email</label>
                <input
                  type="email"
                  className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-white outline-none transition-colors"
                  placeholder="votre@email.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-white/30">Sujet</label>
              <input
                type="text"
                className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-white outline-none transition-colors"
                placeholder="Objet de votre message..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-white/30">Message</label>
              <textarea
                className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:border-white outline-none transition-colors min-h-[150px]"
                placeholder="Votre message ici..."
              />
            </div>
            <button className="w-full py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-sm hover:bg-white/90 transition-colors flex items-center justify-center space-x-2">
              <Send size={18} />
              <span>Envoyer</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
