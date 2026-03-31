import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, Clock, FileText, Users, Trophy, Star } from 'lucide-react';

const TIPS = [
  {
    icon: Clock,
    title: 'Avant l\'entretien',
    color: 'cyan',
    tips: [
      'Arrive 10-15 minutes en avance',
      'Recherche l\'entreprise et le poste',
      'Prépare 3-5 questions pertinentes',
    ],
  },
  {
    icon: Users,
    title: 'Pendant l\'entretien',
    color: 'blue',
    tips: [
      'Salue avec une poignée de main ferme',
      'Éteins ton téléphone',
      'Utilise la méthode STAR pour répondre',
    ],
  },
  {
    icon: Trophy,
    title: 'Après l\'entretien',
    color: 'indigo',
    tips: [
      'Envoie un email de remerciement sous 24h',
      'Relance poliment après le délai',
      'Continue ta recherche en parallèle',
    ],
  },
];

const QUESTIONS_TO_ASK = [
  'Quels sont les principaux défis de ce poste ?',
  'Comment mesure-t-on le succès dans cette fonction ?',
  'Quelle est la culture de l\'équipe ?',
  'Quelles sont les opportunités d\'évolution ?',
  'Comment se déroulerait mon parcours d\'intégration ?',
  'Quels sont les projets prioritaires à court terme ?',
];

export function TipsSection() {
  return (
    <section className="py-16 px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full mb-4">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-400 font-medium">Conseils Pratiques</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ta Checklist Complète
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Tous les conseils essentiels avant, pendant et après l'entretien.
          </p>
        </motion.div>

        {/* Timeline Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {TIPS.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
              >
                <div className={`w-10 h-10 bg-${section.color}-500/20 rounded-xl flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 text-${section.color}-400`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{section.title}</h3>
                <ul className="space-y-2">
                  {section.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className={`text-${section.color}-400 mt-0.5`}>✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 rounded-3xl p-1">
            <div className="bg-slate-900 rounded-3xl px-12 py-8">
              <h3 className="text-3xl font-bold text-white mb-4">
                Prêt à Décrocher Ton Contrat ? 🚀
              </h3>
              <p className="text-lg text-slate-300 mb-6 max-w-2xl mx-auto">
                Tu as maintenant toutes les clés pour réussir. La préparation et la confiance sont tes atouts !
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <span className="text-green-300 text-sm">✓ Communication maîtrisée</span>
                </div>
                <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <span className="text-green-300 text-sm">✓ Émotions contrôlées</span>
                </div>
                <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                  <span className="text-green-300 text-sm">✓ Attitude professionnelle</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}