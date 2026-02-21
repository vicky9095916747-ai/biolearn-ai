import React, { useState } from 'react';
import { User, Bell, Moon, Database, Shield, ChevronRight, Zap, BookOpen, Target, Save, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ToggleSwitch = ({ checked, onChange }) => (
    <div
        onClick={() => onChange(!checked)}
        style={{
            width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
            background: checked ? '#10b981' : '#1e293b',
            border: `1px solid ${checked ? '#10b981' : 'rgba(148,163,184,0.15)'}`,
            position: 'relative', transition: 'all 0.25s ease',
            boxShadow: checked ? '0 0 12px rgba(16,185,129,0.3)' : 'none'
        }}
    >
        <div style={{
            width: 18, height: 18, borderRadius: '50%', background: '#fff',
            position: 'absolute', top: 2, transition: 'left 0.25s ease',
            left: checked ? 22 : 2, boxShadow: '0 1px 4px rgba(0,0,0,0.3)'
        }} />
    </div>
);

const Section = ({ icon: Icon, title, children }) => (
    <div className="glass-card" style={{ padding: '22px 24px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div style={{
                width: 34, height: 34, borderRadius: 10, background: 'rgba(16,185,129,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                <Icon size={17} color="#10b981" />
            </div>
            <h2 style={{ fontWeight: 700, fontSize: 15, color: '#e2e8f0' }}>{title}</h2>
        </div>
        {children}
    </div>
);

const SettingRow = ({ label, sub, children }) => (
    <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '12px 0', borderBottom: '1px solid rgba(148,163,184,0.05)'
    }}>
        <div>
            <div style={{ fontSize: 14, color: '#cbd5e1', fontWeight: 500 }}>{label}</div>
            {sub && <div style={{ fontSize: 12, color: '#475569', marginTop: 2 }}>{sub}</div>}
        </div>
        <div>{children}</div>
    </div>
);

export default function SettingsPage() {
    const { user, profile, displayName, initials, updateProfile } = useAuth();
    const [settings, setSettings] = useState({
        darkMode: true, notifications: true, spacedRep: true,
        socraticMode: true, adaptiveDiff: true, showHints: true,
        temp: 0.3,
        difficulty: profile?.difficulty_preference || 'Intermediate',
        curriculum: profile?.curriculum || 'AP Biology'
    });
    const [saved, setSaved] = useState(false);

    const set = (key, val) => setSettings(s => ({ ...s, [key]: val }));

    const handleSave = async () => {
        await updateProfile({
            curriculum: settings.curriculum,
            difficulty_preference: settings.difficulty,
        });
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    return (
        <div style={{ padding: '36px 40px', maxWidth: 780, margin: '0 auto' }}>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.4px', marginBottom: 4 }}>
                    Settings
                </h1>
                <p style={{ color: '#64748b', fontSize: 13 }}>Customize your BioLearn AI learning experience</p>
            </div>

            {/* Profile */}
            <Section icon={User} title="Student Profile">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
                    <div style={{
                        width: 56, height: 56, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #10b981, #6366f1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 22, fontWeight: 800, color: '#fff'
                    }}>{initials}</div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: 16, color: '#f1f5f9', marginBottom: 2 }}>{displayName}</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>{user?.email} · {profile?.curriculum || 'AP Biology'}</div>
                    </div>
                </div>
                {[
                    {
                        label: 'Curriculum', sub: 'Choose your syllabus standard', children:
                            <select value={settings.curriculum} onChange={e => set('curriculum', e.target.value)} style={{
                                background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(148,163,184,0.1)',
                                borderRadius: 8, color: '#e2e8f0', padding: '6px 12px', fontSize: 13, cursor: 'pointer', outline: 'none'
                            }}>
                                {['NCERT', 'AP Biology', 'University Level', 'Cambridge A-Level'].map(c => <option key={c}>{c}</option>)}
                            </select>
                    },
                    {
                        label: 'Difficulty Level', sub: 'Adaptive difficulty baseline', children:
                            <select value={settings.difficulty} onChange={e => set('difficulty', e.target.value)} style={{
                                background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(148,163,184,0.1)',
                                borderRadius: 8, color: '#e2e8f0', padding: '6px 12px', fontSize: 13, cursor: 'pointer', outline: 'none'
                            }}>
                                {['Beginner', 'Intermediate', 'Advanced'].map(d => <option key={d}>{d}</option>)}
                            </select>
                    }
                ].map((r, i) => <SettingRow key={i} {...r}>{r.children}</SettingRow>)}
            </Section>

            {/* AI Settings */}
            <Section icon={Zap} title="AI Configuration">
                <SettingRow label="Socratic Mode" sub="AI asks guiding questions instead of giving direct answers">
                    <ToggleSwitch checked={settings.socraticMode} onChange={v => set('socraticMode', v)} />
                </SettingRow>
                <SettingRow label="Adaptive Difficulty" sub="AI adjusts question tier based on your mastery score">
                    <ToggleSwitch checked={settings.adaptiveDiff} onChange={v => set('adaptiveDiff', v)} />
                </SettingRow>
                <SettingRow label="Show Hints" sub="Display analogy cards and hint boxes in modules">
                    <ToggleSwitch checked={settings.showHints} onChange={v => set('showHints', v)} />
                </SettingRow>
                <SettingRow label="LLM Temperature" sub={`Current: ${settings.temp} (lower = more accurate, less creative)`}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <input type="range" min="0.1" max="1.0" step="0.1"
                            value={settings.temp}
                            onChange={e => set('temp', parseFloat(e.target.value))}
                            style={{ width: 100, accentColor: '#10b981' }}
                        />
                        <span style={{ fontSize: 13, fontWeight: 700, color: '#34d399', width: 28 }}>{settings.temp}</span>
                    </div>
                </SettingRow>
            </Section>

            {/* Learning */}
            <Section icon={Target} title="Learning Preferences">
                <SettingRow label="Spaced Repetition" sub="Review topics based on your Ebbinghaus Forgetting Curve">
                    <ToggleSwitch checked={settings.spacedRep} onChange={v => set('spacedRep', v)} />
                </SettingRow>
                <SettingRow label="Push Notifications" sub="Daily reminders and streak alerts">
                    <ToggleSwitch checked={settings.notifications} onChange={v => set('notifications', v)} />
                </SettingRow>
            </Section>

            {/* Data */}
            <Section icon={Database} title="Student DNA & Data">
                <SettingRow label="Export Student Profile" sub="Download your full learning data as JSON">
                    <button
                        onClick={() => {
                            const data = { userId: user?.id, name: displayName, email: user?.email, curriculum: settings.curriculum, mastery: profile?.mastery_score ?? 0, modules_completed: profile?.modules_completed ?? 0, streak_days: profile?.streak_days ?? 0, settings };
                            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a'); a.href = url; a.download = 'student_dna.json'; a.click();
                        }}
                        style={{
                            padding: '7px 14px', borderRadius: 8, border: '1px solid rgba(16,185,129,0.3)',
                            background: 'rgba(16,185,129,0.08)', color: '#34d399', fontSize: 13,
                            cursor: 'pointer', fontWeight: 600
                        }}
                    >Download JSON</button>
                </SettingRow>
                <SettingRow label="Reset Progress" sub="⚠️ This will clear all mastery scores and quiz history">
                    <button style={{
                        padding: '7px 14px', borderRadius: 8, border: '1px solid rgba(239,68,68,0.3)',
                        background: 'rgba(239,68,68,0.06)', color: '#f87171', fontSize: 13,
                        cursor: 'pointer', fontWeight: 600
                    }}>Reset All</button>
                </SettingRow>
            </Section>

            {/* Save Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={handleSave} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    padding: '12px 28px', borderRadius: 10, border: 'none',
                    background: saved ? 'rgba(16,185,129,0.2)' : 'linear-gradient(135deg, #10b981, #059669)',
                    color: saved ? '#34d399' : '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                    boxShadow: saved ? 'none' : '0 4px 16px rgba(16,185,129,0.3)',
                    transition: 'all 0.3s', border: saved ? '1px solid rgba(16,185,129,0.3)' : 'none'
                }}>
                    {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Settings</>}
                </button>
            </div>
        </div>
    );
}
