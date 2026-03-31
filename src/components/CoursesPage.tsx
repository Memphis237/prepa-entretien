import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Clock, BookOpen, CheckCircle, Lock, Search, Filter } from 'lucide-react';

interface CoursesPageProps {
  onSelectCourse: (course: any) => void;
  user: any;
}

const COURSES_DATA = [
  {
    id: 1,
    title: 'Introduction aux Mathématiques',
    subject: 'Mathématiques',
    level: '1',
    duration: '2h 30min',
    lessons: 12,
    progress: 75,
    thumbnail: 'math-intro',
    description: 'Découvrez les bases des mathématiques appliquées',
    instructor: 'Dr. Marie Laurent'
  },
  {
    id: 2,
    title: 'Algèbre Linéaire Avancée',
    subject: 'Mathématiques',
    level: '2',
    duration: '3h 45min',
    lessons: 16,
    progress: 45,
    thumbnail: 'algebra',
    description: 'Maîtrisez les concepts avancés d\'algèbre',
    instructor: 'Prof. Jean Martin'
  },
  {
    id: 3,
    title: 'Physique Quantique',
    subject: 'Physique',
    level: '3',
    duration: '4h 20min',
    lessons: 20,
    progress: 0,
    thumbnail: 'quantum',
    description: 'Explorez les mystères de la physique quantique',
    instructor: 'Dr. Sophie Dubois'
  },
  {
    id: 4,
    title: 'Introduction à la Programmation',
    subject: 'Informatique',
    level: '1',
    duration: '5h 00min',
    lessons: 24,
    progress: 90,
    thumbnail: 'programming',
    description: 'Apprenez les fondamentaux de la programmation',
    instructor: 'Alexandre Chen'
  },
  {
    id: 5,
    title: 'Structures de Données',
    subject: 'Informatique',
    level: '2',
    duration: '4h 15min',
    lessons: 18,
    progress: 60,
    thumbnail: 'data-structures',
    description: 'Maîtrisez les structures de données essentielles',
    instructor: 'Thomas Rousseau'
  },
  {
    id: 6,
    title: 'Littérature Française',
    subject: 'Français',
    level: '1',
    duration: '3h 00min',
    lessons: 15,
    progress: 30,
    thumbnail: 'literature',
    description: 'Découvrez les grands auteurs français',
    instructor: 'Catherine Bernard'
  },
  {
    id: 7,
    title: 'Thermodynamique',
    subject: 'Physique',
    level: '2',
    duration: '3h 30min',
    lessons: 14,
    progress: 55,
    thumbnail: 'thermodynamics',
    description: 'Comprenez les lois de la thermodynamique',
    instructor: 'Dr. Pierre Lefèvre'
  },
  {
    id: 8,
    title: 'Anglais Business',
    subject: 'Anglais',
    level: '2',
    duration: '2h 45min',
    lessons: 12,
    progress: 70,
    thumbnail: 'business-english',
    description: 'Perfectionnez votre anglais professionnel',
    instructor: 'Sarah Williams'
  },
];

export function CoursesPage({ onSelectCourse, user }: CoursesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');

  const subjects = ['all', 'Mathématiques', 'Physique', 'Informatique', 'Français', 'Anglais'];

  const filteredCourses = COURSES_DATA.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || course.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Mes Cours</h1>
        <p className="text-slate-400">
          Accédez à tous vos cours et continuez votre apprentissage
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher un cours..."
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

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all cursor-pointer group"
            onClick={() => onSelectCourse(course)}
          >
            {/* Thumbnail */}
            <div className="relative h-48 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl opacity-20">
                  {course.subject === 'Mathématiques' && '∑'}
                  {course.subject === 'Physique' && '⚛'}
                  {course.subject === 'Informatique' && '</>'}
                  {course.subject === 'Français' && '📚'}
                  {course.subject === 'Anglais' && '🌍'}
                </div>
              </div>
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
              </div>

              {/* Progress Badge */}
              {course.progress > 0 && (
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-lg rounded-full px-3 py-1 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-white text-sm font-medium">{course.progress}%</span>
                </div>
              )}

              {/* Level Badge */}
              <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-lg rounded-full px-3 py-1">
                <span className="text-white text-sm font-medium">Niveau {course.level}</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-full">
                  {course.subject}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                {course.title}
              </h3>

              <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                {course.description}
              </p>

              <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.lessons} leçons</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {course.instructor.split(' ')[0].charAt(0)}{course.instructor.split(' ')[1]?.charAt(0)}
                </div>
                <span className="text-sm text-slate-400">{course.instructor}</span>
              </div>

              {/* Progress Bar */}
              {course.progress > 0 && (
                <div className="mt-4">
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Aucun cours trouvé</h3>
          <p className="text-slate-400">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
}
