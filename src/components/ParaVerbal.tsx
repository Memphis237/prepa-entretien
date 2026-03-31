import React from 'react';
import { motion } from 'motion/react';
import { Volume2, Music } from 'lucide-react';

const PARA_VERBAL_ELEMENTS = [
  {
    icon: Volume2,
    title: 'Volume & Débit',
    description: 'Adapte le volume et la vitesse de ta voix au message.',
    tips: [
      'Parle clairement et à un rythme posé (120-150 mots/min)',
      'Varie le volume pour souligner les points importants',
    ],
    gradient: 'from-cyan-500 to-blue-600'
  },
  {
    icon: Music,
    title: 'Intonation & Pauses',
    description: 'La musicalité et les silences captivent l\'attention.',
    tips: [
      'Varie ton intonation pour éviter la monotonie',
      'Utilise les pauses pour laisser l\'impact de tes idées',
    ],
    gradient: 'from-indigo-500 to-purple-600'
  },
];

export function ParaVerbal() {
  return (
    <section className="py-16 px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-4">
            <Volume2 className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-medium">Communication Para-Verbale</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Comment Tu Le Dis
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            38% du message passe par la voix. Ton ton, ton rythme et tes pauses en disent long.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PARA_VERBAL_ELEMENTS.map((element, index) => {
            const Icon = element.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${element.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{element.title}</h3>
                <p className="text-slate-400 mb-4 text-sm">{element.description}</p>

                <ul className="space-y-2">
                  {element.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className={`mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${element.gradient}`} />
                      <span className="text-sm text-slate-300">{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}