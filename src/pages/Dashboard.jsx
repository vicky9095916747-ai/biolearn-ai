import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
    AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import { Play, Clock, TrendingUp, BookOpen, Flame, Star, Lock, CheckCircle, Circle, ArrowRight, Bot } from 'lucide-react';

// Static chart data (visual only — reflects a new learner's starting curve)
const defaultRetentionData = [
    { day: 'Mon', retention: 0 }, { day: 'Tue', retention: 0 },
    { day: 'Wed', retention: 0 }, { day: 'Thu', retention: 0 },
    { day: 'Fri', retention: 0 }, { day: 'Sat', retention: 0 },
    { day: 'Sun', retention: 0 },
];

const defaultRadarData = [
    { subject: 'Recall', A: 0 },
    { subject: 'Analysis', A: 0 },
    { subject: 'Experiment', A: 0 },
    { subject: 'Application', A: 0 },
    { subject: 'Synthesis', A: 0 },
];

// Knowledge graph topics derived from real mastery score
function buildKnowledgeGraph(mastery) {
    const m = mastery / 100;
    return [
        { topic: 'DNA Structure & Function', status: mastery >= 20 ? 'MASTERED' : 'IN_PROGRESS', mastery: Math.min(m * 1.5, 1) },
        { topic: 'Central Dogma', status: mastery >= 30 ? 'MASTERED' : mastery > 0 ? 'IN_PROGRESS' : 'LOCKED', mastery: Math.min(m * 1.2, 1) },
        { topic: 'CRISPR-Cas9 Gene Editing', status: mastery >= 60 ? 'MASTERED' : mastery > 0 ? 'IN_PROGRESS' : 'LOCKED', mastery: Math.min(m, 1) },
        { topic: 'Restriction Enzymes', status: mastery >= 80 ? 'MASTERED' : 'LOCKED', mastery: Math.min(m * 0.5, 1) },
        { topic: 'Bioethics', status: mastery >= 90 ? 'IN_PROGRESS' : 'LOCKED', mastery: 0 },
    ];
}

const statusColor = (s) => s === 'MASTERED' ? '#10b981' : s === 'IN_PROGRESS' ? '#f59e0b' : '#334155';
const statusIcon = (s) =>
    s === 'MASTERED' ? <CheckCircle size={16} color="#10b981" /> :
        s === 'IN_PROGRESS' ? <Circle size={16} color="#f59e0b" /> :
            <Lock size={16} color="#475569" />;

