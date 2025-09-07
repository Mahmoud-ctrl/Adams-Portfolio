import {
  Palette,
  Type,
  Layers,
  Share2,
  Package,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";

const skills = [
  {
    icon: Palette,
    name: "Branding & Identity",
    level: 95,
    description: "Complete brand identity systems",
  },
  {
    icon: Type,
    name: "Logo Design",
    level: 98,
    description: "Memorable and versatile logos",
  },
  {
    icon: Layers,
    name: "Typography",
    level: 90,
    description: "Custom type and font pairing",
  },
  {
    icon: Share2,
    name: "Social Media Design",
    level: 88,
    description: "Engaging social content",
  },
  {
    icon: FileText,
    name: "Print Design",
    level: 85,
    description: "Brochures, business cards, posters",
  },
  {
    icon: Package,
    name: "Packaging Design",
    level: 92,
    description: "Product packaging & labels",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 10,
    },
  },
};

const SkillsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-center">
            Core Expertise
          </h2>

          <p className="text-xl text-foreground-muted text-center mb-16 max-w-2xl mx-auto">
            Specialized skills honed through years of client work and creative
            exploration
          </p>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.name}
                  className="bg-gradient-card p-6 rounded-2xl shadow-card hover:shadow-glow transition-all duration-300 group hover:scale-105"
                  variants={itemVariants}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{skill.name}</h3>
                      <p className="text-foreground-muted text-sm">
                        {skill.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-foreground-muted">
                        Proficiency
                      </span>
                      <span className="text-sm font-semibold">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="h-full bg-primary rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          ease: "easeOut",
                          delay: 0.5,
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
