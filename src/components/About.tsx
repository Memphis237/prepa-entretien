import { motion } from "motion/react";
import { ChefHat, Award, Heart, Clock } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <ChefHat className="w-8 h-8" />,
      title: "Chef Étoilé",
      description: "Notre chef primé vous propose une cuisine d'exception avec des produits frais et de saison",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Qualité Premium",
      description: "Des ingrédients soigneusement sélectionnés auprès de producteurs locaux",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion & Tradition",
      description: "Un savoir-faire transmis de génération en génération avec amour",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Service Impeccable",
      description: "Une équipe dévouée pour vous offrir une expérience inoubliable",
    },
  ];

  return (
    <section id="apropos" className="py-20 px-4 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Notre <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">Histoire</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Depuis plus de 20 ans, Le Gourmet est une référence de la gastronomie française,
            alliant tradition et innovation dans chacune de ses créations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-2xl overflow-hidden group"
          >
            <img
              src="https://images.unsplash.com/photo-1717838206417-c4fe2b9fb043?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY2MTMwNzAzfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Chef"
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-3xl text-white mb-6">Une passion pour l'excellence</h3>
            <p className="text-gray-400 text-lg mb-4">
              Chaque plat est une œuvre d'art culinaire, créée avec passion et précision.
              Notre chef étoilé sélectionne personnellement les meilleurs ingrédients pour
              vous offrir une expérience gastronomique unique.
            </p>
            <p className="text-gray-400 text-lg">
              Dans notre restaurant, nous croyons que la cuisine est bien plus qu'un simple
              repas - c'est un moment de partage, de découverte et de plaisir.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-800 p-6 rounded-xl border border-amber-900/30 hover:border-amber-600 transition-all duration-300 hover:shadow-xl hover:shadow-amber-900/20 text-center"
            >
              <div className="inline-flex items-center justify-center p-3 bg-amber-600 rounded-lg mb-4 text-white">
                {feature.icon}
              </div>
              <h3 className="text-xl mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
