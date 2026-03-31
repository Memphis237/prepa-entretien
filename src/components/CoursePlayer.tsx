import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Play, Pause, Volume2, Maximize, CheckCircle, Lock, BookOpen, FileText, Download } from 'lucide-react';

interface CoursePlayerProps {
  course: any;
  onBack: () => void;
  userId: string;
}

const LESSONS_DATA = [
  { id: 1, title: 'Introduction et présentation', duration: '10:30', completed: true, type: 'video' },
  { id: 2, title: 'Concepts fondamentaux', duration: '15:45', completed: true, type: 'video' },
  { id: 3, title: 'Exercices pratiques', duration: '20:15', completed: true, type: 'exercise' },
  { id: 4, title: 'Approfondissement', duration: '18:20', completed: false, type: 'video' },
  { id: 5, title: 'Étude de cas', duration: '25:00', completed: false, type: 'video' },
  { id: 6, title: 'Quiz d\'évaluation', duration: '12:00', completed: false, type: 'quiz' },
  { id: 7, title: 'Techniques avancées', duration: '22:30', completed: false, type: 'video', locked: true },
  { id: 8, title: 'Projet pratique', duration: '30:00', completed: false, type: 'project', locked: true },
];

export function CoursePlayer({ course, onBack, userId }: CoursePlayerProps) {
  const [currentLesson, setCurrentLesson] = useState(LESSONS_DATA[3]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-10">
        <div className="p-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Retour aux cours</span>
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">{course.title}</h1>
              <p className="text-slate-400">Par {course.instructor}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-slate-400">Progression</p>
                <p className="text-2xl font-bold text-white">{course.progress}%</p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-slate-800 flex items-center justify-center relative">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="url(#progress-gradient)"
                    strokeWidth="4"
                    strokeDasharray={`${course.progress * 1.76} 176`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Video Player */}
        <div className="flex-1 p-6 space-y-6">
          {/* Video */}
          <div className="relative bg-black rounded-2xl overflow-hidden aspect-video">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4">
                  {isPlaying ? (
                    <Pause className="w-10 h-10 text-white" />
                  ) : (
                    <Play className="w-10 h-10 text-white ml-1" />
                  )}
                </div>
                <p className="text-white text-lg font-medium">{currentLesson.title}</p>
                <p className="text-slate-400 text-sm mt-1">Durée: {currentLesson.duration}</p>
              </div>
            </div>

            {/* Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <div className="mb-4">
                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    )}
                  </button>
                  <span className="text-white text-sm">5:24 / 18:20</span>
                </div>
                <div className="flex items-center gap-4">
                  <button className="text-white hover:text-indigo-400 transition-colors">
                    <Volume2 className="w-5 h-5" />
                  </button>
                  <button className="text-white hover:text-indigo-400 transition-colors">
                    <Maximize className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
            <div className="border-b border-slate-800 flex">
              {[
                { id: 'overview', label: 'Aperçu' },
                { id: 'resources', label: 'Ressources' },
                { id: 'notes', label: 'Notes' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-6 py-4 font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-white bg-slate-800/50'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">{currentLesson.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    Cette leçon couvre les concepts essentiels que vous devez maîtriser. 
                    Prenez votre temps pour bien comprendre chaque point abordé. 
                    N'hésitez pas à mettre la vidéo en pause et à prendre des notes.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">
                      Concepts clés
                    </span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                      Exemples pratiques
                    </span>
                    <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">
                      Exercices
                    </span>
                  </div>
                </div>
              )}

              {activeTab === 'resources' && (
                <div className="space-y-3">
                  {[
                    { name: 'Support de cours.pdf', size: '2.4 MB', icon: FileText },
                    { name: 'Exercices pratiques.pdf', size: '1.8 MB', icon: FileText },
                    { name: 'Code source exemples.zip', size: '856 KB', icon: Download },
                  ].map((resource, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                          <resource.icon className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div>
                          <p className="text-white font-medium">{resource.name}</p>
                          <p className="text-slate-400 text-sm">{resource.size}</p>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'notes' && (
                <div>
                  <textarea
                    placeholder="Prenez vos notes ici..."
                    className="w-full h-64 bg-slate-800 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Playlist Sidebar */}
        <div className="w-full lg:w-96 bg-slate-900/50 backdrop-blur-xl border-l border-slate-800 p-6 overflow-y-auto max-h-screen">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Contenu du cours
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            {LESSONS_DATA.filter(l => l.completed).length} sur {LESSONS_DATA.length} leçons complétées
          </p>

          <div className="space-y-2">
            {LESSONS_DATA.map((lesson, index) => (
              <motion.button
                key={lesson.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => !lesson.locked && setCurrentLesson(lesson)}
                disabled={lesson.locked}
                className={`w-full text-left p-4 rounded-xl transition-all ${
                  currentLesson.id === lesson.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : lesson.locked
                    ? 'bg-slate-800/30 text-slate-600 cursor-not-allowed'
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {lesson.locked ? (
                      <Lock className="w-5 h-5" />
                    ) : lesson.completed ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-current" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-medium line-clamp-2">{lesson.title}</p>
                      <span className="text-xs whitespace-nowrap">{lesson.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 bg-black/20 rounded">
                        Leçon {index + 1}
                      </span>
                      <span className="text-xs capitalize">{lesson.type}</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
