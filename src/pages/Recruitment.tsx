import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

// Real API lookup via server proxy
const lookupNickname = async (uid: string): Promise<{ nickname: string; data: any }> => {
  const response = await fetch(`/api/lookup-uid?uid=${uid}`);
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Joueur non trouvé');
  }
  const data = await response.json();
  if (data.nickname) return { nickname: data.nickname, data: data.data };
  throw new Error('Pseudo non trouvé');
};

export default function Recruitment() {
  const [uid, setUid] = React.useState('');
  const [nickname, setNickname] = React.useState('');
  const [playerData, setPlayerData] = React.useState<any>(null);
  const [isLookingUp, setIsLookingUp] = React.useState(false);
  const [error, setError] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [message, setMessage] = React.useState('');

  const handleLookup = async () => {
    if (!uid) return;
    setIsLookingUp(true);
    setError('');
    setNickname('');
    setPlayerData(null);
    try {
      const result = await lookupNickname(uid);
      setNickname(result.nickname);
      setPlayerData(result.data);
    } catch (err) {
      setError('Impossible de trouver ce pseudo. Vérifiez votre UID.');
    } finally {
      setIsLookingUp(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid || !nickname) return;

    setIsSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/send-recruitment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          uid,
          nickname,
          message,
          playerData
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors de l\'envoi');
      }

      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de l\'envoi de votre candidature.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <CheckCircle2 size={64} className="mx-auto mb-8 text-white" />
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Candidature Envoyée</h1>
        <p className="text-white/50 mb-8">Votre demande a été transmise aux administrateurs. Nous vous contacterons prochainement via le jeu.</p>
        <button
          onClick={() => setIsSuccess(false)}
          className="px-8 py-4 border border-white/20 hover:border-white transition-colors font-bold uppercase tracking-widest text-sm"
        >
          Retour
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-24">
      <div className="mb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Rejoindre la <span className="text-white/30 italic">Squad</span></h1>
        <p className="text-white/50 max-w-xl mx-auto">Prêt à prouver votre valeur ? Remplissez le formulaire ci-dessous pour postuler.</p>
      </div>

      <div className="bg-white/5 border border-white/10 p-8 md:p-12">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* UID Lookup */}
          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest font-bold text-white/30">Votre UID de jeu</label>
            <div className="flex gap-4">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={uid}
                  onChange={(e) => setUid(e.target.value)}
                  placeholder="Entrez votre UID..."
                  className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:border-white outline-none transition-colors font-mono"
                  required
                />
                {isLookingUp && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <Loader2 className="animate-spin text-white/50" size={20} />
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleLookup}
                disabled={!uid || isLookingUp}
                className="px-6 bg-white text-black font-bold uppercase tracking-widest text-xs disabled:opacity-50"
              >
                Vérifier
              </button>
            </div>
          </div>

          {/* Nickname Display */}
          <AnimatePresence>
            {nickname && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <div className="p-4 bg-white/10 border border-white/20 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-white/30 block mb-1">Pseudo détecté</span>
                    <span className="text-xl font-bold tracking-tighter">{nickname}</span>
                  </div>
                  <CheckCircle2 className="text-white" size={24} />
                </div>

                {playerData && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {playerData.AccountInfo && (
                      <>
                        <div className="p-4 bg-white/5 border border-white/5">
                          <span className="text-[8px] uppercase tracking-widest font-bold text-white/30 block mb-1">Niveau</span>
                          <span className="text-lg font-bold">{playerData.AccountInfo.AccountLevel || 'N/A'}</span>
                        </div>
                        <div className="p-4 bg-white/5 border border-white/5">
                          <span className="text-[8px] uppercase tracking-widest font-bold text-white/30 block mb-1">Région</span>
                          <span className="text-lg font-bold">{playerData.AccountInfo.AccountRegion || 'N/A'}</span>
                        </div>
                      </>
                    )}
                    {playerData.GuildInfo && (
                      <div className="p-4 bg-white/5 border border-white/5 col-span-2">
                        <span className="text-[8px] uppercase tracking-widest font-bold text-white/30 block mb-1">Guilde Actuelle</span>
                        <span className="text-lg font-bold truncate block">{playerData.GuildInfo.GuildName || 'Aucune'}</span>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <div className="flex items-center space-x-2 text-red-500 text-sm font-medium">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Additional Info */}
          {/* <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest font-bold text-white/30">Pourquoi voulez-vous nous rejoindre ?</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Parlez-nous de vos motivations..."
              className="w-full bg-black border border-white/10 px-4 py-4 text-white focus:border-white outline-none transition-colors min-h-[150px]"
            />
          </div> */}
          

          <button
            type="submit"
            disabled={!nickname || isSubmitting}
            className="w-full py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-sm hover:bg-white/90 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'Envoi en cours...' : 'Envoyer ma candidature'}
          </button>
        </form>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Niveau 60+', desc: 'Un niveau minimum est requis pour garantir la compétitivité.' },
          { title: 'Discipline', desc: 'Le respect des ordres et des coéquipiers est primordial.' },
          { title: 'Activité', desc: 'Une présence régulière lors des entraînements et tournois.' },
        ].map((req, i) => (
          <div key={i} className="p-6 border border-white/5">
            <h4 className="text-xs font-bold uppercase tracking-widest mb-2">{req.title}</h4>
            <p className="text-xs text-white/40 leading-relaxed">{req.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
