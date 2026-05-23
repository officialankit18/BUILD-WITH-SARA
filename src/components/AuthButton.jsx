import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Mail, 
  Phone, 
  Calendar, 
  LogOut, 
  ShieldCheck, 
  Edit2, 
  X 
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import ProfileModal from './ProfileModal';

export default function AuthButton() {
  const { user, profile, loading, needsProfile, signInWithGoogle, logout, completeProfile } = useAuth();
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [saving, setSaving] = useState(false);

  const displayName = useMemo(() => {
    return profile?.name || user?.displayName || user?.email || 'User';
  }, [profile?.name, user?.displayName, user?.email]);

  const photoURL = useMemo(() => {
    return profile?.photoURL || user?.photoURL || null;
  }, [profile?.photoURL, user?.photoURL]);

  // Sync editing fields with profile data when it loads or editing starts
  useEffect(() => {
    if (user) {
      setEditName(profile?.name || user?.displayName || '');
      setEditPhone(profile?.phone || '');
    }
  }, [profile, user]);

  const joinDate = useMemo(() => {
    if (profile?.createdAt) {
      if (profile.createdAt.toDate) {
        return profile.createdAt.toDate().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
      if (profile.createdAt.seconds) {
        return new Date(profile.createdAt.seconds * 1000).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      }
    }
    if (user?.metadata?.creationTime) {
      return new Date(user.metadata.creationTime).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    return 'Not Available';
  }, [profile?.createdAt, user?.metadata?.creationTime]);

  async function handleLogin() {
    setError('');
    try {
      await signInWithGoogle();
    } catch (e) {
      setError(e?.message || 'Login failed');
    }
  }

  async function handleLogout() {
    setError('');
    try {
      await logout();
      setIsOpen(false);
    } catch (e) {
      setError(e?.message || 'Logout failed');
    }
  }

  async function handleSaveProfile(e) {
    e.preventDefault();
    setError('');
    const cleanedName = editName.trim();
    const cleanedPhone = editPhone.trim();

    if (!cleanedName) return setError('Name cannot be empty');
    if (!cleanedPhone) return setError('Phone number cannot be empty');

    setSaving(true);
    try {
      await completeProfile({ name: cleanedName, phone: cleanedPhone });
      setIsEditing(false);
    } catch (err) {
      setError(err?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2">
        <div className="h-9 w-28 rounded-full bg-gray-200/70 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="relative">
      {user ? (
        <div className="flex items-center gap-3">
          {/* Main User Button / Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-gray-100/80 transition duration-200 border border-transparent hover:border-gray-200/50 outline-none select-none group"
          >
            {/* DP / Profile Image */}
            {photoURL ? (
              <img
                src={photoURL}
                alt={displayName}
                className="h-8 w-8 rounded-full object-cover border border-primary/20 shadow-sm transition group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-sm shadow-sm transition group-hover:scale-105">
                {displayName.charAt(0).toUpperCase()}
              </div>
            )}
            {/* Name */}
            <span className="hidden sm:inline-block text-sm font-semibold text-gray-700 max-w-[120px] truncate">
              {displayName}
            </span>
            <ChevronDown size={14} className={`text-gray-400 group-hover:text-gray-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      ) : (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogin}
          className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold text-sm btn-glow shadow-lg"
        >
          Login with Google
        </motion.button>
      )}

      {error && !isOpen ? <span className="absolute -bottom-5 right-0 text-xxs text-red-600 font-medium whitespace-nowrap">{error}</span> : null}

      <AnimatePresence>
        {isOpen && user && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center md:absolute md:inset-auto md:right-0 md:top-full md:mt-2">
            {/* Click outside backdrop */}
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] md:bg-transparent md:backdrop-blur-none"
              onClick={() => {
                setIsOpen(false);
                setIsEditing(false);
                setError('');
              }}
            />

            {/* Profile Popover Card */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 w-[90%] max-w-sm md:w-80 rounded-2xl bg-white/95 border border-gray-100 shadow-2xl p-5 md:p-6 backdrop-blur-md"
            >
              {/* Header Close button for Mobile */}
              <button 
                onClick={() => {
                  setIsOpen(false);
                  setIsEditing(false);
                  setError('');
                }}
                className="absolute top-4 right-4 md:hidden p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition"
              >
                <X size={18} />
              </button>

              {/* Edit Mode vs View Mode */}
              {!isEditing ? (
                <div>
                  {/* Avatar section */}
                  <div className="relative flex justify-center mt-2">
                    <div className="relative group">
                      {photoURL ? (
                        <img
                          src={photoURL}
                          alt={displayName}
                          className="h-20 w-20 rounded-full object-cover border-2 border-primary/40 p-0.5 shadow-md"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent flex items-center justify-center text-white font-bold text-2xl shadow-md">
                          {displayName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="absolute bottom-0 right-0 h-5 w-5 bg-green-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center" title="Online">
                        <span className="h-2.5 w-2.5 rounded-full bg-white animate-ping" />
                      </div>
                    </div>
                  </div>

                  {/* Profile info main */}
                  <div className="text-center mt-3">
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">{displayName}</h3>
                    <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary border border-primary/20">
                      <ShieldCheck size={11} className="fill-primary/10" />
                      Verified Profile
                    </span>
                  </div>

                  {/* Contact Info list */}
                  <div className="mt-5 space-y-3 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-gray-50 text-gray-400 border border-gray-100">
                        <Mail size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Email</p>
                        <p className="text-xs font-medium text-gray-700 truncate">{profile?.email || user?.email || 'N/A'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-gray-50 text-gray-400 border border-gray-100">
                        <Phone size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Phone</p>
                        <p className="text-xs font-medium text-gray-700 truncate">{profile?.phone || 'Not provided'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-gray-50 text-gray-400 border border-gray-100">
                        <Calendar size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Date of Join</p>
                        <p className="text-xs font-medium text-gray-700 truncate">{joinDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex gap-2">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-50 hover:border-gray-300 transition-colors"
                    >
                      <Edit2 size={13} />
                      Edit Info
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-transparent bg-red-50 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100 hover:text-red-700 transition-colors"
                    >
                      <LogOut size={13} />
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                /* Edit Mode Form */
                <form onSubmit={handleSaveProfile}>
                  <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2">Edit Profile Info</h3>
                  
                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">Name</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                        placeholder="Your name"
                        autoComplete="name"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                      <input
                        type="text"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                        placeholder="Phone number"
                        inputMode="tel"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  {error && <div className="mt-3 text-xxs text-red-600 font-medium">{error}</div>}

                  <div className="mt-5 pt-3 border-t border-gray-100 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsEditing(false);
                        setError('');
                        setEditName(profile?.name || user?.displayName || '');
                        setEditPhone(profile?.phone || '');
                      }}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 border border-gray-200 text-gray-600 rounded-xl text-xs font-bold hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-xl text-xs font-bold shadow-md hover:opacity-95 transition disabled:opacity-75"
                    >
                      {saving ? 'Saving...' : 'Save Info'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ProfileModal open={!!user && needsProfile} />
    </div>
  );
}