export default function Dashboard() {
    const navigate = useNavigate();
    const { displayName, profile } = useAuth();

    // Real stats from Supabase profile (defaults to 0 for fresh users)
    const mastery = profile?.mastery_score ?? 0;
    const streak = profile?.streak_days ?? 0;
    const completed = profile?.modules_completed ?? 0;
    const total = profile?.total_questions ?? 0;
    const correct = profile?.correct_answers ?? 0;
    const retention = total > 0 ? Math.round((correct / total) * 100) : 0;

    const knowledgeGraph = buildKnowledgeGraph(mastery);

    // Radar — scales with mastery
    const radarData = defaultRadarData.map((d, i) => ({
        ...d,
        A: Math.max(0, mastery - i * 4)
    }));

    // Retention chart — flat for new users, or use actual metric
    const retentionData = defaultRetentionData.map((d, i) => ({
        ...d,
        retention: retention > 0 ? Math.max(retention - (6 - i) * 2, 0) : 0
    }));

    // Greeting hint
    const isNew = mastery === 0 && streak === 0;

    return (
        <div className="page-content" style={{ padding: '36px 40px', maxWidth: 1200, margin: '0 auto' }}>

            {/* ─── Header ─── */}
            <div style={{ marginBottom: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <div className="pulse-dot" />
                    <span style={{ fontSize: 12, color: '#34d399', fontWeight: 600, letterSpacing: '0.5px' }}>LIVE SESSION</span>
                </div>
                <h1 className="page-heading" style={{ fontSize: 30, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.5px', marginBottom: 6 }}>
                    {isNew ? 'Welcome to BioLearn,' : 'Welcome back,'}{' '}
                    <span className="text-gradient">{displayName}</span> 👋
                </h1>
                <p style={{ color: '#64748b', fontSize: 15 }}>
                    {isNew
                        ? 'Your adaptive learning journey starts now. Complete your first module to build your profile.'
                        : `You have completed ${completed} module${completed !== 1 ? 's' : ''} · ${streak} day streak · ${mastery}% overall mastery`
                    }
                </p>
            </div>

            {/* ─── Stats Row ─── */}
            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
                {[
                    {
                        label: 'Overall Mastery',
                        value: `${mastery}%`,
                        sub: mastery === 0 ? 'Start your first module!' : 'Composite across all modules',
                        color: '#10b981', icon: <Star size={20} color="#10b981" />
                    },
                    {
                        label: 'Topics Mastered',
                        value: `${completed} / 8`,
                        sub: completed === 0 ? 'No modules completed yet' : `${8 - completed} remaining`,
                        color: '#6366f1', icon: <CheckCircle size={20} color="#6366f1" />
                    },
                    {
                        label: 'Learning Streak',
                        value: streak === 0 ? '—' : `${streak} day${streak !== 1 ? 's' : ''}`,
                        sub: streak === 0 ? 'Sign in daily to build streak' : streak >= 7 ? '🔥 On fire!' : 'Keep going!',
                        color: '#f59e0b', icon: <Flame size={20} color="#f59e0b" />
                    },
                    {
                        label: 'Quiz Accuracy',
                        value: total === 0 ? '—' : `${retention}%`,
                        sub: total === 0 ? 'No quiz attempts yet' : `${correct} / ${total} correct`,
                        color: '#22d3ee', icon: <TrendingUp size={20} color="#22d3ee" />
                    },
                ].map((stat, i) => (
                    <div key={i} className="glass-card" style={{ padding: '20px 22px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                            <span style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>{stat.label.toUpperCase()}</span>
                            <div style={{
                                width: 36, height: 36, borderRadius: 10,
                                background: `${stat.color}14`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>{stat.icon}</div>
                        </div>
                        <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 4 }}>{stat.value}</div>
                        <div style={{ fontSize: 12, color: stat.color }}>{stat.sub}</div>
                    </div>
                ))}
            </div>

            {/* ─── Main Grid ─── */}
            <div className="main-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>

                {/* Recommended Module */}
                <div className="glass-card" style={{
                    padding: 28,
                    background: 'linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(99,102,241,0.04) 100%)',
                    position: 'relative', overflow: 'hidden'
                }}>
                    <div style={{
                        position: 'absolute', top: -60, right: -60, width: 200, height: 200,
                        background: 'radial-gradient(circle, rgba(16,185,129,0.12), transparent)'
                    }} />
                    <span style={{
                        display: 'inline-block', padding: '4px 12px', borderRadius: 100,
                        background: 'rgba(16,185,129,0.12)', color: '#34d399',
                        fontSize: 11, fontWeight: 700, letterSpacing: '0.5px', marginBottom: 14
                    }}>✦ AI RECOMMENDED</span>
                    <h2 style={{ fontSize: 22, fontWeight: 800, color: '#f1f5f9', marginBottom: 10, letterSpacing: '-0.3px' }}>
                        CRISPR-Cas9 Gene Editing
                    </h2>
                    <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
                        Focus on experimental design and off-target effects. Completing this module unlocks{' '}
                        <strong style={{ color: '#818cf8' }}>Bioethics</strong>.
                    </p>
                    <div style={{ display: 'flex', gap: 20, marginBottom: 24 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b', fontSize: 13 }}>
                            <Clock size={14} color="#10b981" /> ~15 mins
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b', fontSize: 13 }}>
                            <BookOpen size={14} color="#10b981" /> 3 questions
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b', fontSize: 13 }}>
                            <TrendingUp size={14} color="#f59e0b" /> Intermediate
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/module/BIO-MOD-042')}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: 10,
                            padding: '12px 24px', borderRadius: 10,
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            color: '#fff', fontWeight: 700, fontSize: 14, border: 'none',
                            cursor: 'pointer', boxShadow: '0 4px 16px rgba(16,185,129,0.3)', transition: 'all 0.2s'
                        }}
                    >
                        <Play size={16} fill="white" />
                        Start Module
                        <ArrowRight size={16} />
                    </button>
                </div>

                {/* Radar Chart */}
                <div className="glass-card" style={{ padding: '22px 16px' }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0', marginBottom: 4, paddingLeft: 6 }}>Cognitive Profile</h3>
                    <p style={{ fontSize: 12, color: '#475569', marginBottom: 12, paddingLeft: 6 }}>
                        {mastery === 0 ? 'Complete modules to build your profile' : 'Skill distribution across tiers'}
                    </p>
                    <ResponsiveContainer width="100%" height={220}>
                        <RadarChart data={radarData}>
                            <PolarGrid stroke="#1e293b" />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11 }} />
                            <Radar dataKey="A" stroke="#10b981" strokeWidth={2} fill="#10b981" fillOpacity={0.2} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* ─── Bottom Grid ─── */}
            <div className="bottom-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

                {/* Knowledge Graph */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0', marginBottom: 18 }}>Knowledge Graph</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {knowledgeGraph.map((topic, i) => (
                            <div key={i}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        {statusIcon(topic.status)}
                                        <span style={{ fontSize: 13, color: '#cbd5e1', fontWeight: 500 }}>{topic.topic}</span>
                                    </div>
                                    <span style={{ fontSize: 13, fontWeight: 700, color: statusColor(topic.status) }}>
                                        {Math.round(topic.mastery * 100)}%
                                    </span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{
                                        width: `${topic.mastery * 100}%`,
                                        background: `linear-gradient(90deg, ${statusColor(topic.status)}, ${statusColor(topic.status)}aa)`
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Retention Curve */}
                <div className="glass-card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#e2e8f0', marginBottom: 4 }}>Weekly Retention</h3>
                    <p style={{ fontSize: 12, color: '#475569', marginBottom: 16 }}>
                        {retention === 0 ? 'Complete quizzes to track retention' : 'Memory strength over time'}
                    </p>
                    <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={retentionData}>
                            <defs>
                                <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#e2e8f0' }}
                                cursor={{ stroke: '#10b981', strokeWidth: 1 }}
                            />
                            <Area type="monotone" dataKey="retention" stroke="#10b981" strokeWidth={2} fill="url(#retGrad)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* AI Insight */}
            <div className="glass-card" style={{
                padding: '18px 24px', marginTop: 20,
                borderLeft: '3px solid #6366f1',
                display: 'flex', alignItems: 'center', gap: 14
            }}>
                <Bot size={22} color="#818cf8" />
                <div>
                    <div style={{ fontSize: 12, color: '#818cf8', fontWeight: 700, marginBottom: 4 }}>AI INSIGHT</div>
                    <p style={{ fontSize: 14, color: '#94a3b8', fontStyle: 'italic', lineHeight: 1.6 }}>
                        {isNew
                            ? `"Hi ${displayName}! Start with the CRISPR-Cas9 module — it's the recommended entry point for your curriculum. Complete the quiz to update your mastery index."`
                            : `"${displayName}, your knowledge graph is growing. Keep up daily sessions to maximize long-term retention through spaced repetition."`
                        }
                    </p>
                </div>
            </div>
        </div>
    );
}
