import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Github, Linkedin, Twitter, Send, Sparkles, ArrowRight, MessageSquare, Clock, CheckCircle2 } from 'lucide-react';

// Animated Input component
const AnimatedInput = ({ label, type = 'text', placeholder, icon: Icon }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      <div className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
        isFocused ? 'shadow-glow' : ''
      }`}>
        {/* Animated border */}
        <motion.div
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ padding: '1px' }}
          animate={isFocused ? { opacity: 1 } : {}}
        >
          <div className="absolute inset-[1px] rounded-xl bg-dark-900" />
        </motion.div>

        <div className="relative flex items-center bg-dark-800/50 border border-white/5 rounded-xl group-hover:border-transparent transition-colors">
          <div className="pl-4 text-dark-500 group-hover:text-primary-400 transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          {type === 'textarea' ? (
            <textarea
              placeholder={placeholder}
              rows={4}
              onFocus={() => setIsFocused(true)}
              onBlur={(e) => {
                setIsFocused(false);
                setHasValue(e.target.value.length > 0);
              }}
              className="w-full px-4 py-4 bg-transparent text-white placeholder-dark-500 focus:outline-none resize-none"
            />
          ) : (
            <input
              type={type}
              placeholder={placeholder}
              onFocus={() => setIsFocused(true)}
              onBlur={(e) => {
                setIsFocused(false);
                setHasValue(e.target.value.length > 0);
              }}
              className="w-full px-4 py-4 bg-transparent text-white placeholder-dark-500 focus:outline-none"
            />
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Contact Info Card
const ContactCard = ({ icon: Icon, title, value, href, delay, gradient }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="relative group"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />

      <div className="relative glass-card p-6 overflow-hidden">
        {/* Animated shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
        />

        <div className="relative flex flex-col items-center text-center">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`p-4 rounded-xl bg-gradient-to-br ${gradient} mb-4 shadow-lg`}
          >
            <Icon className="w-6 h-6 text-white" />
          </motion.div>
          <p className="text-sm text-dark-400 mb-1">{title}</p>
          {href ? (
            <a
              href={href}
              className="text-lg font-medium text-white hover:text-primary-400 transition-colors break-all"
            >
              {value}
            </a>
          ) : (
            <p className="text-lg font-medium text-white">{value}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Social Link Button
const SocialButton = ({ icon: Icon, href, label, delay, color }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className={`relative p-5 rounded-2xl bg-dark-800/50 border border-white/5 text-dark-400 ${color} transition-all duration-300 group overflow-hidden`}
    >
      {/* Background glow */}
      <span className="absolute inset-0 bg-current opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl" />

      {/* Shine effect */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

      <Icon className="w-6 h-6 relative z-10" />
    </motion.a>
  );
};

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 't.usman36412@gmail.com',
      href: 'mailto:t.usman36412@gmail.com',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Pakistan',
      href: null,
      gradient: 'from-primary-500 to-purple-500'
    },
    {
      icon: Clock,
      title: 'Response Time',
      value: 'Within 24 hours',
      href: null,
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/t-usman2010', label: 'GitHub', color: 'hover:text-white hover:border-white/20' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: 'hover:text-blue-400 hover:border-blue-400/20' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter', color: 'hover:text-sky-400 hover:border-sky-400/20' },
  ];

  const features = [
    { icon: MessageSquare, text: 'Quick Response' },
    { icon: CheckCircle2, text: 'Professional Service' },
    { icon: Sparkles, text: 'Creative Solutions' },
  ];

  return (
    <section id="contact" className="py-24 md:py-40 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6"
          >
            <Mail className="w-4 h-4" />
            <span>Get In Touch</span>
          </motion.span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6">
            Let's Work{' '}
            <span className="gradient-text">Together</span>
          </h2>

          <p className="text-dark-400 text-lg max-w-2xl mx-auto mb-8">
            Have a project in mind or just want to chat? Feel free to reach out.
            I'm always open to discussing new opportunities.
          </p>

          {/* Feature badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800/50 border border-white/5 text-dark-300 text-sm"
              >
                <feature.icon className="w-4 h-4 text-primary-400" />
                <span>{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="grid sm:grid-cols-3 gap-6 mb-12"
          >
            {contactInfo.map((info, index) => (
              <ContactCard
                key={info.title}
                icon={info.icon}
                title={info.title}
                value={info.value}
                href={info.href}
                delay={0.4 + index * 0.1}
                gradient={info.gradient}
              />
            ))}
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ delay: 0.5 }}
            className="relative glass-card p-8 lg:p-12 overflow-hidden"
          >
            {/* Animated gradient border */}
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
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute inset-[1px] rounded-2xl bg-dark-900/95" />
            </motion.div>

            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.6, type: 'spring' }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-glow"
              >
                <Send className="w-8 h-8 text-white" />
              </motion.div>

              <h3 className="text-2xl font-display font-bold mb-4">
                Ready to start a project?
              </h3>
              <p className="text-dark-400 max-w-xl mx-auto mb-8">
                Whether you have a project idea, need help with development, or
                just want to connect, I'd love to hear from you. Drop me an email
                and let's create something amazing together!
              </p>

              <motion.a
                href="mailto:t.usman36412@gmail.com"
                className="inline-flex items-center gap-3 btn-primary text-lg group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail className="w-5 h-5" />
                <span>Send me an Email</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.7 }}
            className="mt-12 text-center"
          >
            <p className="text-dark-400 mb-6">Or find me on social media</p>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <SocialButton
                  key={social.label}
                  icon={social.icon}
                  href={social.href}
                  label={social.label}
                  delay={0.8 + index * 0.1}
                  color={social.color}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

