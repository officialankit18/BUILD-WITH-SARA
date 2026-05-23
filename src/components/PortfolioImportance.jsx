import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, ExternalLink, Mail, Monitor, Shield, Smartphone, Sparkles, Star } from 'lucide-react';

const benefits = [
  {
    title: 'Strong Digital Presence',
    description: 'Build a modern online identity that represents your professional journey and personal brand.',
    icon: Sparkles,
  },
  {
    title: 'Professional Online Presence',
    description: 'Create a premium digital profile beyond resumes and social media platforms.',
    icon: Monitor,
  },
  {
    title: 'Better Credibility & Trust',
    description: 'A personal website makes you appear more professional, modern, and trustworthy.',
    icon: Shield,
  },
  {
    title: 'Showcase Skills & Achievements',
    description: 'Display projects, certifications, experience, and accomplishments in one place.',
    icon: Star,
  },
  {
    title: 'Easy Resume & Portfolio Sharing',
    description: 'Share a single professional link with recruiters, clients, or companies anytime.',
    icon: ExternalLink,
  },
  {
    title: 'Personal Branding',
    description: 'Stand out from other professionals with a clean and modern personal brand identity.',
    icon: CheckCircle2,
  },
  {
    title: 'More Career & Client Opportunities',
    description: 'Increase visibility and create better networking and professional opportunities.',
    icon: Mail,
  },
  {
    title: 'Mobile-Friendly Experience',
    description: 'Access and share your portfolio smoothly across all devices.',
    icon: Smartphone,
  },
  {
    title: 'Modern Premium Design',
    description: 'Clean, responsive, smooth, and visually attractive portfolio experience.',
    icon: Calendar,
  },
];

const PortfolioImportance = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-purple-50/40 to-white px-4 py-24 text-gray-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(236,29,121,0.12),transparent_32%),radial-gradient(circle_at_85%_80%,rgba(168,85,247,0.10),transparent_34%)]" />
      <div className="absolute left-1/2 top-0 h-px w-4/5 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/35 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-2 shadow-glow-pink backdrop-blur-md">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm font-semibold gradient-text">Why Do You Need a Portfolio Website?</span>
          </div>
          <h2 className="mb-5 text-4xl font-black tracking-tight md:text-5xl lg:text-6xl">
            Stand Out With a <span className="gradient-text">Modern Digital Presence</span>
          </h2>
          <p className="text-base leading-7 text-gray-600 md:text-lg">
            In today&apos;s digital world, a portfolio website helps professionals create a stronger digital presence, improve credibility, and build a more premium online identity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -8 }}
                className="group relative min-h-[230px] overflow-hidden rounded-2xl border border-white/80 bg-white/75 p-6 shadow-glass backdrop-blur-xl transition-all duration-300 hover:border-primary/35 hover:bg-white hover:shadow-glow-pink"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />

                <div className="relative z-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-gradient-to-br from-white via-pink-50 to-purple-50 text-primary shadow-glow-pink transition-transform duration-300 group-hover:scale-105">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg">
                      <Icon size={24} strokeWidth={2.2} />
                    </div>
                  </div>
                  <h3 className="mb-3 text-xl font-black text-gray-900">{benefit.title}</h3>
                  <p className="text-sm leading-6 text-gray-600">{benefit.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-14 text-center"
        >
          <a
            href="#templates"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-sm font-black text-white shadow-lg transition hover:scale-[1.03] btn-glow"
          >
            Build My Portfolio Website
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioImportance;
