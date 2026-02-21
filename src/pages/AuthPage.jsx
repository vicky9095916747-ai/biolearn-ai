import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Dna, Mail, Lock, User, ChevronRight, AlertCircle, Eye, EyeOff, CheckCircle, BookOpen } from 'lucide-react';

const CURRICULA = ['NCERT', 'AP Biology', 'University Level', 'Cambridge A-Level'];

export default function AuthPage() {
    const [mode, setMode] = useState('login'); // 'login' | 'signup'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [curriculum, setCurriculum] = useState('AP Biology');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const { signIn, signUp } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            if (mode === 'login') {
                await signIn({ email, password });
                navigate('/');
            } else {
                if (!fullName.trim()) throw new Error('Please enter your full name.');
                if (password.length < 6) throw new Error('Password must be at least 6 characters.');
                await signUp({ email, password, fullName, curriculum });
                setSuccess('Account created! Check your email to confirm, then sign in.');
                setMode('login');
            }
        } catch (err) {
            setError(err.message || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh', background: '#020817',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24, position: 'relative', overflow: 'hidden'
        }}>
            {/* Background glows */}
            <div style={{
                position: 'fixed', top: -100, left: '30%', width: 600, height: 600,
                background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)',
                pointerEvents: 'none'
            }} />
            <div style={{
                position: 'fixed', bottom: -100, right: '20%', width: 500, height: 500,
                background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
                pointerEvents: 'none'
            }} />

            <div style={{ width: '100%', maxWidth: 460, animation: 'slideInUp 0.4s ease-out' }}>

                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: 36 }}>
                    <div style={{
                        width: 56, height: 56, borderRadius: 16,
                        background: 'linear-gradient(135deg, #10b981, #22d3ee)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 14px',
                        boxShadow: '0 8px 32px rgba(16,185,129,0.35)'
                    }}>
                        <Dna size={28} color="#fff" />
                    </div>
                    <h1 style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.4px', marginBottom: 4 }}>
                        BioLearn <span className="text-gradient">AI</span>
                    </h1>
                    <p style={{ color: '#64748b', fontSize: 13 }}>
                        {mode === 'login' ? 'Sign in to continue your learning journey' : 'Create your adaptive learning profile'}
                    </p>
                </div>

                {/* Card */}
                <div className="glass-card" style={{ padding: '32px 28px' }}>

                    {/* Tab Toggle */}
                    <div style={{
                        display: 'flex', background: 'rgba(15,23,42,0.7)',
                        border: '1px solid rgba(148,163,184,0.08)',
                        borderRadius: 10, padding: 4, marginBottom: 28
                    }}>
                        {[{ id: 'login', label: 'Sign In' }, { id: 'signup', label: 'Create Account' }].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => { setMode(tab.id); setError(''); setSuccess(''); }}
                                style={{
                                    flex: 1, padding: '8px 0', borderRadius: 7, border: 'none',
                                    background: mode === tab.id ? '#1e293b' : 'transparent',
                                    color: mode === tab.id ? '#f1f5f9' : '#64748b',
                                    fontWeight: mode === tab.id ? 700 : 400, fontSize: 14, cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >{tab.label}</button>
                        ))}
                    </div>

                    {/* Error / Success */}
                    {error && (
                        <div style={{
                            display: 'flex', gap: 10, padding: '12px 14px', borderRadius: 8, marginBottom: 18,
                            background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)'
                        }}>
                            <AlertCircle size={16} color="#f87171" style={{ flexShrink: 0, marginTop: 1 }} />
                            <span style={{ fontSize: 13, color: '#f87171' }}>{error}</span>
                        </div>
                    )}
                    {success && (
                        <div style={{
                            display: 'flex', gap: 10, padding: '12px 14px', borderRadius: 8, marginBottom: 18,
                            background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)'
                        }}>
                            <CheckCircle size={16} color="#34d399" style={{ flexShrink: 0, marginTop: 1 }} />
                            <span style={{ fontSize: 13, color: '#34d399' }}>{success}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

                        {/* Full Name (signup only) */}
                        {mode === 'signup' && (
                            <div>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 6, letterSpacing: '0.3px' }}>FULL NAME</label>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 10,
                                    background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(148,163,184,0.1)',
                                    borderRadius: 10, padding: '0 14px', transition: 'border-color 0.2s'
                                }}>
                                    <User size={15} color="#475569" />
                                    <input
                                        type="text" required value={fullName}
                                        onChange={e => setFullName(e.target.value)}
                                        placeholder="Alex Rivera"
                                        style={{
                                            flex: 1, background: 'none', border: 'none', outline: 'none',
                                            color: '#e2e8f0', fontSize: 14, padding: '12px 0', fontFamily: 'inherit'
                                        }}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Email */}
                        <div>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 6 }}>EMAIL ADDRESS</label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(148,163,184,0.1)',
                                borderRadius: 10, padding: '0 14px'
                            }}>
                                <Mail size={15} color="#475569" />
                                <input
                                    type="email" required value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    style={{
                                        flex: 1, background: 'none', border: 'none', outline: 'none',
                                        color: '#e2e8f0', fontSize: 14, padding: '12px 0', fontFamily: 'inherit'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 6 }}>PASSWORD</label>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(148,163,184,0.1)',
                                borderRadius: 10, padding: '0 14px'
                            }}>
                                <Lock size={15} color="#475569" />
                                <input
                                    type={showPassword ? 'text' : 'password'} required value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder={mode === 'signup' ? 'Min. 6 characters' : '••••••••'}
                                    style={{
                                        flex: 1, background: 'none', border: 'none', outline: 'none',
                                        color: '#e2e8f0', fontSize: 14, padding: '12px 0', fontFamily: 'inherit'
                                    }}
                                />
                                <button type="button" onClick={() => setShowPassword(p => !p)} style={{
                                    background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: 0
                                }}>
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                        </div>

                        {/* Curriculum (signup only) */}
                        {mode === 'signup' && (
                            <div>
                                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94a3b8', marginBottom: 6 }}>
                                    <BookOpen size={11} style={{ display: 'inline', marginRight: 4 }} />CURRICULUM
                                </label>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: 10,
                                    background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(148,163,184,0.1)',
                                    borderRadius: 10, padding: '0 14px'
                                }}>
                                    <select
                                        value={curriculum} onChange={e => setCurriculum(e.target.value)}
                                        style={{
                                            flex: 1, background: 'none', border: 'none', outline: 'none',
                                            color: '#e2e8f0', fontSize: 14, padding: '12px 0', fontFamily: 'inherit', cursor: 'pointer'
                                        }}
                                    >
                                        {CURRICULA.map(c => <option key={c} style={{ background: '#0f172a' }}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit" disabled={loading}
                            style={{
                                marginTop: 8, padding: '13px 0', borderRadius: 10, border: 'none',
                                background: loading ? '#1e293b' : 'linear-gradient(135deg, #10b981, #059669)',
                                color: loading ? '#475569' : '#fff',
                                fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
                                boxShadow: loading ? 'none' : '0 4px 20px rgba(16,185,129,0.35)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                transition: 'all 0.2s'
                            }}
                        >
                            {loading ? (
                                <span style={{ display: 'flex', gap: 6 }}>
                                    {[0, 1, 2].map(d => (
                                        <span key={d} style={{
                                            width: 6, height: 6, borderRadius: '50%', background: '#475569',
                                            animation: `pulse 1.2s infinite ${d * 0.2}s`, display: 'inline-block'
                                        }} />
                                    ))}
                                </span>
                            ) : (
                                <>{mode === 'login' ? 'Sign In' : 'Create Account'} <ChevronRight size={16} /></>
                            )}
                        </button>
                    </form>
                </div>

                <p style={{ textAlign: 'center', fontSize: 12, color: '#334155', marginTop: 16 }}>
                    Secured by Supabase · All data encrypted at rest
                </p>
            </div>
        </div>
    );
}
