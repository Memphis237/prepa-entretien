import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, AlertTriangle, X } from 'lucide-react';

const PHRASES_BEQUILLES = {
  toAvoid: [
    { phrase: 'Euh...', why: 'Trahit l\'hésitation', alternative: 'Prendre une pause silencieuse' },
    { phrase: 'En fait...', why: 'Peut sembler que tu corriges', alternative: '"Pour être précis..."' },
    { phrase: 'Voilà...', why: 'Remplissage sans valeur', alternative: 'Termine ta phrase et tais-toi' },
    { phrase: 'Du coup...', why: 'Langage oral relâché', alternative: '"Ainsi", "Donc"' },
  ],
  toUse: [
    { phrase: 'En effet...', context: 'Pour confirmer', impact: 'Montre que tu écoutes' },
    { phrase: 'Par exemple...', context: 'Pour illustrer', impact: 'Rend ton discours tangible' },
    { phrase: 'Dans mon expérience...', context: 'Pour ancrer', impact: 'Crédibilise tes propos' },
    { phrase: 'C\'est une excellente question...', context: 'Question difficile', impact: 'Gagne du temps' },
  ],
};

const EXEMPLE_SCENARIOS = [
  {
    question: '"Parlez-moi de vous"',
    bad: '🔴 "Euh... ben, comment dire... je suis, voilà, quelque part passionné par..."',
    good: '🟢 "Je suis diplômé en [domaine]. Dans mon expérience chez [entreprise], j\'ai notamment..."',
  },
  {
    question: '"Pourquoi vous ?"',
    bad: '🔴 "Du coup, en fait, je pense que... un peu... je pourrais être utile..."',
    good: '🟢 "Mes compétences en [X] et mon expérience avec [Y] correspondent précisément à vos besoins car..."',
  },
  {
    question: '"Quelle est votre principale faiblesse ?"',
    bad: '🔴 "Euh... franchement, genre, je sais pas trop, voilà quoi..."',
    good: '🟢 "J\'ai tendance à être perfectionniste. Pour y remédier, j\'ai appris à prioriser et à déléguer..."',
  },
];

export function PhrasesSection() {
  const [selectedTab, setSelectedTab] = useState<'avoid' | 'use' | 'examples'>(
    'avoid',
  );

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500/10 border border-pink-500/30 rounded-full mb-6">
            <MessageCircle className="w-5 h-5 text-pink-400" />
            <span className="text-pink-400 font-medium">Langage Verbal</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Les Mots Qui Font la Différence
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Élimine les phrases béquilles et adopte un vocabulaire professionnel qui inspire confiance.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          {[
            { id: 'avoid', label: 'À Éviter', icon: X },
            { id: 'use', label: 'À Utiliser', icon: MessageCircle },
            { id: 'examples', label: 'Exemples', icon: AlertTriangle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id as 'avoid' | 'use' | 'examples')}
                className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                  selectedTab === tab.id
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg'
                    : 'bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* To Avoid */}
        {selectedTab === 'avoid' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {PHRASES_BEQUILLES.toAvoid.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 hover:border-red-500/50 transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <X className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">"{item.phrase}"</h3>
                    <p className="text-sm text-red-300 mb-3">{item.why}</p>
                    <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-3">
                      <p className="text-xs text-green-300 font-semibold mb-1">À la place :</p>
                      <p className="text-sm text-slate-300">{item.alternative}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* To Use */}
        {selectedTab === 'use' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {PHRASES_BEQUILLES.toUse.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 hover:border-green-500/50 transition-all"
              >
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">"{item.phrase}"</h3>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-green-300 font-semibold mb-1">Contexte :</p>
                        <p className="text-sm text-slate-300">{item.context}</p>
                      </div>
                      <div>
                        <p className="text-xs text-green-300 font-semibold mb-1">Impact :</p>
                        <p className="text-sm text-slate-300">{item.impact}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Examples */}
        {selectedTab === 'examples' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {EXEMPLE_SCENARIOS.map((scenario, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-2xl font-bold text-white">{scenario.question}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
                    <p className="text-red-300 font-semibold mb-3 flex items-center gap-2">
                      <X className="w-5 h-5" />
                      Réponse à éviter
                    </p>
                    <p className="text-slate-300 italic">{scenario.bad}</p>
                  </div>

                  <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6">
                    <p className="text-green-300 font-semibold mb-3 flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Réponse professionnelle
                    </p>
                    <p className="text-slate-300 italic">{scenario.good}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-br from-pink-600/20 to-purple-600/20 border border-pink-500/30 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Conseils Express pour un Discours Impactant
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { emoji: '⏸️', title: 'Maîtrise les silences', desc: 'Un silence vaut mieux qu\'un "euh"' },
              { emoji: '🎯', title: 'Sois concret', desc: 'Remplace le vague par des exemples précis' },
              { emoji: '💪', title: 'Affirme-toi', desc: 'Élimine les mots qui minimisent ("un peu", "peut-être")' },
              { emoji: '📝', title: 'Structure', desc: 'Utilise "Premièrement... Deuxièmement..."' },
              { emoji: '🔄', title: 'Reformule', desc: 'Répète la question pour gagner du temps' },
              { emoji: '✨', title: 'Vocabulaire riche', desc: 'Varie ton lexique, évite les répétitions' },
            ].map((tip, index) => (
              <div key={index} className="bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">{tip.emoji}</div>
                <p className="font-bold text-white mb-1 text-sm">{tip.title}</p>
                <p className="text-xs text-slate-400">{tip.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
