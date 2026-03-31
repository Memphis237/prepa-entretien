import React from 'react';
import { motion } from 'motion/react';
import { Eye, Hand, Zap, CheckCircle } from 'lucide-react';

const NON_VERBAL_TIPS = [
  {
    icon: Eye,
    title: 'Contact visuel',
    description: 'Maintiens un contact visuel régulier mais naturel. Regarde ton interlocuteur dans les yeux 60-70% du temps.',
    dos: ['Regarder dans les yeux avec confiance', 'Balayer du regard tous les interlocuteurs'],
    donts: ['Fixer de manière intense', 'Éviter complètement le regard'],
    color: 'cyan'
  },
  {
    icon: Hand,
    title: 'Gestuelle & Posture',
    description: 'Utilise tes mains pour appuyer tes propos. Adopte une posture droite et ouverte.',
    dos: ['Gestes ouverts et amples', 'Se tenir droit et confiant'],
    donts: ['Croiser les bras', 'S\'avachir sur la chaise'],
    color: 'indigo'
  },
];

export function NonVerbal() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4">
            <Zap className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-400 font-medium">Communication Non-Verbale</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Le Langage du Corps
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            55% de la communication passe par le non-verbal. Maîtrise ces signaux essentiels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NON_VERBAL_TIPS.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all"
              >
                <div className={`w-14 h-14 bg-gradient-to-br from-${tip.color}-500 to-${tip.color}-700 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-${tip.color}-500/30`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{tip.title}</h3>
                <p className="text-slate-400 mb-4 text-sm leading-relaxed">{tip.description}</p>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3">
                    <p className="text-green-400 font-semibold mb-2 text-xs flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      À FAIRE
                    </p>
                    <ul className="space-y-1">
                      {tip.dos.map((item, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-1">
                          <span className="text-green-400">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
                    <p className="text-red-400 font-semibold mb-2 text-xs flex items-center gap-1">
                      <span className="text-xl leading-none">✕</span>
                      À ÉVITER
                    </p>
                    <ul className="space-y-1">
                      {tip.donts.map((item, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-1">
                          <span className="text-red-400">✕</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}