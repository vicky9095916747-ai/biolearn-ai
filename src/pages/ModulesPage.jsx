import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { allModules, categories } from '../data/allModules';
import { CheckCircle, Lock, Circle, Clock, HelpCircle, ChevronRight, Search, Loader } from 'lucide-react';

const difficultyColor = { Beginner: '#10b981', Intermediate: '#f59e0b', Advanced: '#ef4444' };

// Compute real module status from Supabase progress records + prerequisite logic
function computeModules(allMods, progressMap) {
    // First pass: build mastery map
    const masteryMap = {};
    allMods.forEach(m => {
        const rec = progressMap[m.id];
        masteryMap[m.id] = rec ? rec.mastery : 0;
        masteryMap[m.title] = rec ? rec.mastery : 0; // also index by title for prerequisite check
    });

    return allMods.map(m => {
        const rec = progressMap[m.id];

        // Check prerequisites: all prereqs must have mastery >= 0.6 to unlock
        const prereqsMet = m.prerequisites.every(prereqTitle => {
            const prereqMod = allMods.find(x => x.title === prereqTitle);
            if (!prereqMod) return true;
            const prereqRec = progressMap[prereqMod.id];
            return prereqRec && prereqRec.mastery >= 0.6;
        });

        let status, mastery;
        if (!prereqsMet && m.prerequisites.length > 0) {
            status = 'LOCKED';
            mastery = 0;
        } else if (rec) {
            status = rec.status;
            mastery = rec.mastery;
        } else {
            // No DB record yet, module is unlocked but not started
            status = m.prerequisites.length === 0 ? 'NOT_STARTED' : 'NOT_STARTED';
            mastery = 0;
        }

        return { ...m, status, mastery };
    });
}

