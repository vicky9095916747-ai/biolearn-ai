import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Bot, Settings, Dna, ChevronRight, LogOut } from 'lucide-react';

import { AuthProvider, useAuth } from './context/AuthContext';

import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ModulesPage from './pages/ModulesPage';
import TutorPage from './pages/TutorPage';
import SettingsPage from './pages/SettingsPage';
import { CRISPRModule } from './pages/CRISPRModule';

import './index.css';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
  { icon: BookOpen, label: 'Modules', to: '/modules' },
  { icon: Bot, label: 'Tutor', to: '/tutor' },
  { icon: Settings, label: 'Settings', to: '/settings' },
];

/* ─── Desktop Sidebar ─── */
function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { displayName, initials, profile, signOut } = useAuth();

  const isActive = (to) => to === '/'
    ? location.pathname === '/'
    : location.pathname.startsWith(to);

  const mastery = profile?.mastery_score ?? 0;

  const handleSignOut = async () => {
    try { await signOut(); } finally { window.location.href = '/auth'; }
  };

  return (
    <aside className="desktop-sidebar" style={{
      width: 260, height: '100vh', position: 'fixed', left: 0, top: 0,
      background: 'rgba(2, 8, 23, 0.92)', backdropFilter: 'blur(24px)',
      borderRight: '1px solid rgba(148,163,184,0.07)',
      display: 'flex', flexDirection: 'column', padding: '24px 16px', zIndex: 50
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 6, marginBottom: 36 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'linear-gradient(135deg, #10b981, #22d3ee)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(16,185,129,0.35)'
        }}>
          <Dna size={22} color="#fff" />
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 17, color: '#f1f5f9', letterSpacing: '-0.3px' }}>BioLearn AI</div>
          <div style={{ fontSize: 10, color: '#64748b', letterSpacing: '1px', fontWeight: 600 }}>ADAPTIVE LEARNING</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#374151', letterSpacing: '1px', padding: '0 14px', marginBottom: 6 }}>NAVIGATION</div>
        {navItems.map(({ icon: Icon, label, to }) => {
          const active = isActive(to);
          return (
            <div key={to}
              onClick={() => navigate(to)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                borderRadius: 10, cursor: 'pointer', transition: 'all 0.2s',
                background: active ? 'rgba(16,185,129,0.1)' : 'transparent',
                color: active ? '#34d399' : '#64748b',
                fontWeight: active ? 600 : 400, fontSize: 14
              }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(148,163,184,0.05)'; e.currentTarget.style.color = '#94a3b8'; } }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; } }}
            >
              <Icon size={18} />
              <span style={{ flex: 1 }}>{label}</span>
              {active && <ChevronRight size={14} />}
            </div>
          );
        })}
      </nav>

      {/* Profile Badge */}
      <div style={{
        background: 'rgba(16,185,129,0.04)', border: '1px solid rgba(16,185,129,0.1)',
        borderRadius: 12, padding: '14px 16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'linear-gradient(135deg, #10b981, #6366f1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 13, color: '#fff', flexShrink: 0
          }}>{initials}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{displayName}</div>
            <div style={{ fontSize: 11, color: '#64748b' }}>{profile?.curriculum || 'AP Biology'}</div>
          </div>
          <button onClick={handleSignOut} title="Sign out" style={{
            background: 'none', border: 'none', cursor: 'pointer', color: '#475569',
            padding: 6, borderRadius: 6, transition: 'color 0.2s', display: 'flex'
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
            onMouseLeave={e => e.currentTarget.style.color = '#475569'}
          >
            <LogOut size={15} />
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ fontSize: 11, color: '#64748b' }}>Overall Mastery</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#34d399' }}>{mastery}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${mastery}%` }} />
        </div>
      </div>
    </aside>
  );
}

/* ─── Mobile Bottom Navigation ─── */
function MobileNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (to) => to === '/'
    ? location.pathname === '/'
    : location.pathname.startsWith(to);

  return (
    <nav className="mobile-bottom-nav">
      {navItems.map(({ icon: Icon, label, to }) => {
        const active = isActive(to);
        return (
          <button
            key={to}
            onClick={() => navigate(to)}
            className={`mobile-nav-item${active ? ' active' : ''}`}
          >
            <Icon size={22} />
            <span className="mobile-nav-label">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* ─── Mobile Top Header ─── */
function MobileHeader() {
  const { displayName, initials, signOut } = useAuth();
  const handleSignOut = async () => {
    try { await signOut(); } finally { window.location.href = '/auth'; }
  };

  return (
    <header style={{
      display: 'none',
      position: 'sticky', top: 0, zIndex: 40,
      background: 'rgba(2,8,23,0.92)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(148,163,184,0.07)',
      padding: '12px 16px',
      alignItems: 'center', justifyContent: 'space-between'
    }} className="mobile-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 9,
          background: 'linear-gradient(135deg, #10b981, #22d3ee)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Dna size={17} color="#fff" />
        </div>
        <span style={{ fontWeight: 800, fontSize: 15, color: '#f1f5f9' }}>BioLearn AI</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'linear-gradient(135deg, #10b981, #6366f1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 12, color: '#fff'
        }}>{initials}</div>
        <button onClick={handleSignOut} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#64748b', padding: 4, display: 'flex'
        }}>
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}

function AppLayout({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#020817' }}>
      <Sidebar />
      <main className="main-content" style={{ marginLeft: 260, flex: 1, position: 'relative', overflowX: 'hidden' }}>
        {/* Ambient glows */}
        <div style={{
          position: 'fixed', top: -100, right: 100, width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(16,185,129,0.05), transparent 70%)',
          pointerEvents: 'none', zIndex: 0
        }} />
        <div style={{
          position: 'fixed', bottom: 0, left: 260, width: 600, height: 400,
          background: 'radial-gradient(circle, rgba(99,102,241,0.04), transparent 70%)',
          pointerEvents: 'none', zIndex: 0
        }} />
        <MobileHeader />
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
      </main>
      <MobileNav />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', background: '#020817',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: 'linear-gradient(135deg, #10b981, #22d3ee)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px', boxShadow: '0 4px 20px rgba(16,185,129,0.35)'
          }}>
            <Dna size={24} color="#fff" />
          </div>
          <p style={{ color: '#64748b', fontSize: 14 }}>Loading BioLearn AI...</p>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

function ComingSoon() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: 80, textAlign: 'center' }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🔬</div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>Module Coming Soon</h2>
      <p style={{ color: '#64748b', fontSize: 14, marginBottom: 28 }}>
        This module is being prepared. Complete your prerequisites first.
      </p>
      <button onClick={() => navigate('/modules')} style={{
        padding: '10px 24px', borderRadius: 10, border: 'none',
        background: 'linear-gradient(135deg, #10b981, #059669)',
        color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer'
      }}>View All Modules</button>
    </div>
  );
}

function AppRoutes() {
  const { user, loading } = useAuth();
  return (
    <Routes>
      <Route path="/auth" element={!loading && user ? <Navigate to="/" replace /> : <AuthPage />} />
      <Route path="/*" element={
        <ProtectedRoute>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/modules" element={<ModulesPage />} />
              <Route path="/tutor" element={<TutorPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/module/BIO-MOD-042" element={<CRISPRModule />} />
              <Route path="/module/:moduleId" element={<ComingSoon />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppLayout>
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
