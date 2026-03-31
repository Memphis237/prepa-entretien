import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield, Target, TrendingUp } from 'lucide-react';

const ATTITUDES = [
  {
    icon: Sparkles,
    title: 'Attitude Positive',
    description: 'Reste optimiste même face aux questions difficiles',
    color: 'yellow',
    points: [
      'Souris et montre ton enthousiasme',
      'Transforme tes faiblesses en opportunités',
      'Parle positivement de tes expériences',
    ],
  },
  {
    icon: Shield,
    title: 'Confiance & Authenticité',
    description: 'Crois en tes compétences sans arrogance, sois toi-même',
    color: 'blue',
    points: [
      'Affirme tes réussites avec assurance',
      'Partage des expériences réelles',
      'Reste humble mais déterminé',
    ],
  },
  {
    icon: Target,
    title: 'Focus & Ambition',
    description: 'Réponds de manière structurée et projette-toi',
    color: 'green',
    points: [
      'Utilise la méthode STAR',
      'Exprime ta vision de carrière',
      'Aligne tes objectifs avec l\'entreprise',
    ],
  },
];

export function AttitudesSection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span className="text-indigo-400 font-medium">Attitudes Gagnantes</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            L'État d'Esprit du Candidat Idéal
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Au-delà des compétences techniques, ton attitude fait toute la différence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {ATTITUDES.map((attitude, index) => {
            const Icon = attitude.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-all"
              >
                <div className={`w-12 h-12 bg-${attitude.color}-500/20 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 text-${attitude.color}-400`} />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{attitude.title}</h3>
                <p className="text-sm text-slate-400 mb-3">{attitude.description}</p>

                <ul className="space-y-1.5">
                  {attitude.points.map((point, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className={`text-${attitude.color}-400 mt-0.5`}>•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Warning Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-orange-600/20 to-red-600/20 border border-orange-500/30 rounded-2xl p-6"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <span className="text-xl">⚠️</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Face à un recruteur déstabilisant</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <p className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-orange-400">✓</span>
                  <span>Prends le temps de réfléchir avant de répondre</span>
                </p>
                <p className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-orange-400">✓</span>
                  <span>Reste souriant même face à une critique</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}