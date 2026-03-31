import React from 'react';
import { Briefcase, Heart, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-slate-800 bg-slate-950/80">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-white">Réussir son Entretien</p>
              <p className="text-sm text-slate-400">Décroche le job de tes rêves</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <span>Créé avec</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
            <span>pour les candidats ambitieux</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:contact@example.com"
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm">Contact</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>© 2024 - Tous droits réservés • Ton succès commence ici 🚀</p>
        </div>
      </div>
    </footer>
  );
}
