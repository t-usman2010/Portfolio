import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { User, Calendar, MapPin, Heart, Download, ArrowRight, Code, Rocket, Target, Lightbulb } from 'lucide-react';

// Counter animation component
const AnimatedCounter = ({ value, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      className="tabular-nums"
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {value}{suffix}
      </motion.span>
    </motion.span>
  );
};

// Floating image decoration
const FloatingDecoration = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{
      y: [0, -15, 0],
      rotate: [0, 5, 0],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  >
    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10" />
  </motion.div>
);

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const stats = [
    { label: 'Age', value: '16', icon: Calendar, color: 'from-blue-500 to-cyan-500' },
    { label: 'Location', value: 'Pakistan', icon: MapPin, color: 'from-purple-500 to-pink-500' },
    { label: 'Passion', value: 'Web Dev', icon: Heart, color: 'from-pink-500 to-red-500' },
  ];

  const qualities = [
    { icon: Code, title: 'Clean Code', description: 'Writing maintainable & scalable code' },
    { icon: Rocket, title: 'Fast Learner', description: 'Quickly adapting to new technologies' },
    { icon: Target, title: 'Goal Oriented', description: 'Focused on delivering results' },
    { icon: Lightbulb, title: 'Problem Solver', description: 'Creative solutions to challenges' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.215, 0.61, 0.355, 1]
      }
    }
  };

  return (
    <section id="about" className="py-24 md:py-40 relative overflow-hidden" ref={containerRef}>
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          style={{ y }}
          className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Visual Side */}
          <motion.div variants={itemVariants} className="relative order-2 lg:order-1">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Floating decorations */}
              <FloatingDecoration className="w-20 h-20 -top-8 -left-8" delay={0} />
              <FloatingDecoration className="w-16 h-16 -bottom-4 -right-4" delay={0.5} />
              <FloatingDecoration className="w-12 h-12 top-1/2 -right-8" delay={1} />

              {/* Background glow */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-purple-500/30 rounded-3xl blur-2xl"
              />

              {/* Main Card */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative glass-card p-8 lg:p-10 overflow-hidden"
              >
                {/* Animated border */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #6366f1)',
                    backgroundSize: '300% 100%',
                    padding: '1px',
                  }}
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="absolute inset-[1px] rounded-2xl bg-dark-900/95" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Avatar */}
                  <div className="flex items-center justify-center mb-8">
                    <motion.div
                      className="relative"
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="w-36 h-36 rounded-full bg-gradient-to-br from-primary-500 via-purple-500 to-pink-500 p-1">
                        <div className="w-full h-full rounded-full bg-dark-900 flex items-center justify-center">
                          <User className="w-16 h-16 text-primary-400" />
                        </div>
                      </div>
                      {/* Orbiting dots */}
                      <motion.div
                        className="absolute inset-0"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="absolute -top-1 left-1/2 w-3 h-3 rounded-full bg-primary-500 shadow-glow" />
                      </motion.div>
                      <motion.div
                        className="absolute inset-0"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="absolute top-1/2 -right-1 w-2 h-2 rounded-full bg-purple-500" />
                      </motion.div>
                    </motion.div>
                  </div>

                  <h3 className="text-2xl font-display font-bold text-center mb-1">Taha Usman</h3>
                  <p className="text-primary-400 text-center mb-8 font-medium">Full Stack Developer</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="text-center group"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                        >
                          <stat.icon className="w-5 h-5 text-white" />
                        </motion.div>
                        <p className="text-lg font-bold text-white">{stat.value}</p>
                        <p className="text-xs text-dark-400">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div variants={itemVariants} className="space-y-8 order-1 lg:order-2">
            <div>
              <motion.span
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                About Me
              </motion.span>

              <motion.h2
                variants={itemVariants}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight"
              >
                Passionate About
                <br />
                <span className="gradient-text">Digital Excellence</span>
              </motion.h2>
            </div>

            <motion.p variants={itemVariants} className="text-dark-300 text-lg leading-relaxed">
              Hey there! I'm <span className="text-white font-semibold">Taha Usman</span>, a 16-year-old web developer
              with a burning passion for creating beautiful and functional digital experiences. My journey into
              web development started with curiosity and has grown into a dedicated pursuit of excellence.
            </motion.p>

            <motion.p variants={itemVariants} className="text-dark-300 text-lg leading-relaxed">
              I specialize in building modern, responsive web applications using technologies like{' '}
              <span className="text-primary-400 font-medium">React</span>,{' '}
              <span className="text-purple-400 font-medium">TypeScript</span>, and{' '}
              <span className="text-cyan-400 font-medium">Tailwind CSS</span>.
              I believe that great code should not only work perfectly but also be clean, maintainable, and scalable.
            </motion.p>

            {/* Qualities Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 py-4">
              {qualities.map((quality, index) => (
                <motion.div
                  key={quality.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-dark-800/30 border border-white/5 group hover:border-primary-500/30 transition-all duration-300"
                >
                  <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    <quality.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{quality.title}</h4>
                    <p className="text-xs text-dark-400">{quality.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <motion.a
                href="#contact"
                className="btn-primary flex items-center gap-2 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-2 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download CV</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

