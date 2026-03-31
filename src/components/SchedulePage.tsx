import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Clock, MapPin, User, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface SchedulePageProps {
  user: any;
}

const SCHEDULE_DATA = {
  '1': { // 1ère année
    monday: [
      { time: '08:00-10:00', subject: 'Mathématiques', teacher: 'Dr. Marie Laurent', room: 'A101', color: 'indigo' },
      { time: '10:15-12:15', subject: 'Physique', teacher: 'Dr. Pierre Lefèvre', room: 'B203', color: 'purple' },
      { time: '14:00-16:00', subject: 'Informatique', teacher: 'Alexandre Chen', room: 'C305', color: 'pink' },
    ],
    tuesday: [
      { time: '08:00-10:00', subject: 'Français', teacher: 'Catherine Bernard', room: 'A102', color: 'orange' },
      { time: '10:15-12:15', subject: 'Anglais', teacher: 'Sarah Williams', room: 'A201', color: 'green' },
      { time: '14:00-17:00', subject: 'TP Informatique', teacher: 'Thomas Rousseau', room: 'Lab 1', color: 'pink' },
    ],
    wednesday: [
      { time: '08:00-10:00', subject: 'Mathématiques', teacher: 'Dr. Marie Laurent', room: 'A101', color: 'indigo' },
      { time: '10:15-12:15', subject: 'Sport', teacher: 'Coach Martin', room: 'Gymnase', color: 'red' },
    ],
    thursday: [
      { time: '08:00-10:00', subject: 'Physique', teacher: 'Dr. Pierre Lefèvre', room: 'B203', color: 'purple' },
      { time: '10:15-12:15', subject: 'Mathématiques', teacher: 'Dr. Marie Laurent', room: 'A101', color: 'indigo' },
      { time: '14:00-16:00', subject: 'Français', teacher: 'Catherine Bernard', room: 'A102', color: 'orange' },
    ],
    friday: [
      { time: '08:00-10:00', subject: 'Anglais', teacher: 'Sarah Williams', room: 'A201', color: 'green' },
      { time: '10:15-12:15', subject: 'Informatique', teacher: 'Alexandre Chen', room: 'C305', color: 'pink' },
      { time: '14:00-16:00', subject: 'TP Physique', teacher: 'Dr. Sophie Dubois', room: 'Lab 2', color: 'purple' },
    ],
  },
};

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

const COLOR_CLASSES: Record<string, string> = {
  indigo: 'from-indigo-600 to-indigo-700 border-indigo-500',
  purple: 'from-purple-600 to-purple-700 border-purple-500',
  pink: 'from-pink-600 to-pink-700 border-pink-500',
  orange: 'from-orange-600 to-orange-700 border-orange-500',
  green: 'from-green-600 to-green-700 border-green-500',
  red: 'from-red-600 to-red-700 border-red-500',
};

export function SchedulePage({ user }: SchedulePageProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');

  const schedule = SCHEDULE_DATA[user.level as keyof typeof SCHEDULE_DATA] || SCHEDULE_DATA['1'];

  const weekNumber = Math.ceil((currentDate.getDate() + new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()) / 7);

  const goToPreviousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Emploi du temps</h1>
          <p className="text-slate-400">
            Semaine {weekNumber} • {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={goToPreviousWeek}
            className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium">
            Aujourd'hui
          </button>

          <button
            onClick={goToNextWeek}
            className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Weekly View */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden">
        {/* Days Header */}
        <div className="grid grid-cols-5 border-b border-slate-800">
          {DAYS.map((day, index) => {
            const dayDate = new Date(currentDate);
            dayDate.setDate(currentDate.getDate() - currentDate.getDay() + index + 1);
            const isToday = dayDate.toDateString() === new Date().toDateString();

            return (
              <div
                key={day}
                className={`p-4 text-center border-r border-slate-800 last:border-r-0 ${
                  isToday ? 'bg-indigo-600/20' : ''
                }`}
              >
                <p className="text-sm text-slate-400 mb-1">{day}</p>
                <p className={`text-2xl font-bold ${isToday ? 'text-indigo-400' : 'text-white'}`}>
                  {dayDate.getDate()}
                </p>
              </div>
            );
          })}
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-5">
          {['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].map((day, dayIndex) => {
            const classes = schedule[day as keyof typeof schedule] || [];
            
            return (
              <div
                key={day}
                className="border-r border-slate-800 last:border-r-0 min-h-[600px] p-3 space-y-3"
              >
                {classes.map((classItem, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: dayIndex * 0.1 + index * 0.05 }}
                    className={`bg-gradient-to-br ${COLOR_CLASSES[classItem.color]} rounded-xl p-4 border-l-4 hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-white" />
                        <span className="text-xs font-medium text-white/90">
                          {classItem.time}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-white font-bold mb-2 text-sm">
                      {classItem.subject}
                    </h3>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-white/80">
                        <User className="w-3 h-3" />
                        <span className="truncate">{classItem.teacher}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/80">
                        <MapPin className="w-3 h-3" />
                        <span>{classItem.room}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6"
        >
          <CalendarIcon className="w-8 h-8 text-white mb-3" />
          <p className="text-2xl font-bold text-white">24</p>
          <p className="text-indigo-200 text-sm">Heures/semaine</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-6"
        >
          <Clock className="w-8 h-8 text-white mb-3" />
          <p className="text-2xl font-bold text-white">5</p>
          <p className="text-purple-200 text-sm">Matières</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl p-6"
        >
          <User className="w-8 h-8 text-white mb-3" />
          <p className="text-2xl font-bold text-white">8</p>
          <p className="text-pink-200 text-sm">Professeurs</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-6"
        >
          <MapPin className="w-8 h-8 text-white mb-3" />
          <p className="text-2xl font-bold text-white">6</p>
          <p className="text-orange-200 text-sm">Salles</p>
        </motion.div>
      </div>

      {/* Legend */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Légende des matières</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { name: 'Mathématiques', color: 'indigo' },
            { name: 'Physique', color: 'purple' },
            { name: 'Informatique', color: 'pink' },
            { name: 'Français', color: 'orange' },
            { name: 'Anglais', color: 'green' },
            { name: 'Sport', color: 'red' },
          ].map(subject => (
            <div key={subject.name} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded bg-gradient-to-br ${COLOR_CLASSES[subject.color]} border-l-4`} />
              <span className="text-sm text-slate-300">{subject.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
