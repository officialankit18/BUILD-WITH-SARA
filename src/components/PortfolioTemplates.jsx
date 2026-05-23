import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Sparkles, Clock, Shield, Zap, Check, Star, Tag, Gift } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../auth/AuthContext';

const templates = [
  {
    id: 1,
    title: 'Quality Analyst Portfolio',
    profession: 'AI Assistant Portfolio',
    image: '/templates/qa-portfolio.png',
    demoUrl: 'https://himanshusinghparmar.info/',
    color: '#1e3a8a',
    originalPrice: 4000,
    offerPrice: 2000,
    delivery: '3–4 Days',
    features: ['AI Assistant', 'Process Optimization', 'Quality Assurance Audits', 'Team Performance Management', 'Compliance Auditing', 'Sales & Revenue Growth'],
  },
  {
    id: 2,
    title: 'Corporate Trainer & Coach',
    profession: 'Trainer & Leadership Coach',
    image: '/templates/corporate-trainer.png',
    demoUrl: 'https://templatessara.netlify.app/index1',
    color: '#6366f1',
    originalPrice: 3000,
    offerPrice: 1500,
    delivery: '3–4 Days',
    features: ['Interactive Learning Guides', 'Executive Coaching Modules', 'Training Programs Grid', 'Journey Timeline', 'Testimonials Carousel', 'Client Intake Form'],
  },
  {
    id: 3,
    title: 'HR & People Operations',
    profession: 'HR Consultant & Specialist',
    image: '/templates/hr-portfolio.png',
    demoUrl: 'https://templatessara.netlify.app/index2',
    color: '#6d28d9',
    originalPrice: 3000,
    offerPrice: 1500,
    delivery: '3–4 Days',
    features: ['Candidate Sourcing Setup', 'Onboarding Workflows', 'Performance Calibration Guides', 'Talent Acquisition Stats', 'Professional Journey Panel', 'Consultation CTA'],
  },
  {
    id: 4,
    title: 'Business Trainer Portfolio',
    profession: 'L&D Specialist & Business Trainer',
    image: '/templates/business-trainer.png',
    demoUrl: 'https://templatessara.netlify.app/index3',
    color: '#007CC3',
    originalPrice: 3000,
    offerPrice: 1500,
    delivery: '3–4 Days',
    features: ['Agile Transformation Modules', 'Career Highlights Timeline', 'Core L&D Skills Showcase', 'Instructional Design Details', 'Client Consultation Form', 'Clean Modern Layout'],
  },
  {
    id: 5,
    title: 'Executive Manager Portfolio',
    profession: 'Executive & Business Manager',
    image: '/templates/executive-manager.png',
    demoUrl: 'https://templatessara.netlify.app/index4',
    color: '#764ba2',
    originalPrice: 3000,
    offerPrice: 1500,
    delivery: '3–4 Days',
    features: ['Executive Leadership Stats', 'Core Management Skills', 'Corporate Timeline Layout', 'Achievements Showcase', 'Interactive Skill Meters', 'Lead Form'],
  },
];

