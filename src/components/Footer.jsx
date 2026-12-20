import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin } from 'lucide-react';

const WhatsAppIcon = ({ size = 19 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M16.01 3.2c-7.04 0-12.77 5.67-12.77 12.65 0 2.23.59 4.4 1.71 6.31L3.14 28.8l6.83-1.78a12.9 12.9 0 0 0 6.04 1.5c7.04 0 12.77-5.67 12.77-12.65S23.05 3.2 16.01 3.2Zm0 23.17c-1.91 0-3.78-.51-5.41-1.48l-.39-.23-4.05 1.06 1.08-3.91-.25-.4a10.42 10.42 0 0 1-1.6-5.55c0-5.79 4.76-10.5 10.62-10.5s10.62 4.71 10.62 10.5-4.76 10.51-10.62 10.51Zm5.83-7.86c-.32-.16-1.89-.92-2.18-1.02-.29-.11-.51-.16-.72.16-.21.31-.82 1.02-1 1.23-.19.21-.37.24-.69.08-.32-.16-1.36-.5-2.59-1.59-.96-.85-1.6-1.9-1.79-2.22-.19-.31-.02-.48.14-.64.14-.14.32-.37.48-.55.16-.18.21-.31.32-.52.11-.21.05-.39-.03-.55-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.53-.72-.54h-.61c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.61s1.13 3.03 1.29 3.24c.16.21 2.23 3.37 5.41 4.73.76.32 1.35.52 1.81.66.76.24 1.45.21 2 .13.61-.09 1.89-.76 2.16-1.49.27-.73.27-1.36.19-1.49-.08-.13-.29-.21-.61-.37Z" />
  </svg>
);

const Footer = () => {
  const socialLinks = [
    { 
      icon: WhatsAppIcon, 
      label: 'WhatsApp', 
      href: 'https://wa.me/917007495359',
      gradient: 'from-green-400 to-emerald-600'
    },
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      href: 'https://www.linkedin.com/company/build-with-sara/',
      gradient: 'from-blue-500 to-sky-600'
    },
    { 
      icon: Mail, 
      label: 'Email', 
      href: 'mailto:buildwithsara18@gmail.com',
      gradient: 'from-pink-500 to-rose-600'
    },
  ];

  return (
    <footer id="contact" className="bg-gradient-to-t from-gray-900 via-gray-800 to-gray-900 text-white py-20 px-4 relative overflow-hidden">
      {/* Background Animation */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/logo-sara.webp"
                alt="Build With Sara"
                className="h-8 w-8"
              />
              <span className="text-2xl font-bold gradient-text">Build With Sara</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Premium portfolio websites and digital experiences for modern professionals.
            </p>
          </motion.div>

          {/* Connect Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-bold text-lg mb-4">Connect</h3>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, label, href, gradient }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center hover:shadow-lg transition-all text-white`}
                  title={label}
                >
                  <Icon size={19} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-8" />

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="text-gray-400 text-sm">
            © 2026 Build With Sara. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            Designed & Developed by Build With Sara.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="/privacy" className="text-gray-400 hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="/terms" className="text-gray-400 hover:text-primary transition-colors">
              Terms
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
