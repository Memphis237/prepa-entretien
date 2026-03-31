import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ExternalLink, GitBranch } from "lucide-react";

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Une plateforme de commerce électronique complète avec panier, paiement et gestion des commandes.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      github: "#",
      demo: "#",
    },
    {
      title: "Portfolio Interactif",
      description: "Un portfolio moderne avec des animations fluides et un design responsive.",
      technologies: ["React", "Tailwind", "Motion"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      github: "#",
      demo: "#",
    },
    {
      title: "Application de Gestion",
      description: "Outil de gestion de projets avec tableaux Kanban et collaboration en temps réel.",
      technologies: ["Next.js", "TypeScript", "Prisma"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      github: "#",
      demo: "#",
    },
    {
      title: "Blog Moderne",
      description: "Plateforme de blog avec système de commentaires et gestion de contenu.",
      technologies: ["React", "GraphQL", "Sanity"],
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projets" className="py-20 px-4 bg-slate-900" ref={containerRef}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Mes <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Projets</span>
          </h2>
          <p className="text-xl text-gray-400">
            Une sélection de mes réalisations récentes
          </p>
        </motion.div>

        <div className="space-y-16">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const x = useTransform(
              scrollYProgress,
              [index / projects.length, (index + 1) / projects.length],
              [isEven ? -100 : 100, 0]
            );

            return (
              <motion.div
                key={index}
                style={{ x }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 items-center`}
              >
                <div className="flex-1">
                  <div className="relative group overflow-hidden rounded-xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8 gap-4">
                      <a
                        href={project.github}
                        className="p-3 bg-slate-900 hover:bg-purple-600 rounded-full transition-all duration-300 hover:scale-110"
                      >
                        <GitBranch className="w-6 h-6 text-white" />
                      </a>
                      <a
                        href={project.demo}
                        className="p-3 bg-slate-900 hover:bg-purple-600 rounded-full transition-all duration-300 hover:scale-110"
                      >
                        <ExternalLink className="w-6 h-6 text-white" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl mb-4 text-white">{project.title}</h3>
                  <p className="text-gray-400 text-lg mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-purple-900/30 border border-purple-700/50 rounded-full text-purple-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-purple-600 text-white rounded-lg transition-all duration-300"
                    >
                      <GitBranch className="w-5 h-5" />
                      Code
                    </a>
                    <a
                      href={project.demo}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all duration-300"
                    >
                      <ExternalLink className="w-5 h-5" />
                      Démo
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
