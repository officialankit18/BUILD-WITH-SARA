import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../auth/AuthContext';

export default function ProfileModal({ open }) {
  const { user, completeProfile } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const email = useMemo(() => user?.email || '', [user?.email]);

  if (!open) return null;

  async function onSubmit(e) {
    e.preventDefault();
    setError('');

    const cleanedName = String(name).trim();
    const cleanedPhone = String(phone).trim();
    if (!cleanedName) return setError('Please enter your name');
    if (!cleanedPhone) return setError('Please enter your phone number');

    setSaving(true);
    try {
      await completeProfile({ name: cleanedName, phone: cleanedPhone });
    } catch (err) {
      setError(err?.message || 'Could not save profile');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative w-[92%] max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 p-6"
      >
        <h2 className="text-xl font-bold text-gray-900">Complete your profile</h2>
        <p className="mt-1 text-sm text-gray-600">
          First time login. Please enter your name and phone number.
        </p>
        {email ? <p className="mt-2 text-xs text-gray-500">Signed in as {email}</p> : null}

        <form className="mt-5 space-y-3" onSubmit={onSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="Your name"
              autoComplete="name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              placeholder="Phone number"
              inputMode="tel"
              autoComplete="tel"
            />
          </div>

          {error ? <div className="text-sm text-red-600">{error}</div> : null}

          <button
            disabled={saving}
            className="w-full mt-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold text-sm shadow-lg disabled:opacity-70"
            type="submit"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

