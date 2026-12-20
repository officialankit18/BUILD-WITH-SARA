import { price } from './pricing';
import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { collection, doc, getDocs, serverTimestamp, updateDoc } from 'firebase/firestore';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
  Ticket,
  User,
} from 'lucide-react';
import { db } from '../firebase';
import { useAuth } from '../auth/AuthContext';

const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

function formatDate(value) {
  if (!value) return 'Not available';
  if (value.toDate) return value.toDate().toLocaleString();
  if (value.seconds) return new Date(value.seconds * 1000).toLocaleString();
  return String(value);
}

function sortNewest(items) {
  return [...items].sort((a, b) => {
    const aTime = a.createdAt?.seconds || 0;
    const bTime = b.createdAt?.seconds || 0;
    return bTime - aTime;
  });
}

const StatCard = ({ title, value, icon: Icon }) => (
  <div className="rounded-2xl border border-white/80 bg-white/80 p-5 shadow-glass backdrop-blur-xl">
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-xs font-black uppercase tracking-wider text-gray-400">{title}</p>
        <p className="mt-2 text-3xl font-black text-gray-900">{value}</p>
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-glow-pink">
        <Icon size={23} />
      </div>
    </div>
  </div>
);

const EmptyState = ({ text }) => (
  <div className="rounded-2xl border border-dashed border-gray-200 bg-white/70 p-8 text-center text-sm font-semibold text-gray-400">
    {text}
  </div>
);

