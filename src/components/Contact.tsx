import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Adresse",
      content: "123 Avenue des Champs-Élysées",
      content2: "75008 Paris, France",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Téléphone",
      content: "+33 1 23 45 67 89",
      content2: "Réservations: +33 1 23 45 67 90",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "contact@legourmet.fr",
      content2: "reservations@legourmet.fr",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Horaires",
      content: "Déjeuner: 12h00 - 14h30",
      content2: "Dîner: 19h00 - 22h30",
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Nous <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">Contacter</span>
          </h2>
          <p className="text-xl text-gray-400">
            Nous sommes à votre écoute
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-800 p-6 rounded-xl border border-amber-900/30 hover:border-amber-600 transition-all duration-300 hover:shadow-xl hover:shadow-amber-900/20 text-center"
            >
              <div className="inline-flex items-center justify-center p-3 bg-amber-600 rounded-lg mb-4 text-white">
                {info.icon}
              </div>
              <h3 className="text-xl text-white mb-3">{info.title}</h3>
              <p className="text-gray-400 text-sm mb-1">{info.content}</p>
              <p className="text-gray-400 text-sm">{info.content2}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-slate-800 rounded-2xl overflow-hidden border border-amber-900/30"
        >
          <div className="h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.2899950073594!2d2.3069167156744735!3d48.87370937928838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66fec70fb1d8d%3A0x40b82c3688c9460!2sArc%20de%20Triomphe!5e0!3m2!1sfr!2sfr!4v1629814562165!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Localisation du restaurant"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-amber-900/40 to-amber-800/40 p-6 rounded-xl border border-amber-700/50">
            <p className="text-gray-300">
              Fermé le dimanche et lundi | Parking disponible | Accès PMR
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
