import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Palette, Sparkles, Zap, Heart } from "lucide-react";

const specialties = [
  {
    icon: Palette,
    title: "Brand Identity",
    description: "Crafting memorable visual languages that tell your story",
  },
  {
    icon: Sparkles,
    title: "Digital Illustration",
    description: "Bringing imagination to life through vibrant artwork",
  },
  {
    icon: Zap,
    title: "UI/UX Design",
    description: "Creating intuitive experiences that users love",
  },
  {
    icon: Heart,
    title: "Creative Direction",
    description: "Guiding projects from concept to pixel-perfect execution",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 px-6 lg:px-12 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl mb-6 tracking-tight">
            Designing with
            <span className="block mt-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Purpose & Passion
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-xl leading-relaxed text-muted-foreground">
              I believe design is more than aesthetics—it's a conversation between art and function,
              emotion and logic, tradition and innovation.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              With over 8 years of experience spanning brand identity, illustration, and digital
              product design, I help businesses and creatives transform their visions into
              compelling visual narratives.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              My process is collaborative, experimental, and always driven by the desire to create
              work that resonates, inspires, and endures.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-8"
            >
              <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 border border-purple-500/20 rounded-full">
                <p className="text-sm">
                  Based in San Francisco, working globally
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Specialties Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {specialties.map((specialty, index) => (
              <motion.div
                key={specialty.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative p-8 rounded-3xl bg-gradient-to-br from-background to-accent border border-border hover:border-purple-500/50 transition-all duration-300 overflow-hidden"
              >
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="w-14 h-14 mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <specialty.icon className="w-7 h-7 text-purple-600" />
                  </div>
                  <h3 className="text-xl mb-3">{specialty.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {specialty.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
