import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Folder, ArrowUpRight, Eye, Star, Sparkles } from 'lucide-react';

const projects = [
  {
    title: 'Inkozan',
    description: 'A professional job finding and providing platform connecting talented professionals with opportunities. Features modern UI, advanced search, and real-time notifications.',
    tags: ['React', 'Firebase', 'Tailwind'],
    github: '#',
    live: 'https://inkozan.vercel.app',
    featured: true,
    gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
    stats: { stars: 24, views: '1.2k' }
  },
  {
    title: 'PakAlert',
    description: 'A weather application providing real-time weather alerts and forecasts for Pakistan. Features accurate weather data, beautiful visualizations, and push notifications.',
    tags: ['React', 'Weather API', 'JavaScript', 'CSS3'],
    github: 'https://github.com/t-usman2010/PakAlert.git',
    live: '#',
    featured: true,
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    stats: { stars: 18, views: '890' }
  },
  {
    title: 'E-Commerce Website',
    description: 'A full-featured e-commerce platform with product listings, shopping cart, user authentication, and secure checkout functionality with Stripe integration.',
    tags: ['React', 'Node.js', 'Stripe', 'Tailwind CSS'],
    github: 'https://github.com/t-usman2010/E-Commerce.git',
    live: '#',
    featured: true,
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    stats: { stars: 31, views: '2.1k' }
  },
  {
    title: 'Gym Management System',
    description: 'A comprehensive gym management application for tracking members, scheduling classes, managing subscriptions, and generating reports.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/t-usman2010/Gym-Managment.git',
    live: '#',
    featured: false,
    gradient: 'from-orange-500 via-red-500 to-pink-500',
    stats: { stars: 12, views: '650' }
  },
];

// 3D Tilt Project Card
function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.215, 0.61, 0.355, 1] }}
      style={{ perspective: 1000 }}
      className="relative h-full"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full"
      >
        {/* Glow effect */}
        <motion.div
          className={`absolute -inset-1 rounded-3xl bg-gradient-to-r ${project.gradient} opacity-0 blur-xl transition-all duration-500`}
          animate={{ opacity: isHovered ? 0.4 : 0 }}
        />

        {/* Card */}
        <div className="relative h-full glass-card overflow-hidden group">
          {/* Gradient overlay on hover */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-500`}
            animate={{ opacity: isHovered ? 0.05 : 0 }}
          />

          {/* Animated border */}
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)`,
              backgroundSize: '200% 100%',
            }}
            animate={{
              backgroundPosition: isHovered ? ['200% 0%', '-200% 0%'] : '200% 0%',
            }}
            transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
          />

          {/* Header */}
          <div className="relative p-6 pb-0" style={{ transform: 'translateZ(30px)' }}>
            <div className="flex items-start justify-between mb-4">
              <motion.div
                className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient}`}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Folder className="w-6 h-6 text-white" />
              </motion.div>

              <div className="flex gap-2">
                {project.github !== '#' && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-xl bg-dark-700/50 border border-white/5 text-dark-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <Github className="w-5 h-5" />
                  </motion.a>
                )}
                {project.live !== '#' && (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-xl bg-dark-700/50 border border-white/5 text-dark-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </motion.a>
                )}
              </div>
            </div>

            {/* Featured badge */}
            {project.featured && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: index * 0.15 + 0.3 }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 mb-3"
              >
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="text-xs font-medium text-amber-400">Featured</span>
              </motion.div>
            )}

            <h3 className="text-xl font-display font-bold mb-2 group-hover:text-white transition-colors duration-300">
              {project.title}
            </h3>
          </div>

          {/* Content */}
          <div className="relative p-6 pt-2" style={{ transform: 'translateZ(20px)' }}>
            <p className="text-dark-400 text-sm mb-5 line-clamp-3 group-hover:text-dark-300 transition-colors duration-300">
              {project.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag, tagIndex) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.15 + 0.4 + tagIndex * 0.05 }}
                  className="px-3 py-1.5 text-xs font-medium bg-dark-700/50 border border-white/5 text-dark-300 rounded-lg
                           group-hover:border-primary-500/30 group-hover:bg-primary-500/10 group-hover:text-primary-300 transition-all duration-300"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-1.5 text-dark-500 group-hover:text-dark-400 transition-colors">
                <Star className="w-4 h-4" />
                <span className="text-sm">{project.stats.stars}</span>
              </div>
              <div className="flex items-center gap-1.5 text-dark-500 group-hover:text-dark-400 transition-colors">
                <Eye className="w-4 h-4" />
                <span className="text-sm">{project.stats.views}</span>
              </div>

              {/* View Project Link */}
              <motion.a
                href={project.live !== '#' ? project.live : project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto flex items-center gap-1 text-sm font-medium text-primary-400 opacity-0 group-hover:opacity-100 transition-all duration-300"
                whileHover={{ x: 3 }}
              >
                <span>View Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-40 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span>My Projects</span>
          </motion.span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">
            Featured{' '}
            <span className="gradient-text">Work</span>
          </h2>

          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project represents my
            growth and learning journey as a developer.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.a
            href="https://github.com/t-usman2010"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Animated border */}
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 p-[2px] bg-300% animate-gradient">
              <span className="absolute inset-[2px] rounded-full bg-dark-950 group-hover:bg-dark-900 transition-colors" />
            </span>

            <Github className="w-5 h-5 relative z-10 text-white" />
            <span className="relative z-10 text-white">View More on GitHub</span>
            <ArrowUpRight className="w-5 h-5 relative z-10 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

