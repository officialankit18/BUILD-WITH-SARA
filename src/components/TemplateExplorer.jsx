import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ChevronLeft, Monitor, Tablet, Smartphone, Loader2 } from 'lucide-react';

const templates = [
  {
    id: 1,
    title: 'Quality Analyst Portfolio',
    profession: 'AI Assistant Portfolio',
    theme: 'Premium AI',
    color: '#1e3a8a',
    image: '/templates/qa-portfolio.png',
    demoUrl: 'https://himanshusinghparmar.info/',
  },
  {
    id: 2,
    title: 'Corporate Trainer & Coach',
    profession: 'Trainer & Leadership Coach',
    theme: 'Indigo Purple',
    color: '#6366f1',
    image: '/templates/corporate-trainer.png',
    demoUrl: 'https://templatessara.netlify.app/index1',
  },
  {
    id: 3,
    title: 'HR & People Operations',
    profession: 'HR Consultant & Specialist',
    theme: 'Warm Purple',
    color: '#6d28d9',
    image: '/templates/hr-portfolio.png',
    demoUrl: 'https://templatessara.netlify.app/index2',
  },
  {
    id: 4,
    title: 'Business Trainer Portfolio',
    profession: 'L&D Specialist & Business Trainer',
    theme: 'Ocean Blue',
    color: '#007CC3',
    image: '/templates/business-trainer.png',
    demoUrl: 'https://templatessara.netlify.app/index3',
  },
  {
    id: 5,
    title: 'Executive Manager Portfolio',
    profession: 'Executive & Business Manager',
    theme: 'Dark Gold/Violet',
    color: '#764ba2',
    image: '/templates/executive-manager.png',
    demoUrl: 'https://templatessara.netlify.app/index4',
  },
];

const TemplateExplorer = ({ isOpen, onClose }) => {
  const [selected, setSelected] = useState(null);
  const [viewport, setViewport] = useState('desktop');
  const [iframeLoading, setIframeLoading] = useState(true);

  const handleClose = () => {
    setSelected(null);
    onClose();
  };

  const handleSelect = (tpl) => {
    setSelected(tpl);
    setViewport('desktop');
    setIframeLoading(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shrink-0 shadow-sm">
            {selected ? (
              <div className="flex items-center gap-4 w-full">
                <button 
                  onClick={() => setSelected(null)} 
                  className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 font-bold text-sm mr-4 shrink-0 transition"
                >
                  <ChevronLeft size={18} /> Back to Templates
                </button>
                
                {/* Viewport Switcher */}
                <div className="hidden sm:flex items-center gap-1.5 bg-gray-100 rounded-xl p-1 shrink-0">
                  <button 
                    onClick={() => setViewport('desktop')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${viewport === 'desktop' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    <Monitor size={14} /> Desktop
                  </button>
                  <button 
                    onClick={() => setViewport('tablet')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${viewport === 'tablet' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    <Tablet size={14} /> Tablet
                  </button>
                  <button 
                    onClick={() => setViewport('mobile')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${viewport === 'mobile' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                  >
                    <Smartphone size={14} /> Mobile
                  </button>
                </div>

                {/* Mock Address Bar */}
                <div className="flex-1 max-w-md hidden md:flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs text-gray-400 font-mono overflow-hidden whitespace-nowrap">
                  <span className="text-gray-300">https://</span>
                  <span className="text-gray-600 truncate">{selected.demoUrl.replace('https://', '')}</span>
                </div>

                {/* Visit Live Btn */}
                <a 
                  href={selected.demoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="ml-auto flex items-center gap-1.5 px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-xl font-bold text-xs transition"
                >
                  Visit Live <ExternalLink size={12} />
                </a>
              </div>
            ) : (
              <div>
                <h2 className="text-xl font-black text-gray-900">Explore Portfolio Templates</h2>
                <p className="text-xs text-gray-500 font-medium">Click any template to see a live preview</p>
              </div>
            )}
            {!selected && (
              <button 
                onClick={handleClose} 
                className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Body */}
          <div className="flex-1 overflow-auto bg-gray-50">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div 
                  key="preview" 
                  initial={{ opacity: 0, x: 40 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: -40 }} 
                  className="h-full w-full bg-gray-100 flex justify-center items-center p-4 relative overflow-hidden"
                >
                  {/* Loader */}
                  {iframeLoading && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gray-50/80 backdrop-blur-sm">
                      <Loader2 size={36} className="text-primary animate-spin mb-2" />
                      <p className="text-sm font-semibold text-gray-500">Loading Live Template Preview...</p>
                    </div>
                  )}

                  {/* Device mock container */}
                  <div 
                    className="h-full transition-all duration-300 flex items-center justify-center w-full"
                    style={{
                      width: viewport === 'mobile' ? '375px' : viewport === 'tablet' ? '768px' : '100%',
                      maxWidth: '100%',
                    }}
                  >
                    <div className={`w-full h-full bg-white transition-all duration-300 relative ${viewport !== 'desktop' ? 'rounded-2xl border-8 border-gray-800 shadow-2xl overflow-hidden' : ''}`}>
                      <iframe 
                        src={selected.demoUrl} 
                        title={selected.title}
                        className="w-full h-full border-none"
                        onLoad={() => setIframeLoading(false)}
                      />
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="grid" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }} 
                  className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
                >
                  {templates.map((tpl, i) => (
                    <motion.div 
                      key={tpl.id} 
                      initial={{ opacity: 0, y: 20 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      transition={{ delay: i * 0.04 }}
                      onClick={() => handleSelect(tpl)}
                      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/20 border border-gray-200/60 transition-all duration-300 cursor-pointer group flex flex-col h-[320px]"
                    >
                      {/* Thumbnail Container */}
                      <div className="h-48 overflow-hidden relative bg-gray-100 border-b border-gray-100 shrink-0">
                        <img 
                          src={tpl.image} 
                          alt={tpl.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="bg-white text-gray-900 px-4 py-2 rounded-full font-bold text-xs flex items-center gap-1 shadow-md">
                            <ExternalLink size={12} /> Live Preview
                          </span>
                        </div>
                      </div>

                      {/* Content Card Body */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ background: tpl.color }} />
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{tpl.theme}</span>
                          </div>
                          <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors line-clamp-1">{tpl.title}</h3>
                          <p className="text-xs text-gray-500 font-medium line-clamp-1">{tpl.profession}</p>
                        </div>
                        <div className="pt-2 text-xs text-primary font-bold flex items-center gap-1 group-hover:gap-1.5 transition-all">
                          Preview Template <ChevronLeft className="rotate-180" size={14} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TemplateExplorer;
