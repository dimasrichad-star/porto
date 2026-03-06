import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import { projects } from "../data/projects";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Project not found</h1>
          <Link to="/" className="text-purple-600 hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="pt-20">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 lg:px-12 py-8"
      >
        <Link to="/">
          <motion.button
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Projects
          </motion.button>
        </Link>
      </motion.div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-[60vh] mb-20"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </motion.div>

      {/* Project Info */}
      <div className="max-w-5xl mx-auto px-6 lg:px-12 pb-32">
        {/* Title & Meta */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex flex-wrap gap-4 items-center mb-6">
            <span className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 border border-purple-500/20 text-sm">
              {project.category}
            </span>
            <span className="text-sm text-muted-foreground">{project.year}</span>
            <span className="text-sm text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">{project.client}</span>
          </div>

          <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">{project.title}</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">{project.description}</p>
        </motion.div>

        {/* Project Details Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-12 mb-20 pb-20 border-b border-border"
        >
          <div>
            <h3 className="text-sm text-muted-foreground mb-2">Client</h3>
            <p className="text-lg">{project.client}</p>
          </div>
          <div>
            <h3 className="text-sm text-muted-foreground mb-2">Role</h3>
            <p className="text-lg">{project.role}</p>
          </div>
          <div>
            <h3 className="text-sm text-muted-foreground mb-2">Year</h3>
            <p className="text-lg">{project.year}</p>
          </div>
        </motion.div>

        {/* Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl mb-6">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              The Challenge
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{project.challenge}</p>
        </motion.div>

        {/* Solution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              The Solution
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{project.solution}</p>
        </motion.div>

        {/* Mockups */}
        {project.mockups.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-16 space-y-8"
          >
            {project.mockups.map((mockup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                className="rounded-3xl overflow-hidden shadow-2xl"
              >
                <img src={mockup} alt={`${project.title} mockup ${index + 1}`} className="w-full" />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Outcome */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-16 p-8 rounded-3xl bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-blue-500/5 border border-purple-500/20"
        >
          <h2 className="text-3xl md:text-4xl mb-6">
            <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              The Outcome
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{project.outcome}</p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center"
        >
          <h3 className="text-2xl mb-6">Interested in working together?</h3>
          <Link to="/#contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-full shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 transition-all"
            >
              Get in Touch
              <ExternalLink className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-12 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl tracking-tight">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                STUDIO
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Studio. Design Beyond Boundaries.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
