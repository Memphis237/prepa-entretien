import React from 'react';
import { motion } from 'motion/react';
import { Brain, Heart, Zap, Wind } from 'lucide-react';

const EMOTIONS_GUIDE = [
  {
    emotion: 'Stress',
    icon: Zap,
    color: 'red',
    description: 'Le stress est normal, transforme-le en énergie positive',
    techniques: [
      { title: 'Respiration 4-7-8', desc: 'Inspire 4s, retiens 7s, expire 8s' },
      { title: 'Ancrage', desc: 'Pose tes pieds au sol, sens le contact' },
    ],
  },
  {
    emotion: 'Confiance',
    icon: Heart,
    color: 'green',
    description: 'Cultive ta confiance en te rappelant tes succès',
    techniques: [
      { title: 'Liste de réussites', desc: 'Rappelle-toi 3 situations où tu as brillé' },
      { title: 'Posture de pouvoir', desc: 'Adopte une posture ouverte avant l\'entretien' },
    ],
  },
];

const EMOTION_REACTIONS = [
  {
    situation: 'Question piège',
    badReaction: '😰 Paniquer et bafouiller',
    goodReaction: '😊 Sourire, prendre le temps de réfléchir',
  },
  {
    situation: 'Silence prolongé',
    badReaction: '😟 Combler par des "euh" nerveux',
    goodReaction: '🧘 Accepter le silence avec confiance',
  },
  {
    situation: 'Critique frontale',
    badReaction: '😠 Se défendre agressivement',
    goodReaction: '🤔 Écouter, reconnaître, rebondir positivement',
  },
  {
    situation: 'Question sur un échec',
    badReaction: '😔 Minimiser ou rejeter la faute',
    goodReaction: '💪 Assumer, expliquer l\'apprentissage',
  },
];

export function EmotionsSection() {
  return (
    <section className="py-16 px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-4">
            <Heart className="w-5 h-5 text-purple-400" />
            <span className="text-purple-400 font-medium">Gestion Émotionnelle</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Maîtrise Tes Émotions
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            L'intelligence émotionnelle est ta meilleure alliée face à un recruteur déstabilisant.
          </p>
        </motion.div>

        {/* Emotions Management */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EMOTIONS_GUIDE.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className={`w-12 h-12 bg-${item.color}-500/20 rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 text-${item.color}-400`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{item.emotion}</h3>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {item.techniques.map((technique, i) => (
                    <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-xl p-3">
                      <p className={`text-${item.color}-400 font-semibold text-sm mb-1`}>
                        {technique.title}
                      </p>
                      <p className="text-slate-300 text-xs">{technique.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}