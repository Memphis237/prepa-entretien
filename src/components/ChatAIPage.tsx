import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Bot, User, Sparkles, BookOpen, Calculator, Code, Languages, Lightbulb } from 'lucide-react';

interface ChatAIPageProps {
  user: any;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const AI_ASSISTANTS = {
  '1': {
    name: 'Léo - Assistant 1ère année',
    description: 'Spécialisé dans les bases et fondamentaux',
    avatar: '🎓',
    personality: 'Je suis là pour t\'aider avec les concepts de base. N\'hésite pas à me poser des questions simples !',
  },
  '2': {
    name: 'Sophie - Assistant 2ème année',
    description: 'Expertise en sujets intermédiaires',
    avatar: '🔬',
    personality: 'Je peux t\'aider à approfondir tes connaissances et à résoudre des problèmes plus complexes.',
  },
  '3': {
    name: 'Alexandre - Assistant 3ème année',
    description: 'Maîtrise des concepts avancés',
    avatar: '🚀',
    personality: 'Je suis spécialisé dans les concepts avancés et je peux t\'aider avec des projets complexes.',
  },
};

const QUICK_QUESTIONS = [
  { icon: Calculator, text: 'Aide avec un exercice de maths', category: 'Mathématiques' },
  { icon: Code, text: 'Déboguer mon code', category: 'Informatique' },
  { icon: BookOpen, text: 'Expliquer un concept', category: 'Général' },
  { icon: Languages, text: 'Traduire un texte', category: 'Langues' },
];

const AI_RESPONSES: Record<string, string> = {
  'bonjour': 'Bonjour ! Comment puis-je t\'aider aujourd\'hui ? N\'hésite pas à me poser des questions sur tes cours.',
  'aide': 'Je suis là pour t\'aider ! Tu peux me poser des questions sur les mathématiques, la physique, l\'informatique, ou toute autre matière. Quelle est ta question ?',
  'math': 'Les mathématiques sont passionnantes ! Que veux-tu savoir ? Je peux t\'aider avec l\'algèbre, la géométrie, l\'analyse, les probabilités, et bien plus encore.',
  'physique': 'La physique explique le monde qui nous entoure. Sur quel sujet as-tu besoin d\'aide ? Mécanique, électricité, thermodynamique, ou autre ?',
  'informatique': 'L\'informatique est un domaine fascinant ! Que veux-tu apprendre ? Programmation, algorithmes, structures de données ?',
  'default': 'C\'est une excellente question ! Voici ce que je peux te dire : [Réponse simulée]. Pour des explications plus détaillées, je te recommande de consulter les cours vidéo correspondants dans la section "Mes Cours".',
};

function getAIResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('bonjour') || lowerMessage.includes('salut') || lowerMessage.includes('hello')) {
    return AI_RESPONSES['bonjour'];
  }
  if (lowerMessage.includes('aide') || lowerMessage.includes('help')) {
    return AI_RESPONSES['aide'];
  }
  if (lowerMessage.includes('math')) {
    return AI_RESPONSES['math'];
  }
  if (lowerMessage.includes('physique')) {
    return AI_RESPONSES['physique'];
  }
  if (lowerMessage.includes('informatique') || lowerMessage.includes('code') || lowerMessage.includes('programmation')) {
    return AI_RESPONSES['informatique'];
  }
  
  return AI_RESPONSES['default'];
}

export function ChatAIPage({ user }: ChatAIPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `${AI_ASSISTANTS[user.level as keyof typeof AI_ASSISTANTS].personality} Comment puis-je t'aider dans tes études aujourd'hui ?`,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const assistant = AI_ASSISTANTS[user.level as keyof typeof AI_ASSISTANTS] || AI_ASSISTANTS['1'];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(inputValue),
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <div className="space-y-6 h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Assistant IA</h1>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-2xl">
            {assistant.avatar}
          </div>
          <div>
            <p className="text-white font-medium">{assistant.name}</p>
            <p className="text-slate-400 text-sm">{assistant.description}</p>
          </div>
          <div className="ml-auto flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>En ligne</span>
          </div>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {QUICK_QUESTIONS.map((question, index) => {
          const Icon = question.icon;
          return (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleQuickQuestion(question.text)}
              className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-indigo-500/50 transition-all text-left group"
            >
              <Icon className="w-6 h-6 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-sm font-medium text-white mb-1">{question.text}</p>
              <p className="text-xs text-slate-400">{question.category}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-pink-500 to-orange-500'
                  : 'bg-gradient-to-br from-indigo-600 to-purple-600'
              }`}>
                {message.role === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <span className="text-lg">{assistant.avatar}</span>
                )}
              </div>

              <div className={`flex-1 max-w-[70%] ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white'
                    : 'bg-slate-800 text-slate-100'
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
                <span className="text-xs text-slate-500 mt-1 px-2">
                  {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-lg">{assistant.avatar}</span>
              </div>
              <div className="bg-slate-800 rounded-2xl p-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/80">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pose ta question ici..."
              className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span className="hidden sm:inline">Envoyer</span>
            </motion.button>
          </div>
          <p className="text-xs text-slate-500 mt-2 text-center">
            <Sparkles className="w-3 h-3 inline mr-1" />
            L'assistant IA peut faire des erreurs. Vérifiez les informations importantes.
          </p>
        </div>
      </div>

      {/* AI Tips */}
      <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 rounded-2xl p-6">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-white font-bold mb-2">Conseils pour poser de bonnes questions</h3>
            <ul className="text-sm text-slate-300 space-y-1">
              <li>• Sois précis et détaillé dans ta question</li>
              <li>• Indique le contexte (matière, chapitre, niveau)</li>
              <li>• N'hésite pas à demander des exemples ou des explications supplémentaires</li>
              <li>• Si tu ne comprends pas, demande une explication plus simple</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