/* ───────── Template Detail Modal ───────── */
function TemplateDetailModal({ template, onClose, onBuild }) {
  if (!template) return null;
  const t = template;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-gray-100"
      >
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
          <X size={18} />
        </button>

        {/* Preview Image */}
        <div className="relative h-52 sm:h-64 overflow-hidden rounded-t-3xl">
          <img src={t.image} alt={t.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white" style={{ background: t.color }}>{t.profession}</span>
            <h2 className="text-2xl font-black text-white mt-1">{t.title}</h2>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Pricing Card */}
          <div className="relative rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-pink-50 via-white to-purple-50 p-5 overflow-hidden">
            <div className="absolute top-3 right-3 flex items-center gap-2">
              <div className="px-3 py-1 rounded-full bg-gray-900 text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                <Sparkles size={10} /> AI
              </div>
              <div className="px-3 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                <Tag size={10} /> Offer
              </div>
            </div>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-black text-gray-900">₹{t.offerPrice}</span>
              <span className="text-lg text-gray-400 line-through font-semibold mb-1">₹{t.originalPrice}</span>
            </div>
            {/* Domain free */}
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2 mb-3">
              <Gift size={16} className="text-green-600" />
              <span className="text-gray-500 text-sm line-through mr-1">Domain ₹300</span>
              <span className="text-green-600 font-black text-sm">FREE</span>
            </div>
            {/* Delivery */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock size={15} className="text-secondary" />
              <span>Get Within <strong>{t.delivery}</strong></span>
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-1.5"><Zap size={14} className="text-primary" /> Website Features</h3>
            <div className="grid grid-cols-2 gap-2">
              {t.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs text-gray-600 bg-gray-50 rounded-xl px-3 py-2">
                  <Check size={13} className="text-green-500 flex-shrink-0" />{f}
                </div>
              ))}
            </div>
          </div>

          {/* Support */}
          <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-2.5">
            <Shield size={14} className="text-primary" />
            <span>24/7 Support · Free Revisions · WhatsApp: +91 70074 95359</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-1">
            {t.demoUrl && (
              <a href={t.demoUrl} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-bold text-sm hover:border-gray-300 hover:bg-gray-50 transition">
                <ExternalLink size={15} /> Visit Demo
              </a>
            )}
            <button onClick={() => onBuild(t)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-sm shadow-lg hover:opacity-95 transition btn-glow">
              <Sparkles size={15} /> Build My Website
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ───────── Build My Website Form Modal ───────── */
function BuildFormModal({ template, onClose }) {
  const { user, profile, signInWithGoogle } = useAuth();
  const [form, setForm] = useState({ name: '', phone: '', profession: '', linkedin: '', interest: 'interested' });
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.phone.trim() || !form.profession.trim()) return setError('Please fill all required fields');

    setSaving(true);
    try {
      await addDoc(collection(db, 'inquiries'), {
        templateId: template.id,
        templateTitle: template.title,
        templateProfession: template.profession,
        fullName: form.name.trim(),
        phone: form.phone.trim(),
        profession: form.profession.trim(),
        linkedin: form.linkedin.trim(),
        interest: form.interest,
        userId: user?.uid || null,
        userEmail: user?.email || null,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setDone(true);
    } catch (err) {
      setError(err?.message || 'Failed to submit');
    } finally {
      setSaving(false);
    }
  }

  // Not logged in — show login prompt
  if (!user) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
        <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-sm rounded-2xl bg-white shadow-2xl p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield size={28} className="text-primary" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Login Required</h3>
          <p className="text-sm text-gray-500 mb-6">Please login with Google to apply for a portfolio website.</p>
          <button onClick={async () => { try { await signInWithGoogle(); } catch {} }}
            className="w-full px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-sm shadow-lg btn-glow mb-3">
            Login with Google
          </button>
          <button onClick={onClose} className="text-sm text-gray-400 hover:text-gray-600 transition">Cancel</button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl p-6">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
          <X size={16} />
        </button>

        {done ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
              <Check size={32} className="text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Request Submitted!</h3>
            <p className="text-sm text-gray-500">We will contact you within 24 hours on WhatsApp. Thank you for choosing Build With Sara!</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={18} className="text-primary" />
              <h3 className="text-lg font-bold text-gray-900">Build My Website</h3>
            </div>
            <p className="text-xs text-gray-500 mb-5">Template: <strong>{template.title}</strong> · ₹{template.offerPrice}</p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Full Name *</label>
                <input value={form.name} onChange={set('name')} required
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition" placeholder="Your full name" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Phone Number *</label>
                <input value={form.phone} onChange={set('phone')} required inputMode="tel"
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Profession *</label>
                <input value={form.profession} onChange={set('profession')} required
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition" placeholder="e.g. Software Developer" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">LinkedIn / Profile URL (Optional)</label>
                <input value={form.linkedin} onChange={set('linkedin')}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition" placeholder="https://linkedin.com/in/..." />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Interest Level</label>
                <div className="flex gap-3 mt-1">
                  {['interested', 'not_interested'].map((v) => (
                    <label key={v} className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border-2 text-sm font-semibold cursor-pointer transition ${form.interest === v ? 'border-primary bg-primary/5 text-primary' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                      <input type="radio" name="interest" value={v} checked={form.interest === v} onChange={set('interest')} className="hidden" />
                      {v === 'interested' ? '✅ Interested' : '❌ Not Interested'}
                    </label>
                  ))}
                </div>
              </div>

              {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

              <button type="submit" disabled={saving}
                className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-sm shadow-lg btn-glow disabled:opacity-70 transition">
                {saving ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ───────── Main Section ───────── */
const PortfolioTemplates = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [buildTemplate, setBuildTemplate] = useState(null);

  function handleBuild(t) {
    setSelectedTemplate(null);
    setBuildTemplate(t);
  }

  return (
    <>
      <section id="templates" className="py-24 px-4 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        {/* Decorative blobs */}
        <motion.div animate={{ x: [0, 60, 0], y: [0, -40, 0] }} transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-20 -right-40 w-80 h-80 bg-gradient-to-bl from-primary/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-primary/20">
              <Star size={16} className="text-primary" />
              <span className="text-sm font-semibold gradient-text">Premium Templates</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text">Portfolio Templates</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our premium collection of industry-specific portfolio templates, expertly designed for your success.
            </p>
          </motion.div>

          {/* Template Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((t, i) => (
              <motion.div key={t.id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedTemplate(t)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-gray-100">
                  <img src={t.image} alt={t.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-5 py-2.5 bg-white/95 text-gray-900 rounded-full font-bold text-xs flex items-center gap-1.5 shadow-lg">
                      <ExternalLink size={13} /> View Details
                    </span>
                  </div>
                  {/* Price badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-gray-900 text-white text-[10px] font-black shadow-md flex items-center gap-1">
                    <Sparkles size={10} /> AI
                  </div>
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-black shadow-md">
                    ₹{t.offerPrice}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBuild(t);
                    }}
                    className="absolute bottom-3 right-3 px-4 py-2 rounded-full bg-white text-primary text-xs font-black shadow-lg hover:bg-primary hover:text-white transition"
                  >
                    Get Now
                  </button>
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-black shadow-sm">
                    Offer
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: t.color }} />
                      <span className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider truncate">{t.profession}</span>
                    </div>
                    {t.id === 1 && (
                      <span className="shrink-0 rounded-full bg-gray-900 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-md">
                        Premium Portfolio
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">{t.title}</h3>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-xs text-gray-400 line-through">₹{t.originalPrice}</span>
                    <span className="text-sm font-black text-primary">₹{t.offerPrice}</span>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">50% OFF</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <AnimatePresence>
        {selectedTemplate && (
          <TemplateDetailModal template={selectedTemplate} onClose={() => setSelectedTemplate(null)} onBuild={handleBuild} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {buildTemplate && (
          <BuildFormModal template={buildTemplate} onClose={() => setBuildTemplate(null)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default PortfolioTemplates;