const statusConfig = {
    MASTERED: { label: 'Mastered', color: '#10b981', bg: 'rgba(16,185,129,0.1)', icon: <CheckCircle size={14} /> },
    IN_PROGRESS: { label: 'In Progress', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', icon: <Circle size={14} /> },
    NOT_STARTED: { label: 'Available', color: '#6366f1', bg: 'rgba(99,102,241,0.1)', icon: <Circle size={14} /> },
    LOCKED: { label: 'Locked', color: '#64748b', bg: 'rgba(100,116,139,0.1)', icon: <Lock size={14} /> },
};

export default function ModulesPage() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProgress = async () => {
            if (!user) return;
            setLoading(true);

            // Fetch this user's progress records from Supabase
            const { data, error } = await supabase
                .from('module_progress')
                .select('*')
                .eq('user_id', user.id);

            // Build a map: module_id -> record
            const progressMap = {};
            if (!error && data) {
                data.forEach(rec => { progressMap[rec.module_id] = rec; });
            }

            setModules(computeModules(allModules, progressMap));
            setLoading(false);
        };

        fetchProgress();
    }, [user]);

    const filtered = modules.filter(m => {
        const matchesCat = activeCategory === 'All' || m.category === activeCategory;
        const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
            m.description.toLowerCase().includes(search.toLowerCase());
        return matchesCat && matchesSearch;
    });

    const handleModuleClick = (mod) => {
        if (mod.status === 'LOCKED') return;
        if (mod.route) navigate(mod.route);
        else navigate(`/module/${mod.id}`);
    };

    const mastered = modules.filter(m => m.status === 'MASTERED').length;
    const inProgress = modules.filter(m => m.status === 'IN_PROGRESS').length;
    const locked = modules.filter(m => m.status === 'LOCKED').length;

    return (
        <div style={{ padding: '36px 40px', maxWidth: 1200, margin: '0 auto' }}>
            {/* Header */}
            <div style={{ marginBottom: 32 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.4px', marginBottom: 6 }}>
                    Learning <span className="text-gradient">Modules</span>
                </h1>
                <p style={{ color: '#64748b', fontSize: 14 }}>
                    {loading ? 'Loading your progress...' : `${mastered} mastered · ${inProgress} in progress · ${locked} locked`}
                </p>
            </div>

            {/* Search & Filter */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
                <div style={{
                    flex: 1, minWidth: 220, display: 'flex', alignItems: 'center', gap: 10,
                    background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(148,163,184,0.1)',
                    borderRadius: 10, padding: '0 14px'
                }}>
                    <Search size={16} color="#64748b" />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search modules..."
                        style={{
                            background: 'none', border: 'none', outline: 'none', color: '#e2e8f0',
                            fontSize: 14, padding: '11px 0', flex: 1
                        }}
                    />
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {categories.map(cat => (
                        <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                            padding: '8px 14px', borderRadius: 8, fontSize: 13, cursor: 'pointer',
                            background: activeCategory === cat ? 'rgba(16,185,129,0.15)' : 'rgba(30,41,59,0.5)',
                            color: activeCategory === cat ? '#34d399' : '#64748b',
                            fontWeight: activeCategory === cat ? 700 : 400,
                            border: activeCategory === cat ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(148,163,184,0.08)',
                            transition: 'all 0.2s'
                        }}>{cat}</button>
                    ))}
                </div>
            </div>

            {/* Loading spinner */}
            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300, gap: 12 }}>
                    <Loader size={22} color="#10b981" style={{ animation: 'spin 1s linear infinite' }} />
                    <span style={{ color: '#64748b', fontSize: 14 }}>Loading your progress...</span>
                </div>
            ) : (
                /* Grid */
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 18 }}>
                    {filtered.map((mod) => {
                        const cfg = statusConfig[mod.status] || statusConfig['LOCKED'];
                        const isClickable = mod.status !== 'LOCKED';
                        return (
                            <div
                                key={mod.id}
                                onClick={() => handleModuleClick(mod)}
                                className="glass-card"
                                style={{
                                    padding: '22px 24px', cursor: isClickable ? 'pointer' : 'default',
                                    opacity: mod.status === 'LOCKED' ? 0.6 : 1,
                                    borderColor: mod.status === 'IN_PROGRESS' ? 'rgba(245,158,11,0.2)' :
                                        mod.status === 'MASTERED' ? 'rgba(16,185,129,0.15)' : undefined,
                                    position: 'relative', overflow: 'hidden',
                                    transition: 'transform 0.2s, box-shadow 0.2s'
                                }}
                                onMouseEnter={e => { if (isClickable) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)'; } }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = ''; }}
                            >
                                {/* Top accent bar */}
                                <div style={{
                                    position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                                    background: `linear-gradient(90deg, ${mod.color}, ${mod.color}44)`
                                }} />

                                {/* Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                                    <div style={{ fontSize: 28 }}>{mod.icon}</div>
                                    <div style={{
                                        display: 'flex', alignItems: 'center', gap: 5, padding: '3px 10px',
                                        borderRadius: 100, background: cfg.bg, color: cfg.color, fontSize: 11, fontWeight: 700
                                    }}>{cfg.icon}{cfg.label}</div>
                                </div>

                                <div style={{ fontSize: 10, color: '#475569', fontWeight: 600, letterSpacing: '0.5px', marginBottom: 6 }}>
                                    {mod.category.toUpperCase()} · {mod.id}
                                </div>
                                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 8, lineHeight: 1.3 }}>
                                    {mod.title}
                                </h3>
                                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, marginBottom: 16 }}>
                                    {mod.description}
                                </p>

                                {/* Mastery Bar */}
                                {mod.status !== 'LOCKED' && (
                                    <div style={{ marginBottom: 14 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                                            <span style={{ fontSize: 11, color: '#64748b' }}>Mastery</span>
                                            <span style={{ fontSize: 11, fontWeight: 700, color: mod.color }}>
                                                {Math.round((mod.mastery || 0) * 100)}%
                                            </span>
                                        </div>
                                        <div className="progress-bar">
                                            <div className="progress-fill" style={{
                                                width: `${(mod.mastery || 0) * 100}%`,
                                                background: `linear-gradient(90deg, ${mod.color}, ${mod.color}aa)`
                                            }} />
                                        </div>
                                    </div>
                                )}

                                {/* Prerequisites */}
                                {mod.prerequisites.length > 0 && (
                                    <div style={{ marginBottom: 14 }}>
                                        <div style={{ fontSize: 10, color: '#475569', fontWeight: 600, marginBottom: 5 }}>REQUIRES</div>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                            {mod.prerequisites.map(p => (
                                                <span key={p} style={{
                                                    padding: '2px 8px', borderRadius: 4,
                                                    background: 'rgba(148,163,184,0.08)', color: '#64748b', fontSize: 11
                                                }}>{p}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Footer */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', gap: 12 }}>
                                        <span style={{ fontSize: 12, color: '#475569', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Clock size={12} /> {mod.duration}
                                        </span>
                                        <span style={{ fontSize: 12, color: '#475569', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <HelpCircle size={12} /> {mod.questions}Q
                                        </span>
                                        <span style={{ fontSize: 11, color: difficultyColor[mod.difficulty], fontWeight: 600 }}>
                                            {mod.difficulty}
                                        </span>
                                    </div>
                                    {isClickable ? <ChevronRight size={16} color="#334155" /> : <Lock size={14} color="#475569" />}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
