import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, projects } from "@/components/portfolio/data";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0, scale: 0.95 },
  show: { y: 0, opacity: 1, scale: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("Logos");
  const [selectedLogo, setSelectedLogo] = useState(null);

  const filteredProjects = projects.filter(
    (project) => project.category === activeCategory
  );

  const handleProjectClick = (project) => {
    if (project.category === "Logos") {
      setSelectedLogo(project);
    }
  };

  const closeModal = () => {
    setSelectedLogo(null);
  };

  useEffect(() => {
    if (selectedLogo) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [selectedLogo]);

  return (
    <>
      <section className="py-24 bg-background-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-center">
              Featured Projects
            </h2>

            <p className="text-xl text-foreground-muted text-center mb-12 max-w-2xl mx-auto">
              A curated selection of my recent work across various design
              disciplines
            </p>

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  onClick={() => setActiveCategory(category)}
                  className={`transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground shadow-button"
                      : "border-border text-foreground-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Projects Grid */}
            <motion.div
              key={activeCategory}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  className={`group bg-gradient-card rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-500 hover:scale-105 ${
                    project.category === "Logos" ? "cursor-pointer" : ""
                  }`}
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-86 object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Logo Click Indicator */}
                    {project.category === "Logos" && (
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                        <div className="bg-primary text-primary-foreground p-2 rounded-full shadow-lg">
                          <ExternalLink size={16} />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                      {project.category === "Logos" && (
                        <span className="text-sm text-foreground-muted ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to read more
                        </span>
                      )}
                    </h3>

                    <p className="text-foreground-muted mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo Detail Modal */}
      <AnimatePresence>
        {selectedLogo && (
          <motion.div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={modalVariants}
          >
            <div className="bg-gradient-card rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-card border-b border-border/50 p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    {selectedLogo.title}
                  </h2>
                  <div className="flex gap-2 mt-2">
                    {selectedLogo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={closeModal}
                  className="hover:bg-primary/10 rounded-full p-2"
                >
                  <X size={20} />
                </Button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {/* Image */}
                <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={selectedLogo.image}
                    alt={selectedLogo.title}
                    className="w-full h-96 object-cover"
                  />
                </div>

                {/* Detailed Description */}
                <div className="prose prose-invert max-w-none">
                  <div className="text-foreground-muted leading-relaxed space-y-4 whitespace-pre-wrap">
                    {selectedLogo.detailedDescription}
                  </div>
                </div>

                {/* Close Button */}
                <div className="flex justify-end mt-8 pt-6 border-t border-border/50">
                  <Button
                    onClick={closeModal}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Close Details
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectsSection;
