import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Gem, Headphones, Image, MonitorSmartphone, Wand2 } from 'lucide-react';

const services = [
  {
    title: 'Free Domain for 1 Year',
    description: 'Get one free .info or .online domain for one year with selected website packages.',
    icon: Gem,
  },
  {
    title: '1 Free Service Update',
    description: 'One free website update or service modification is included after delivery.',
    icon: Wand2,
  },
  {
    title: 'Customization Available',
    description: 'Request personalized sections, colors, branding, and content based on your profession.',
    icon: Image,
  },
  {
    title: 'Additional AI Integration',
    description: 'Add optional AI-powered features and modern integrations for advanced digital experiences.',
    icon: BrainCircuit,
  },
  {
    title: 'Smooth Working Premium Design',
    description: 'Modern, responsive, smooth portfolio websites built for personal branding and online presence.',
    icon: MonitorSmartphone,
  },
  {
    title: '24/7 Support',
    description: 'Dedicated support team ready to help you succeed.',
    icon: Headphones,
  },
];

const WhatWeProvide = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-b from-white via-pink-50/40 to-white px-4 py-24 text-gray-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(236,29,121,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.10),transparent_34%)]" />
      <div className="absolute left-1/2 top-0 h-px w-4/5 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-2 shadow-glow-pink backdrop-blur-md">
            <Gem size={16} className="text-primary" />
            <span className="text-sm font-semibold gradient-text">Why Choose Us</span>
          </div>
          <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
            Why Build <span className="gradient-text">With Sara?</span>
          </h2>
          <p className="text-base leading-7 text-gray-600 md:text-lg">
            Everything your premium portfolio needs to look professional, feel smooth, and convert visitors into real opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative min-h-[220px] overflow-hidden rounded-2xl border border-white/80 bg-white/75 p-6 shadow-glass backdrop-blur-xl transition-all duration-300 hover:border-primary/35 hover:bg-white hover:shadow-glow-pink"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                <div className="relative z-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-gradient-to-br from-white via-pink-50 to-purple-50 text-primary shadow-glow-pink transition-transform duration-300 group-hover:scale-105">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg">
                      <Icon size={24} strokeWidth={2.2} />
                    </div>
                  </div>
                  <h3 className="mb-3 text-xl font-black text-gray-900">{service.title}</h3>
                  <p className="text-sm leading-6 text-gray-600">{service.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeProvide;
