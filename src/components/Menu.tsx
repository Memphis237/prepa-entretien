import { motion } from "motion/react";
import { UtensilsCrossed } from "lucide-react";

export function Menu() {
  const menuCategories = [
    {
      name: "Entrées",
      items: [
        {
          name: "Foie Gras Maison",
          description: "Foie gras poêlé, chutney de figues et pain d'épices",
          price: "24€",
        },
        {
          name: "Tartare de Saumon",
          description: "Saumon frais, avocat, citron vert et coriandre",
          price: "22€",
        },
        {
          name: "Carpaccio de Bœuf",
          description: "Filet de bœuf, roquette, parmesan et truffe",
          price: "26€",
        },
      ],
    },
    {
      name: "Plats",
      items: [
        {
          name: "Filet de Bœuf Rossini",
          description: "Filet de bœuf, foie gras poêlé, sauce Périgourdine",
          price: "45€",
        },
        {
          name: "Homard Grillé",
          description: "Homard entier grillé, beurre à l'estragon",
          price: "52€",
        },
        {
          name: "Risotto aux Truffes",
          description: "Risotto crémeux, truffe noire et parmesan",
          price: "38€",
        },
      ],
    },
    {
      name: "Desserts",
      items: [
        {
          name: "Soufflé au Chocolat",
          description: "Soufflé chaud, glace vanille de Madagascar",
          price: "16€",
        },
        {
          name: "Tarte Tatin",
          description: "Tarte aux pommes caramélisées, crème fraîche",
          price: "14€",
        },
        {
          name: "Millefeuille Revisité",
          description: "Crème pâtissière, fruits rouges et coulis",
          price: "15€",
        },
      ],
    },
  ];

  return (
    <section id="menu" className="py-20 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Notre <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">Menu</span>
          </h2>
          <p className="text-xl text-gray-400">
            Une sélection de nos spécialités culinaires
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-slate-900 rounded-2xl p-8 border border-amber-900/30 hover:border-amber-600 transition-all duration-300"
            >
              <div className="flex items-center justify-center gap-2 mb-8">
                <UtensilsCrossed className="w-6 h-6 text-amber-500" />
                <h3 className="text-2xl text-amber-400">{category.name}</h3>
              </div>

              <div className="space-y-6">
                {category.items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: (categoryIndex * 0.2) + (index * 0.1) }}
                    viewport={{ once: true }}
                    className="border-b border-amber-900/20 pb-4 last:border-0"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg text-white">{item.name}</h4>
                      <span className="text-amber-400 ml-2">{item.price}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-amber-900/40 to-amber-800/40 p-6 rounded-xl border border-amber-700/50">
            <p className="text-gray-300 text-lg">
              Menu dégustation 5 plats disponible sur réservation - <span className="text-amber-400">95€</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
