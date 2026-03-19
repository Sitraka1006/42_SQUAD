import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Facebook, Shield, Users, Trophy, Newspaper, Image, Mail, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Accueil', path: '/', icon: Home },
    { name: 'Guilde', path: '/guilde', icon: Shield },
    { name: 'Recrutement', path: '/recrutement', icon: Users },
    { name: 'Classement', path: '/classement', icon: Trophy },
    { name: 'Actualités', path: '/actualites', icon: Newspaper },
    { name: 'Galerie', path: '/galerie', icon: Image },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm transform group-hover:rotate-45 transition-transform duration-300">
                <span className="text-black font-black text-xs">#42</span>
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase">Squad</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-xs uppercase tracking-widest font-medium transition-colors hover:text-white",
                    location.pathname === item.path ? "text-white" : "text-white/50"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white/50 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white/50 hover:text-white transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-16 md:hidden"
          >
            <div className="px-4 py-8 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "flex items-center space-x-4 p-4 rounded-lg border border-white/5 transition-colors",
                    location.pathname === item.path ? "bg-white text-black" : "text-white/70 hover:bg-white/5"
                  )}
                >
                  <item.icon size={20} />
                  <span className="text-sm uppercase tracking-widest font-bold">{item.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-16 min-h-[calc(100vh-64px)]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-lg font-bold uppercase tracking-tighter mb-4">#42-Squad</h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                La guilde compétitive de référence à Madagascar. Excellence, discipline et fraternité.
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-white/30 mb-4">Navigation</h4>
              <ul className="space-y-2">
                {navItems.slice(0, 4).map(item => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-sm text-white/50 hover:text-white transition-colors">{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-white/30 mb-4">Social</h4>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="flex items-center space-x-2 text-sm text-white/50 hover:text-white transition-colors">
                <Facebook size={16} />
                <span>Facebook Page</span>
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
              © 2026 #42-Squad. All Rights Reserved. Designed for the elite.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
