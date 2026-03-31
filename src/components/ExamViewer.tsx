import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Download, ZoomIn, ZoomOut, Maximize2, ChevronLeft, ChevronRight, MessageSquare, ThumbsUp, ThumbsDown, Star } from 'lucide-react';

interface ExamViewerProps {
  exam: any;
  onBack: () => void;
  userId: string;
}

export function ExamViewer({ exam, onBack, userId }: ExamViewerProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [showComments, setShowComments] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const comments = [
    {
      id: 1,
      user: 'Sophie Martin',
      avatar: 'SM',
      date: '2 jours',
      rating: 5,
      text: 'Excellent sujet, très complet et bien équilibré. Les corrections sont claires.',
    },
    {
      id: 2,
      user: 'Thomas Dubois',
      avatar: 'TD',
      date: '5 jours',
      rating: 4,
      text: 'Bon examen mais un peu difficile pour le temps imparti.',
    },
    {
      id: 3,
      user: 'Marie Laurent',
      avatar: 'ML',
      date: '1 semaine',
      rating: 5,
      text: 'Les exercices sont progressifs et permettent de bien réviser tous les concepts.',
    },
  ];

  const handleSubmitFeedback = () => {
    if (rating > 0 || feedback.trim()) {
      alert('Merci pour votre retour !');
      setRating(0);
      setFeedback('');
    }
  };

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
            <span>Retour aux examens</span>
          </button>

          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-medium px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-full">
                  {exam.subject}
                </span>
                <span className="text-xs font-medium px-2 py-1 bg-slate-700 text-slate-300 rounded-full">
                  {exam.year} - S{exam.semester}
                </span>
                {exam.hasCorrection && (
                  <span className="text-xs font-medium px-2 py-1 bg-green-500/20 text-green-300 rounded-full">
                    ✓ Avec correction
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-white mb-1">{exam.title}</h1>
              <p className="text-slate-400">
                {exam.date} • {exam.duration} • {exam.pages} pages
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                <Download className="w-5 h-5" />
              </button>
              <button
                onClick={() => setShowComments(!showComments)}
                className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* PDF Viewer */}
        <div className="flex-1 p-6">
          {/* Zoom Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={() => setZoom(Math.max(50, zoom - 10))}
              className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <span className="text-white font-medium min-w-[80px] text-center">
              {zoom}%
            </span>
            <button
              onClick={() => setZoom(Math.min(200, zoom + 10))}
              className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors">
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>

          {/* PDF Display */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 mb-6">
            <div
              className="bg-white rounded-lg shadow-2xl mx-auto transition-all"
              style={{
                width: `${zoom}%`,
                aspectRatio: '210/297', // A4 ratio
              }}
            >
              <div className="p-12 text-slate-800">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold mb-2">{exam.title}</h2>
                  <p className="text-slate-600">
                    {exam.date} - Durée: {exam.duration}
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold text-lg mb-3">Exercice 1 (5 points)</h3>
                    <p className="mb-2">
                      Soit f(x) = x² + 2x - 3. Calculer:
                    </p>
                    <ol className="list-decimal list-inside space-y-2 ml-4">
                      <li>Les racines de f(x)</li>
                      <li>Le sommet de la parabole</li>
                      <li>L'axe de symétrie</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg mb-3">Exercice 2 (8 points)</h3>
                    <p className="mb-2">
                      Démontrer que pour tout entier n ≥ 1:
                    </p>
                    <p className="text-center font-mono text-lg my-4">
                      1 + 2 + 3 + ... + n = n(n+1)/2
                    </p>
                    <p>En utilisant le raisonnement par récurrence.</p>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg mb-3">Exercice 3 (7 points)</h3>
                    <p>
                      Dans un repère orthonormé (O, i, j), on considère les points
                      A(1, 2) et B(4, 6).
                    </p>
                    <ol className="list-decimal list-inside space-y-2 ml-4 mt-2">
                      <li>Calculer les coordonnées du vecteur AB</li>
                      <li>Déterminer l'équation de la droite (AB)</li>
                      <li>Calculer la distance AB</li>
                    </ol>
                  </div>
                </div>

                <div className="mt-12 pt-6 border-t-2 border-slate-300 text-center text-sm text-slate-600">
                  Page {currentPage} / {exam.pages}
                </div>
              </div>
            </div>
          </div>

          {/* Page Navigation */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-white font-medium">
              Page {currentPage} / {exam.pages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(exam.pages, currentPage + 1))}
              disabled={currentPage === exam.pages}
              className="p-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comments Sidebar */}
        {showComments && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="w-96 bg-slate-900/50 backdrop-blur-xl border-l border-slate-800 p-6 overflow-y-auto max-h-screen"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Avis et commentaires</h2>
              <button
                onClick={() => setShowComments(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Rating */}
            <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
              <p className="text-sm text-slate-400 mb-2">Votre avis sur cet examen</p>
              <div className="flex gap-2 mb-3">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className={`transition-colors ${
                      star <= rating ? 'text-yellow-400' : 'text-slate-600'
                    }`}
                  >
                    <Star className="w-6 h-6 fill-current" />
                  </button>
                ))}
              </div>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Partagez votre expérience..."
                className="w-full h-24 bg-slate-900 border border-slate-700 rounded-lg p-3 text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none mb-3"
              />
              <button
                onClick={handleSubmitFeedback}
                className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                Publier
              </button>
            </div>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map(comment => (
                <div key={comment.id} className="bg-slate-800/50 rounded-xl p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {comment.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-white text-sm">{comment.user}</p>
                        <span className="text-xs text-slate-400">Il y a {comment.date}</span>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-3 h-3 ${
                              star <= comment.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-slate-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300">{comment.text}</p>
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-700">
                    <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-green-400 transition-colors">
                      <ThumbsUp className="w-3 h-3" />
                      <span>12</span>
                    </button>
                    <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-400 transition-colors">
                      <ThumbsDown className="w-3 h-3" />
                      <span>1</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
