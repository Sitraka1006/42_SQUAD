import React from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, Video, Upload, X, Plus } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = React.useState<'all' | 'image' | 'video'>('all');
  const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);

  const MOCK_ITEMS = [
    { id: 1, type: 'image', url: 'https://picsum.photos/seed/gal1/800/600', title: 'Victoire Tournoi #1' },
    { id: 2, type: 'image', url: 'https://picsum.photos/seed/gal2/800/600', title: 'Squad Training' },
    { id: 3, type: 'video', url: 'https://picsum.photos/seed/gal3/800/600', title: 'Ace Highlight' },
    { id: 4, type: 'image', url: 'https://picsum.photos/seed/gal4/800/600', title: 'Nouveau Skin Guilde' },
    { id: 5, type: 'video', url: 'https://picsum.photos/seed/gal5/800/600', title: 'Rush Stratégique' },
    { id: 6, type: 'image', url: 'https://picsum.photos/seed/gal6/800/600', title: 'Meeting Madagascar' },
  ];

  const filteredItems = filter === 'all' ? MOCK_ITEMS : MOCK_ITEMS.filter(item => item.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6">Galerie <span className="text-white/30 italic">Média</span></h1>
          <p className="text-white/50 max-w-xl">Les moments forts de la guilde capturés par nos membres.</p>
        </div>
        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-white/90 transition-colors"
        >
          <Upload size={16} />
          <span>Téléverser</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex space-x-4 mb-12">
        {['all', 'image', 'video'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-6 py-2 text-[10px] uppercase tracking-widest font-bold border transition-all",
              filter === f ? "bg-white text-black border-white" : "text-white/50 border-white/10 hover:border-white/30"
            )}
          >
            {f === 'all' ? 'Tout' : f === 'image' ? 'Images' : 'Vidéos'}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item, i) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="group relative aspect-square bg-white/5 border border-white/10 overflow-hidden"
          >
            <img
              src={item.url}
              alt={item.title}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
              {item.type === 'video' ? <Video size={32} className="mb-4" /> : <ImageIcon size={32} className="mb-4" />}
              <h3 className="text-lg font-bold uppercase tracking-tighter mb-2">{item.title}</h3>
              <p className="text-[10px] uppercase tracking-widest font-bold text-white/50">Par Member_Name</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Upload Modal (Simplified) */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setIsUploadModalOpen(false)} />
          <div className="relative bg-black border border-white/20 p-8 max-w-md w-full">
            <button
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-6">Ajouter un média</h2>
            <div className="space-y-6">
              <div className="border-2 border-dashed border-white/10 rounded-lg p-12 text-center hover:border-white/30 transition-colors cursor-pointer">
                <Plus size={48} className="mx-auto mb-4 opacity-20" />
                <p className="text-xs font-bold uppercase tracking-widest text-white/30">Glissez ou cliquez pour choisir</p>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Titre du média..."
                  className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-white outline-none text-sm"
                />
                <select className="w-full bg-black border border-white/10 px-4 py-3 text-white focus:border-white outline-none text-sm appearance-none">
                  <option value="image">Image</option>
                  <option value="video">Vidéo</option>
                </select>
              </div>
              <button className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest text-xs">
                Publier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
