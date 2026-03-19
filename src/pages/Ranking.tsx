import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, Target, TrendingUp } from 'lucide-react';

const MOCK_PLAYERS = [
  { id: 1, name: 'SQUAD_LEADER', kd: 5.42, winRate: 78, headshot: 62, rank: 1 },
  { id: 2, name: 'NIGHT_STALKER', kd: 4.85, winRate: 72, headshot: 58, rank: 2 },
  { id: 3, name: 'GHOST_MG', kd: 4.61, winRate: 69, headshot: 65, rank: 3 },
  { id: 4, name: 'RAZOR_BLADE', kd: 4.12, winRate: 65, headshot: 54, rank: 4 },
  { id: 5, name: 'SHADOW_MG', kd: 3.95, winRate: 61, headshot: 51, rank: 5 },
];

export default function Ranking() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="mb-16">
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6">Hall of <span className="text-white/30 italic">Fame</span></h1>
        <p className="text-white/50 max-w-xl">Classement officiel des membres de la guilde basé sur les performances en saison.</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {[MOCK_PLAYERS[1], MOCK_PLAYERS[0], MOCK_PLAYERS[2]].map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "relative p-8 border border-white/10 flex flex-col items-center text-center",
              i === 1 ? "bg-white text-black md:-translate-y-8" : "bg-white/5"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center font-black text-xl mb-6 border",
              i === 1 ? "bg-black text-white border-black" : "bg-white text-black border-white"
            )}>
              {player.rank}
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">{player.name}</h3>
            <div className="grid grid-cols-3 gap-4 w-full pt-6 border-t border-current/10">
              <div>
                <div className="text-xs font-bold opacity-50 mb-1">K/D</div>
                <div className="text-lg font-black">{player.kd}</div>
              </div>
              <div>
                <div className="text-xs font-bold opacity-50 mb-1">WIN %</div>
                <div className="text-lg font-black">{player.winRate}</div>
              </div>
              <div>
                <div className="text-xs font-bold opacity-50 mb-1">HS %</div>
                <div className="text-lg font-black">{player.headshot}</div>
              </div>
            </div>
            {i === 1 && <Medal className="absolute top-4 right-4 opacity-20" size={48} />}
          </motion.div>
        ))}
      </div>

      {/* Full List */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">
              <th className="px-6 py-4 text-left">Rang</th>
              <th className="px-6 py-4 text-left">Joueur</th>
              <th className="px-6 py-4 text-center">K/D Ratio</th>
              <th className="px-6 py-4 text-center">Win Rate</th>
              <th className="px-6 py-4 text-center">Headshot %</th>
              <th className="px-6 py-4 text-right">Tendance</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_PLAYERS.map((player) => (
              <tr key={player.id} className="group border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-6 py-6 font-mono text-white/30">#{player.rank.toString().padStart(2, '0')}</td>
                <td className="px-6 py-6 font-bold uppercase tracking-tighter text-lg">{player.name}</td>
                <td className="px-6 py-6 text-center font-mono">{player.kd}</td>
                <td className="px-6 py-6 text-center font-mono">{player.winRate}%</td>
                <td className="px-6 py-6 text-center font-mono">{player.headshot}%</td>
                <td className="px-6 py-6 text-right">
                  <TrendingUp size={16} className="inline text-emerald-500" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
