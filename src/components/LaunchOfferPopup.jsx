import { price } from './pricing';
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Gift, Loader2, LogIn, Sparkles, Ticket, X } from 'lucide-react';
import { db } from '../firebase';
import { useAuth } from '../auth/AuthContext';

const OFFER_COLLECTION = 'launchOfferTickets';

function createOfferCode() {
  return `BWS-${Math.floor(100000 + Math.random() * 900000)}`;
}

function getOfferErrorMessage(err) {
  if (err?.code === 'permission-denied' || err?.message?.includes('Missing or insufficient permissions')) {
    return 'Offer system needs Firebase permission setup. Please contact Build With Sara.';
  }

  return err?.message || 'Unable to claim your offer. Please try again.';
}

const LaunchOfferPopup = () => {
  const { user, loading, signInWithGoogle } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [ticket, setTicket] = useState(null);
  const [checkingTicket, setCheckingTicket] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [error, setError] = useState('');



  useEffect(() => {
    if (!isOpen || loading || !user) return;

    let cancelled = false;

    async function loadTicket() {
      setCheckingTicket(true);
      setError('');

      try {
        const ref = doc(db, OFFER_COLLECTION, user.uid);
        const snap = await getDoc(ref);

        if (!cancelled) {
          setTicket(snap.exists() ? snap.data() : null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(getOfferErrorMessage(err));
        }
      } finally {
        if (!cancelled) {
          setCheckingTicket(false);
        }
      }
    }

    loadTicket();

    return () => {
      cancelled = true;
    };
  }, [isOpen, loading, user]);

  async function claimForUser(firebaseUser) {
    const ref = doc(db, OFFER_COLLECTION, firebaseUser.uid);
    const existing = await getDoc(ref);

    if (existing.exists()) {
      const existingTicket = existing.data();
      setTicket(existingTicket);
      return existingTicket;
    }

    const newTicket = {
      uid: firebaseUser.uid,
      email: firebaseUser.email || null,
      name: firebaseUser.displayName || null,
      offerCode: createOfferCode(),
      discountAmount: 249,
      offerTitle: 'Exclusive Launch Offer',
      validFor: 'Personal portfolio website packages only',
      status: 'claimed',
      createdAt: serverTimestamp(),
    };

    await setDoc(ref, newTicket);
    setTicket(newTicket);
    return newTicket;
  }

  async function handleClaimOffer() {
    setClaiming(true);
    setError('');

    try {
      const activeUser = user || (await signInWithGoogle()).user;
      await claimForUser(activeUser);
    } catch (err) {
      setError(getOfferErrorMessage(err));
    } finally {
      setClaiming(false);
    }
  }

  return (
    <AnimatePresence>
      {!isOpen && <div className="bg-stone-50 text-center py-3"><button className="underline font-semibold p-2" onClick={() => setIsOpen(true)}>View the launch discount</button></div>}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[400] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ type: 'spring', damping: 22, stiffness: 260 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/70 bg-white/90 p-6 text-center shadow-2xl backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200 hover:text-gray-900"
            >
              <X size={17} />
            </button>

            <div className="absolute -left-16 -top-16 h-36 w-36 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-secondary/20 blur-3xl" />

            {checkingTicket ? (
              <div className="relative z-10 flex min-h-[340px] flex-col items-center justify-center">
                <Loader2 size={34} className="mb-3 animate-spin text-primary" />
                <p className="text-sm font-semibold text-gray-500">Checking your launch offer...</p>
              </div>
            ) : ticket ? (
              <div className="relative z-10">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-glow-pink">
                  <Ticket size={31} />
                </div>

                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2">
                  <Sparkles size={14} className="text-green-600" />
                  <span className="text-xs font-black uppercase tracking-wider text-green-700">Offer Claimed</span>
                </div>

                <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-white via-pink-50 to-purple-50 p-5 shadow-glass">
                  <h2 className="mb-2 text-2xl font-black text-gray-900">Congratulations!</h2>
                  <p className="mb-5 text-sm leading-6 text-gray-600">
                    You have unlocked an exclusive <strong>{price(249)} off</strong> launch offer from Build With Sara.
                  </p>

                  <div className="mb-5 rounded-2xl border-2 border-dashed border-primary/30 bg-white/80 p-4">
                    <p className="mb-1 text-[11px] font-black uppercase tracking-wider text-gray-400">Offer Code</p>
                    <p className="text-3xl font-black tracking-wide gradient-text">{ticket.offerCode}</p>
                  </div>

                  <p className="text-xs font-semibold text-gray-500">
                    Valid for personal portfolio website packages only.
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative z-10">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-glow-pink">
                  <Gift size={30} />
                </div>

                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-pink-50 px-4 py-2">
                  <Sparkles size={14} className="text-primary" />
                  <span className="text-xs font-black uppercase tracking-wider text-primary">Limited-Time Offer</span>
                </div>

                <h2 className="mb-3 text-2xl font-black leading-tight text-gray-900 sm:text-3xl">
                  Exclusive Launch Offer
                </h2>
                <p className="mb-2 text-lg font-black text-gray-900">
                  First 50 Customers Get <span className="gradient-text">{price(249)} off</span>
                </p>
                <p className="mx-auto mb-6 max-w-sm text-sm leading-6 text-gray-600">
                  Limited-time offer for early clients building their online presence with Build With Sara.
                </p>

                {error && <p className="mb-3 text-xs font-semibold text-red-600">{error}</p>}

                <button
                  type="button"
                  onClick={handleClaimOffer}
                  disabled={claiming || loading}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-black text-white shadow-lg transition hover:scale-[1.02] disabled:opacity-70 btn-glow"
                >
                  {claiming || loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Claiming...
                    </>
                  ) : (
                    <>
                      {!user && <LogIn size={16} />}
                      Claim Your Offer
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LaunchOfferPopup;
