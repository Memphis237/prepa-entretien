import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Technologies() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById("technologies");
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  const technologies = [
    { name: "React", color: "#61DAFB" },
    { name: "TypeScript", color: "#3178C6" },
    { name: "JavaScript", color: "#F7DF1E" },
    { name: "Node.js", color: "#339933" },
    { name: "Tailwind CSS", color: "#06B6D4" },
    { name: "Next.js", color: "#FFFFFF" },
    { name: "Git", color: "#F05032" },
    { name: "MongoDB", color: "#47A248" },
  ];

  return (
    <section id="technologies" className="py-20 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Technologies & <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">Compétences</span>
          </h2>
          <p className="text-xl text-gray-400">
            Les outils et technologies que j'utilise au quotidien
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 50 }}
              animate={
                isVisible
                  ? {
                      opacity: 1,
                      y: [0, -15, 0],
                    }
                  : { opacity: 0, y: 50 }
              }
              transition={{
                opacity: { duration: 0.6, delay: index * 0.1 },
                y: {
                  duration: 2,
                  delay: index * 0.15,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                },
              }}
              className="group"
            >
              <div className="bg-slate-900 p-8 rounded-xl border border-purple-900/30 hover:border-purple-600 transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20 flex flex-col items-center justify-center h-full">
                <div
                  className="w-16 h-16 mb-4 rounded-full flex items-center justify-center text-3xl"
                  style={{
                    backgroundColor: `${tech.color}20`,
                    color: tech.color,
                  }}
                >
                  {tech.name.charAt(0)}
                </div>
                <h3 className="text-xl text-white text-center">{tech.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 text-lg">
            Et bien d'autres technologies que j'apprends et maîtrise au fil des projets...
          </p>
        </motion.div>
      </div>
    </section>
  );
}
