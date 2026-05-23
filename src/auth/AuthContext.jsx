import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [needsProfile, setNeedsProfile] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      setUser(firebaseUser);
      setProfile(null);
      setNeedsProfile(false);

      if (!firebaseUser) {
        setLoading(false);
        return;
      }

      const ref = doc(db, 'users', firebaseUser.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setProfile(snap.data());
      } else {
        setNeedsProfile(true);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const value = useMemo(
    () => ({
      user,
      profile,
      loading,
      needsProfile,
      signInWithGoogle: () => signInWithPopup(auth, googleProvider),
      logout: () => signOut(auth),
      async completeProfile({ name, phone }) {
        if (!auth.currentUser) throw new Error('Not signed in');
        const uid = auth.currentUser.uid;
        const ref = doc(db, 'users', uid);
        
        // Fetch existing document to preserve createdAt
        const snap = await getDoc(ref);
        const existingData = snap.exists() ? snap.data() : null;

        const data = {
          uid,
          email: auth.currentUser.email ?? null,
          photoURL: auth.currentUser.photoURL ?? null,
          name: String(name ?? '').trim(),
          phone: String(phone ?? '').trim(),
          createdAt: existingData?.createdAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(ref, data, { merge: true });
        setProfile(data);
        setNeedsProfile(false);
      },
    }),
    [user, profile, loading, needsProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

