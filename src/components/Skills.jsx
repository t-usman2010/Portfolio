import { motion, useInView, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Code2,
  FileCode2,
  Palette,
  Database,
  Globe,
  Layers,
  Braces,
  Server,
  Sparkles
} from 'lucide-react';

const skills = [
  {
    name: 'HTML5',
    icon: Globe,
    level: 95,
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-500/10',
    description: 'Semantic markup & accessibility'
  },
  {
    name: 'CSS3',
    icon: Palette,
    level: 90,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    description: 'Modern layouts & animations'
  },
  {
    name: 'JavaScript',
    icon: Braces,
    level: 88,
    color: 'from-yellow-400 to-orange-500',
    bgColor: 'bg-yellow-500/10',
    description: 'ES6+, DOM manipulation'
  },
  {
    name: 'TypeScript',
    icon: FileCode2,
    level: 82,
    color: 'from-blue-600 to-blue-400',
    bgColor: 'bg-blue-600/10',
    description: 'Type-safe development'
  },
  {
    name: 'React',
    icon: Code2,
    level: 85,
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-500/10',
    description: 'Components, hooks, state'
  },
  {
    name: 'Node.js',
    icon: Server,
    level: 75,
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    description: 'Backend & APIs'
  },
  {
    name: 'Tailwind CSS',
    icon: Layers,
    level: 92,
    color: 'from-teal-400 to-cyan-500',
    bgColor: 'bg-teal-500/10',
    description: 'Utility-first styling'
  },
  {
    name: 'Databases',
    icon: Database,
    level: 70,
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    description: 'MongoDB, SQL basics'
  },
];

// 3D Tilt Card Component
function SkillCard({ skill, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [15, -15]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-15, 15]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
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
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.215, 0.61, 0.355, 1] }}
      style={{
        perspective: 1000,
      }}
      className="relative"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative group"
      >
        {/* Glow effect */}
        <motion.div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.color} opacity-0 blur-xl transition-opacity duration-500`}
          animate={{ opacity: isHovered ? 0.3 : 0 }}
        />

        {/* Card */}
        <div className="relative glass-card p-6 overflow-hidden transform-gpu">
          {/* Animated border gradient */}
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${skill.color.includes('orange') ? 'rgba(249, 115, 22, 0.3)' : 
                skill.color.includes('blue') ? 'rgba(59, 130, 246, 0.3)' : 
                skill.color.includes('yellow') ? 'rgba(234, 179, 8, 0.3)' : 
                skill.color.includes('cyan') ? 'rgba(6, 182, 212, 0.3)' : 
                skill.color.includes('green') ? 'rgba(34, 197, 94, 0.3)' : 
                skill.color.includes('teal') ? 'rgba(20, 184, 166, 0.3)' : 
                skill.color.includes('purple') ? 'rgba(168, 85, 247, 0.3)' : 'rgba(99, 102, 241, 0.3)'}, transparent)`,
              backgroundSize: '200% 100%',
            }}
            animate={{
              backgroundPosition: isHovered ? ['200% 0%', '-200% 0%'] : '200% 0%',
            }}
            transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
          />

          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-5">
              <motion.div
                className={`p-4 rounded-xl bg-gradient-to-br ${skill.color} shadow-lg`}
                style={{ transform: 'translateZ(40px)' }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <skill.icon className="w-6 h-6 text-white" />
              </motion.div>
              <motion.span
                className="text-3xl font-display font-bold text-dark-500 group-hover:text-white transition-colors duration-300"
                style={{ transform: 'translateZ(20px)' }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  {skill.level}%
                </motion.span>
              </motion.span>
            </div>

            <h3
              className="text-xl font-display font-bold mb-2 group-hover:text-white transition-colors duration-300"
              style={{ transform: 'translateZ(30px)' }}
            >
              {skill.name}
            </h3>
            <p className="text-dark-400 text-sm mb-5" style={{ transform: 'translateZ(20px)' }}>
              {skill.description}
            </p>

            {/* Progress Bar */}
            <div className="relative h-2 bg-dark-700/50 rounded-full overflow-hidden">
              <motion.div
                className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.color} rounded-full`}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: [0.215, 0.61, 0.355, 1] }}
              />
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-100%' }}
                animate={isInView ? { x: '400%' } : { x: '-100%' }}
                transition={{ duration: 1.5, delay: index * 0.1 + 1, ease: 'linear' }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Orbiting skill badge
function OrbitingBadge({ children, duration, delay, radius }) {
  return (
    <motion.div
      className="absolute"
      animate={{
        rotate: 360,
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      style={{
        width: radius * 2,
        height: radius * 2,
        left: `calc(50% - ${radius}px)`,
        top: `calc(50% - ${radius}px)`,
      }}
    >
      <div
        className="absolute px-3 py-1.5 rounded-full bg-dark-800/80 backdrop-blur-sm border border-white/10 text-sm font-medium"
        style={{
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        {children}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const upcomingSkills = ['Next.js', 'GraphQL', 'Docker', 'AWS', 'Python'];

  return (
    <section id="skills" className="py-24 md:py-40 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
          }}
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
            <span>My Skills</span>
          </motion.span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">
            Technologies I{' '}
            <span className="gradient-text">Master</span>
          </h2>

          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            I'm constantly learning and expanding my toolkit. Here are the technologies
            I use to bring ideas to life with precision and creativity.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="relative"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-display font-bold text-dark-300 mb-2">
              Always Learning...
            </h3>
            <p className="text-dark-500">Currently exploring these technologies</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {upcomingSkills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-5 py-2.5 rounded-full bg-dark-800/50 border border-white/5 text-dark-300 font-medium text-sm
                         hover:border-primary-500/30 hover:bg-primary-500/10 hover:text-primary-400 transition-all duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

