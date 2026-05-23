import React from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Zap,
  Palette,
  Gauge,
  Search,
  Star,
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      id: 1,
      title: 'Fully Responsive',
      description: 'Perfect display on all devices - desktop, tablet, and mobile',
      icon: Smartphone,
      color: 'text-blue-500',
      bgGradient: 'from-blue-500/10 to-blue-500/5',
    },
    {
      id: 2,
      title: 'AI-Powered Features',
      description: 'Intelligent recommendations and automation for your portfolio',
      icon: Zap,
      color: 'text-yellow-500',
      bgGradient: 'from-yellow-500/10 to-yellow-500/5',
    },
    {
      id: 3,
      title: 'Modern UI/UX',
      description: 'Beautiful, intuitive interfaces with stunning visual design',
      icon: Palette,
      color: 'text-primary',
      bgGradient: 'from-primary/10 to-primary/5',
    },
    {
      id: 4,
      title: 'Fast Performance',
      description: 'Lightning-fast loading speeds for optimal user experience',
      icon: Gauge,
      color: 'text-green-500',
      bgGradient: 'from-green-500/10 to-green-500/5',
    },
    {
      id: 5,
      title: 'SEO Optimized',
      description: 'Built-in SEO best practices to boost your visibility',
      icon: Search,
      color: 'text-purple-500',
      bgGradient: 'from-purple-500/10 to-purple-500/5',
    },
    {
      id: 6,
      title: 'Personal Branding',
      description: 'Showcase your unique brand identity with premium customization',
      icon: Star,
      color: 'text-secondary',
      bgGradient: 'from-secondary/10 to-secondary/5',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="features" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to create a stunning, high-converting portfolio
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <div className={`bg-gradient-to-br ${feature.bgGradient} rounded-2xl p-8 h-full border border-gray-200 hover:border-gray-300 transition-all card-hover group`}>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className={`${feature.color} mb-6 w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow`}
                  >
                    <Icon size={28} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Background Animation */}
      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-secondary/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none"
      />
    </section>
  );
};

export default Features;
