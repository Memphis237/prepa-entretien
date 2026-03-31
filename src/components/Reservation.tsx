import { motion } from "motion/react";
import { useState } from "react";
import { Calendar, Clock, Users, Check } from "lucide-react";

export function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
      message: "",
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="reservation" className="py-20 px-4 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Réserver une <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">Table</span>
          </h2>
          <p className="text-xl text-gray-400">
            Réservez dès maintenant votre table pour une expérience inoubliable
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-slate-900 rounded-2xl p-8 md:p-12 border border-amber-900/30"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-amber-900/30 rounded-lg text-white focus:outline-none focus:border-amber-600 transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-amber-900/30 rounded-lg text-white focus:outline-none focus:border-amber-600 transition-colors"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-gray-300 mb-2">
                Téléphone *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800 border border-amber-900/30 rounded-lg text-white focus:outline-none focus:border-amber-600 transition-colors"
                placeholder="+33 6 12 34 56 78"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="date" className="flex items-center gap-2 text-gray-300 mb-2">
                  <Calendar className="w-4 h-4" />
                  Date *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-amber-900/30 rounded-lg text-white focus:outline-none focus:border-amber-600 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="time" className="flex items-center gap-2 text-gray-300 mb-2">
                  <Clock className="w-4 h-4" />
                  Heure *
                </label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-amber-900/30 rounded-lg text-white focus:outline-none focus:border-amber-600 transition-colors"
                >
                  <option value="">Choisir</option>
                  <option value="12:00">12:00</option>
                  <option value="12:30">12:30</option>
                  <option value="13:00">13:00</option>
                  <option value="13:30">13:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                  <option value="21:00">21:00</option>
                </select>
              </div>

              <div>
                <label htmlFor="guests" className="flex items-center gap-2 text-gray-300 mb-2">
                  <Users className="w-4 h-4" />
                  Personnes *
                </label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-amber-900/30 rounded-lg text-white focus:outline-none focus:border-amber-600 transition-colors"
                >
                  <option value="">Nombre</option>
                  <option value="1">1 personne</option>
                  <option value="2">2 personnes</option>
                  <option value="3">3 personnes</option>
                  <option value="4">4 personnes</option>
                  <option value="5">5 personnes</option>
                  <option value="6">6 personnes</option>
                  <option value="7+">7+ personnes</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-300 mb-2">
                Message (optionnel)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 bg-slate-800 border border-amber-900/30 rounded-lg text-white focus:outline-none focus:border-amber-600 transition-colors resize-none"
                placeholder="Allergies, préférences, occasion spéciale..."
              />
            </div>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-green-900/30 border border-green-700 rounded-lg text-green-300 flex items-center gap-2"
              >
                <Check className="w-5 h-5" />
                Réservation envoyée avec succès ! Nous vous confirmerons par email.
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-900/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Envoi en cours..." : "Confirmer la réservation"}
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 text-center text-gray-400"
        >
          <p>
            Pour toute réservation de groupe (8+ personnes), veuillez nous contacter directement au{" "}
            <a href="tel:+33123456789" className="text-amber-400 hover:text-amber-300">
              01 23 45 67 89
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
