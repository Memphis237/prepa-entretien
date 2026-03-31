import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Trophy, Clock, TrendingUp, Users, Award, Target } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  user: any;
  showDetailedStats?: boolean;
}

export function Dashboard({ user, showDetailedStats }: DashboardProps) {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    // Calculate user statistics
    const completedCourses = user.completedCourses?.length || 0;
    const totalCourses = 24; // Total courses available
    const progress = Math.round((completedCourses / totalCourses) * 100);
    
    // Generate mock data for charts
    const weeklyProgress = [
      { day: 'Lun', heures: 2.5, cours: 3 },
      { day: 'Mar', heures: 3.2, cours: 4 },
      { day: 'Mer', heures: 1.8, cours: 2 },
      { day: 'Jeu', heures: 4.1, cours: 5 },
      { day: 'Ven', heures: 3.5, cours: 4 },
      { day: 'Sam', heures: 2.0, cours: 2 },
      { day: 'Dim', heures: 1.5, cours: 1 },
    ];

    const subjectProgress = [
      { subject: 'Mathématiques', progress: 85, color: '#6366f1' },
      { subject: 'Physique', progress: 72, color: '#8b5cf6' },
      { subject: 'Informatique', progress: 90, color: '#ec4899' },
      { subject: 'Français', progress: 68, color: '#f59e0b' },
      { subject: 'Anglais', progress: 78, color: '#10b981' },
    ];

    const examScores = [
      { exam: 'Math 1', score: 85 },
      { exam: 'Phys 1', score: 72 },
      { exam: 'Info 1', score: 90 },
      { exam: 'Math 2', score: 88 },
      { exam: 'Phys 2', score: 76 },
    ];

    const classComparison = [
      { name: 'Vous', value: 82 },
      { name: 'Moyenne Classe', value: 75 },
      { name: 'Moyenne École', value: 71 },
    ];

    setStats({
      completedCourses,
      totalCourses,
      progress,
      studyHours: 18.6,
      averageScore: 82,
      weeklyProgress,
      subjectProgress,
      examScores,
      classComparison,
    });
  }, [user]);

  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Bienvenue, {user.name} !
        </h1>
        <p className="text-slate-400">
          Voici un aperçu de votre progression et de vos performances
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-indigo-200 text-sm font-medium">Cours</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">
            {stats.completedCourses}/{stats.totalCourses}
          </p>
          <p className="text-indigo-200 text-sm">Cours complétés</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <span className="text-purple-200 text-sm font-medium">Score</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">{stats.averageScore}%</p>
          <p className="text-purple-200 text-sm">Moyenne générale</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <span className="text-pink-200 text-sm font-medium">Temps</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">{stats.studyHours}h</p>
          <p className="text-pink-200 text-sm">Cette semaine</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-orange-200 text-sm font-medium">Progrès</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">{stats.progress}%</p>
          <p className="text-orange-200 text-sm">Progression totale</p>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-400" />
            Activité de la semaine
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '0.5rem',
                  color: '#fff',
                }}
              />
              <Legend />
              <Bar dataKey="heures" fill="#6366f1" name="Heures d'étude" radius={[8, 8, 0, 0]} />
              <Bar dataKey="cours" fill="#8b5cf6" name="Cours suivis" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Subject Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-400" />
            Progression par matière
          </h3>
          <div className="space-y-4">
            {stats.subjectProgress.map((subject: any, index: number) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-300">{subject.subject}</span>
                  <span className="text-sm font-bold text-white">{subject.progress}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${subject.progress}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Exam Scores Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-pink-400" />
            Évolution des notes
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.examScores}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="exam" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '0.5rem',
                  color: '#fff',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#ec4899"
                strokeWidth={3}
                dot={{ fill: '#ec4899', r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Class Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-orange-400" />
            Comparaison des performances
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.classComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" stroke="#94a3b8" domain={[0, 100]} />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" width={120} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '0.5rem',
                  color: '#fff',
                }}
              />
              <Bar dataKey="value" fill="#f59e0b" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6"
      >
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-400" />
          Succès débloqués
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: 'Premier cours', icon: '🎯', unlocked: true },
            { title: '10 cours terminés', icon: '⭐', unlocked: true },
            { title: 'Note parfaite', icon: '🏆', unlocked: true },
            { title: '30 jours consécutifs', icon: '🔥', unlocked: false },
          ].map((achievement, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border-2 text-center transition-all ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/50'
                  : 'bg-slate-800/30 border-slate-700 opacity-50'
              }`}
            >
              <div className="text-4xl mb-2">{achievement.icon}</div>
              <p className="text-sm font-medium text-white">{achievement.title}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
