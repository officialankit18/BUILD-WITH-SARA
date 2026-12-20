import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import AuthButton from './AuthButton';
import { useAuth } from '../auth/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading, signInWithGoogle, logout } = useAuth();

  const navItems = ['Home', 'Templates', 'About', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full top-0 z-50 backdrop-blur-sm bg-white/80 border-b border-gray-200/50"
    >
      <div className="w-full px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <img
              src="/logo-sara.webp"
              alt="Build With Sara"
              className="h-9 w-9 object-contain"
            />
            <span className="text-base sm:text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent whitespace-nowrap">
              Build With Sara
            </span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ y: -1 }}
                className="px-4 py-2 text-gray-700 font-medium text-sm hover:text-primary transition-all relative group"
              >
                {item}
                <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300 rounded-full" />
              </motion.a>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-1 sm:gap-4">
            <AuthButton />

            {/* Mobile Menu Button */}
            <button
              aria-label="Toggle navigation" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-primary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 space-y-1"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button
              disabled={loading}
              onClick={async () => {
                try {
                  if (user) await logout();
                  else await signInWithGoogle();
                  setIsOpen(false);
                } catch {}
              }}
              className="w-full mt-3 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold text-sm disabled:opacity-70"
            >
              {user ? 'Logout' : 'Login'}
            </button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
