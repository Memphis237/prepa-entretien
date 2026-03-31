import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Clock, Award, Calendar, TrendingUp, Search, Filter } from 'lucide-react';

interface ExamsPageProps {
  onSelectExam: (exam: any) => void;
  user: any;
}

const EXAMS_DATA = [
  {
    id: 1,
    title: 'Examen Final Mathématiques',
    subject: 'Mathématiques',
    year: '2024',
    semester: '1',
    date: '15 Jan 2024',
    duration: '2h',
    pages: 8,
    hasCorrection: true,
    score: 85,
    difficulty: 'Moyen',
    topics: ['Algèbre', 'Géométrie', 'Analyse']
  },
  {
    id: 2,
    title: 'Contrôle Continu Physique',
    subject: 'Physique',
    year: '2024',
    semester: '1',
    date: '22 Jan 2024',
    duration: '1h30',
    pages: 6,
    hasCorrection: true,
    score: 72,
    difficulty: 'Difficile',
    topics: ['Mécanique', 'Électricité']
  },
  {
    id: 3,
    title: 'TP Informatique - Algorithmes',
    subject: 'Informatique',
    year: '2024',
    semester: '1',
    date: '28 Jan 2024',
    duration: '3h',
    pages: 4,
    hasCorrection: true,
    score: 90,
    difficulty: 'Facile',
    topics: ['Tri', 'Recherche', 'Complexité']
  },
  {
    id: 4,
    title: 'Examen Blanc Mathématiques',
    subject: 'Mathématiques',
    year: '2023',
    semester: '2',
    date: '10 Déc 2023',
    duration: '2h',
    pages: 10,
    hasCorrection: true,
    score: null,
    difficulty: 'Difficile',
    topics: ['Probabilités', 'Statistiques']
  },
  {
    id: 5,
    title: 'Dissertation Français',
    subject: 'Français',
    year: '2024',
    semester: '1',
    date: '05 Fév 2024',
    duration: '4h',
    pages: 2,
    hasCorrection: true,
    score: 68,
    difficulty: 'Moyen',
    topics: ['Littérature', 'Argumentation']
  },
  {
    id: 6,
    title: 'Test Anglais - TOEIC',
    subject: 'Anglais',
    year: '2024',
    semester: '1',
    date: '12 Fév 2024',
    duration: '2h',
    pages: 12,
    hasCorrection: false,
    score: 78,
    difficulty: 'Moyen',
    topics: ['Listening', 'Reading']
  },
];

export function ExamsPage({ onSelectExam, user }: ExamsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = ['all', 'Mathématiques', 'Physique', 'Informatique', 'Français', 'Anglais'];

  const filteredExams = EXAMS_DATA.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         exam.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || exam.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const averageScore = EXAMS_DATA
    .filter(e => e.score !== null)
    .reduce((acc, e) => acc + (e.score || 0), 0) / EXAMS_DATA.filter(e => e.score !== null).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Examens & Épreuves</h1>
        <p className="text-slate-400">
          Consultez les sujets d'examens passés avec leurs corrections
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">{EXAMS_DATA.length}</p>
          <p className="text-indigo-200 text-sm">Examens disponibles</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-2">
            <Award className="w-8 h-8 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">{Math.round(averageScore)}%</p>
          <p className="text-purple-200 text-sm">Moyenne générale</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">+12%</p>
          <p className="text-pink-200 text-sm">Progression</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">
            {EXAMS_DATA.filter(e => e.score !== null).length}
          </p>
          <p className="text-orange-200 text-sm">Examens passés</p>
        </motion.div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher un examen..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-800 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          {subjects.map(subject => (
            <button
              key={subject}
              onClick={() => setSelectedSubject(subject)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                selectedSubject === subject
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {subject === 'all' ? 'Tous' : subject}
            </button>
          ))}
        </div>
      </div>

      {/* Exams Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExams.map((exam, index) => (
          <motion.div
            key={exam.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelectExam(exam)}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-full">
                    {exam.subject}
                  </span>
                  <span className="text-xs font-medium px-2 py-1 bg-slate-700 text-slate-300 rounded-full">
                    {exam.year} - S{exam.semester}
                  </span>
                  {exam.hasCorrection && (
                    <span className="text-xs font-medium px-2 py-1 bg-green-500/20 text-green-300 rounded-full">
                      ✓ Corrigé
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">
                  {exam.title}
                </h3>
                <p className="text-sm text-slate-400">{exam.date}</p>
              </div>

              {exam.score !== null && (
                <div className="text-right">
                  <div className={`text-2xl font-bold ${
                    exam.score >= 80 ? 'text-green-400' :
                    exam.score >= 60 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {exam.score}%
                  </div>
                  <p className="text-xs text-slate-400">Score</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {exam.topics.map((topic, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{exam.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  <span>{exam.pages} pages</span>
                </div>
              </div>

              <div className={`text-xs font-medium px-3 py-1 rounded-full ${
                exam.difficulty === 'Facile' ? 'bg-green-500/20 text-green-300' :
                exam.difficulty === 'Moyen' ? 'bg-yellow-500/20 text-yellow-300' :
                'bg-red-500/20 text-red-300'
              }`}>
                {exam.difficulty}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Aucun examen trouvé</h3>
          <p className="text-slate-400">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
}