const AdminDashboard = () => {
  const { user, loading, signInWithGoogle, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [activeTab, setActiveTab] = useState('inquiries');
  const [loadingData, setLoadingData] = useState(false);
  const [updatingTicket, setUpdatingTicket] = useState('');
  const [error, setError] = useState('');

  const isAdmin = useMemo(() => {
    return !!user?.email && adminEmails.includes(user.email.toLowerCase());
  }, [user?.email]);

  async function loadDashboardData() {
    if (!isAdmin) return;

    setLoadingData(true);
    setError('');

    try {
      const [usersSnap, inquiriesSnap, ticketsSnap] = await Promise.all([
        getDocs(collection(db, 'users')),
        getDocs(collection(db, 'inquiries')),
        getDocs(collection(db, 'launchOfferTickets')),
      ]);

      setUsers(sortNewest(usersSnap.docs.map((item) => ({ id: item.id, ...item.data() }))));
      setInquiries(sortNewest(inquiriesSnap.docs.map((item) => ({ id: item.id, ...item.data() }))));
      setTickets(sortNewest(ticketsSnap.docs.map((item) => ({ id: item.id, ...item.data() }))));
    } catch (err) {
      setError(err?.message || 'Unable to load dashboard data.');
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    loadDashboardData();
  }, [isAdmin]);

  async function expireTicket(ticket) {
    setUpdatingTicket(ticket.id);
    setError('');

    try {
      await updateDoc(doc(db, 'launchOfferTickets', ticket.id), {
        status: 'expired',
        acceptedAt: serverTimestamp(),
        acceptedBy: user.email,
      });

      setTickets((current) =>
        current.map((item) =>
          item.id === ticket.id
            ? { ...item, status: 'expired', acceptedBy: user.email, acceptedAt: { seconds: Math.floor(Date.now() / 1000) } }
            : item,
        ),
      );
    } catch (err) {
      setError(err?.message || 'Unable to expire this ticket.');
    } finally {
      setUpdatingTicket('');
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white via-pink-50/40 to-white">
        <Loader2 className="animate-spin text-primary" size={36} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white via-pink-50/40 to-white px-4">
        <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-xl">
          <ShieldCheck className="mx-auto mb-4 text-primary" size={46} />
          <h1 className="mb-2 text-3xl font-black text-gray-900">Admin Dashboard</h1>
          <p className="mb-6 text-sm leading-6 text-gray-600">Login with your admin Google account to manage users, inquiries, and launch tickets.</p>
          <button onClick={signInWithGoogle} className="w-full rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-black text-white shadow-lg btn-glow">
            Login as Admin
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white via-pink-50/40 to-white px-4">
        <div className="w-full max-w-md rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-xl">
          <ShieldCheck className="mx-auto mb-4 text-red-500" size={46} />
          <h1 className="mb-2 text-3xl font-black text-gray-900">Access Denied</h1>
          <p className="mb-6 text-sm leading-6 text-gray-600">
            {user.email} is not added as an admin. Add this email in <strong>VITE_ADMIN_EMAILS</strong>.
          </p>
          <button onClick={logout} className="rounded-full border border-gray-200 px-6 py-3 text-sm font-black text-gray-700 transition hover:bg-gray-50">
            Logout
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'inquiries', label: 'Purchase Forms', count: inquiries.length },
    { id: 'tickets', label: 'Offer Tickets', count: tickets.length },
    { id: 'users', label: 'Users', count: users.length },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-50/40 to-white px-4 py-8 text-gray-900">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 rounded-3xl border border-white/80 bg-white/80 p-6 shadow-glass backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-pink-50 px-4 py-2">
              <ShieldCheck size={15} className="text-primary" />
              <span className="text-xs font-black uppercase tracking-wider text-primary">Build With Sara Admin</span>
            </div>
            <h1 className="text-3xl font-black md:text-5xl">Admin Dashboard</h1>
            <p className="mt-2 text-sm text-gray-500">Manage customers, website purchase requests, and launch offer tickets.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={loadDashboardData}
              disabled={loadingData}
              className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-3 text-xs font-black text-gray-700 transition hover:border-primary/30 disabled:opacity-70"
            >
              <RefreshCw size={15} className={loadingData ? 'animate-spin' : ''} />
              Refresh
            </button>
            <button onClick={logout} className="rounded-full bg-gray-900 px-5 py-3 text-xs font-black text-white transition hover:bg-gray-800">
              Logout
            </button>
          </div>
        </header>

        {error && <div className="mb-5 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</div>}

        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <StatCard title="Purchase Forms" value={inquiries.length} icon={Mail} />
          <StatCard title="Offer Tickets" value={tickets.length} icon={Ticket} />
          <StatCard title="Users" value={users.length} icon={User} />
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-3 text-xs font-black transition ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow-pink'
                  : 'border border-gray-200 bg-white text-gray-500 hover:text-gray-900'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {loadingData ? (
          <div className="flex items-center justify-center rounded-3xl border border-white/80 bg-white/75 p-16 shadow-glass">
            <Loader2 className="animate-spin text-primary" size={34} />
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {activeTab === 'inquiries' &&
              (inquiries.length ? (
                inquiries.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-glass backdrop-blur-xl">
                    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center">
                      <div>
                        <p className="text-xs font-black uppercase tracking-wider text-primary">{item.templateTitle || 'Website Request'}</p>
                        <h3 className="mt-1 text-2xl font-black text-gray-900">{item.fullName || 'No name'}</h3>
                        <p className="mt-1 text-sm text-gray-500">{item.profession || item.templateProfession || 'Profession not provided'}</p>
                      </div>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p className="flex items-center gap-2"><Phone size={15} className="text-primary" /> {item.phone || 'No phone'}</p>
                        <p className="flex items-center gap-2"><Mail size={15} className="text-primary" /> {item.userEmail || 'No email'}</p>
                        <p className="flex items-center gap-2"><Clock size={15} className="text-primary" /> {formatDate(item.createdAt)}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 lg:justify-end">
                        {item.linkedin && (
                          <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-xs font-black text-white">
                            Profile <ExternalLink size={13} />
                          </a>
                        )}
                        <span className="rounded-full bg-green-50 px-4 py-2 text-xs font-black text-green-700">{item.interest || 'new'}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState text="No purchase forms submitted yet." />
              ))}

            {activeTab === 'tickets' &&
              (tickets.length ? (
                tickets.map((ticket) => {
                  const expired = ticket.status === 'expired';
                  return (
                    <div key={ticket.id} className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-glass backdrop-blur-xl">
                      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-center">
                        <div>
                          <p className="text-xs font-black uppercase tracking-wider text-primary">Offer Code</p>
                          <h3 className="mt-1 text-3xl font-black gradient-text">{ticket.offerCode || 'No code'}</h3>
                          <p className="mt-1 text-sm font-semibold text-gray-500">{ticket.name || 'No name'} · {ticket.email || 'No email'}</p>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>Discount: <strong>{price(ticket.discountAmount || 249)}</strong></p>
                          <p>Valid for: {ticket.validFor || 'Personal portfolio website packages only'}</p>
                          <p>Claimed: {formatDate(ticket.createdAt)}</p>
                          {ticket.acceptedAt && <p>Accepted: {formatDate(ticket.acceptedAt)}</p>}
                        </div>
                        <div className="flex flex-col gap-2 lg:items-end">
                          <span className={`rounded-full px-4 py-2 text-xs font-black ${expired ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                            {expired ? 'Expired' : 'Active'}
                          </span>
                          <button
                            onClick={() => expireTicket(ticket)}
                            disabled={expired || updatingTicket === ticket.id}
                            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-xs font-black text-white shadow-lg transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {updatingTicket === ticket.id ? <Loader2 size={15} className="animate-spin" /> : <CheckCircle2 size={15} />}
                            Accept & Expire
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <EmptyState text="No launch offer tickets claimed yet." />
              ))}

            {activeTab === 'users' &&
              (users.length ? (
                users.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-white/80 bg-white/85 p-5 shadow-glass backdrop-blur-xl">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-center gap-4">
                        {item.photoURL ? (
                          <img src={item.photoURL} alt={item.name || item.email} className="h-14 w-14 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-xl font-black text-white">
                            {(item.name || item.email || 'U').charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <h3 className="text-xl font-black text-gray-900">{item.name || 'No name'}</h3>
                          <p className="text-sm text-gray-500">{item.email || 'No email'}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <span className="rounded-full bg-gray-50 px-4 py-2 font-semibold">Phone: {item.phone || 'Not provided'}</span>
                        <span className="rounded-full bg-gray-50 px-4 py-2 font-semibold">Joined: {formatDate(item.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState text="No users found yet." />
              ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
