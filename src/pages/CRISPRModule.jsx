import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crisprModule } from '../data/content/crispr';
import { BookOpen, BrainCircuit, ArrowLeft, CheckCircle, XCircle, ArrowRight, Lightbulb, Dna, AlertCircle, ChevronRight } from 'lucide-react';

// ─── Quiz Component ─────────────────────────────────────────────────────────
function QuizComponent({ quizData, onComplete }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selected, setSelected] = useState(null);
    const [answered, setAnswered] = useState(false);
    const [score, setScore] = useState(0);

    const q = quizData[currentIndex];
    const isCorrect = selected === q.correctAnswer;

    const tierColors = { CONCEPTUAL: '#10b981', ANALYTICAL: '#6366f1', EXPERIMENTAL: '#f59e0b' };
    const tierColor = tierColors[q.tier] || '#10b981';
    const progress = ((currentIndex) / quizData.length) * 100;

    const handleSubmit = () => {
        if (selected === q.correctAnswer) setScore(s => s + 1);
        setAnswered(true);
    };

    const handleNext = () => {
        if (currentIndex < quizData.length - 1) {
            setCurrentIndex(i => i + 1);
            setSelected(null);
            setAnswered(false);
        } else {
            onComplete(score + (selected === q.correctAnswer ? 1 : 0));
        }
    };

    return (
        <div style={{ maxWidth: 680, margin: '0 auto', animation: 'slideInUp 0.4s ease-out' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 13, color: '#64748b' }}>Question {currentIndex + 1} of {quizData.length}</span>
                <span style={{
                    padding: '3px 10px', borderRadius: 100,
                    background: `${tierColor}18`, color: tierColor,
                    fontSize: 11, fontWeight: 700, letterSpacing: '0.5px'
                }}>{q.tier}</span>
            </div>

            {/* Progress */}
            <div className="progress-bar" style={{ marginBottom: 28 }}>
                <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            {/* Question Card */}
            <div className="glass-card" style={{ padding: 28, marginBottom: 14 }}>
                <p style={{ fontSize: 17, fontWeight: 600, color: '#f1f5f9', lineHeight: 1.6, marginBottom: 24 }}>
                    {q.question}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {q.options.map((opt, idx) => {
                        let className = 'quiz-option';
                        if (answered) {
                            if (idx === q.correctAnswer) className += ' correct';
                            else if (idx === selected) className += ' wrong';
                            else className += ' dimmed';
                        } else if (idx === selected) {
                            className += ' selected';
                        }
                        return (
                            <button
                                key={idx}
                                disabled={answered}
                                onClick={() => setSelected(idx)}
                                className={className}
                            >
                                <span style={{
                                    display: 'inline-flex', width: 24, height: 24, borderRadius: '50%',
                                    background: 'rgba(148,163,184,0.1)', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 11, fontWeight: 700, marginRight: 10, flexShrink: 0
                                }}>
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                {opt}
                                {answered && idx === q.correctAnswer && <CheckCircle size={16} color="#10b981" style={{ marginLeft: 'auto' }} />}
                                {answered && idx === selected && idx !== q.correctAnswer && <XCircle size={16} color="#ef4444" style={{ marginLeft: 'auto' }} />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Feedback Box */}
            {answered && (
                <div
                    className="glass-card animate-slide-up"
                    style={{
                        padding: '16px 20px', marginBottom: 20,
                        borderLeft: `3px solid ${isCorrect ? '#10b981' : '#ef4444'}`,
                        background: isCorrect ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)'
                    }}
                >
                    <div style={{ display: 'flex', gap: 10 }}>
                        {isCorrect
                            ? <CheckCircle size={18} color="#10b981" style={{ flexShrink: 0, marginTop: 1 }} />
                            : <AlertCircle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: 1 }} />
                        }
                        <div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: isCorrect ? '#34d399' : '#f87171', marginBottom: 4 }}>
                                {isCorrect ? 'Excellent!' : 'Not quite right.'}
                            </div>
                            <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6 }}>
                                {isCorrect ? q.feedback.correct : q.feedback.incorrect}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* CTA */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                {!answered ? (
                    <button
                        onClick={handleSubmit}
                        disabled={selected === null}
                        style={{
                            padding: '12px 28px', borderRadius: 10, border: 'none',
                            background: selected === null ? '#1e293b' : 'linear-gradient(135deg, #10b981, #059669)',
                            color: selected === null ? '#475569' : '#fff',
                            fontWeight: 700, fontSize: 14, cursor: selected === null ? 'not-allowed' : 'pointer',
                            boxShadow: selected !== null ? '0 4px 20px rgba(16,185,129,0.3)' : 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        Submit Answer
                    </button>
                ) : (
                    <button
                        onClick={handleNext}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            padding: '12px 28px', borderRadius: 10, border: 'none',
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                            boxShadow: '0 4px 20px rgba(16,185,129,0.3), transition: all 0.2s'
                        }}
                    >
                        {currentIndex < quizData.length - 1 ? 'Next Question' : 'Finish Quiz'}
                        <ArrowRight size={16} />
                    </button>
                )}
            </div>
        </div>
    );
}

// ─── Module Content ──────────────────────────────────────────────────────────
function ModuleContent({ data }) {
    return (
        <div style={{ animation: 'slideInUp 0.4s ease-out' }}>
            {/* Hero */}
            <div className="glass-card" style={{
                padding: '32px 36px', marginBottom: 20,
                background: 'linear-gradient(135deg, rgba(16,185,129,0.06), rgba(99,102,241,0.04))',
                position: 'relative', overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute', top: -30, right: -30,
                    width: 160, height: 160,
                    background: 'radial-gradient(circle, rgba(16,185,129,0.12), transparent)'
                }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                    <div style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: 'linear-gradient(135deg, #10b981, #22d3ee)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 4px 16px rgba(16,185,129,0.3)'
                    }}>
                        <Dna size={22} color="#fff" />
                    </div>
                    <div>
                        <div style={{ fontSize: 10, color: '#34d399', fontWeight: 700, letterSpacing: '1px' }}>BIO-MOD-042</div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>Prerequisites: DNA Structure · RNA Function</div>
                    </div>
                </div>
                <h1 style={{ fontSize: 28, fontWeight: 800, color: '#f1f5f9', marginBottom: 12, letterSpacing: '-0.4px' }}>
                    {data.title}
                </h1>
                <p style={{ fontSize: 15, color: '#94a3b8', lineHeight: 1.7, borderLeft: '3px solid #10b981', paddingLeft: 16 }}>
                    {data.summary}
                </p>
            </div>

            {/* Sections */}
            {data.sections.map((sec, i) => (
                <div key={sec.id} className="glass-card" style={{ padding: '24px 28px', marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                        <div style={{
                            width: 6, height: 6, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #10b981, #22d3ee)'
                        }} />
                        <h3 style={{ fontSize: 17, fontWeight: 700, color: '#e2e8f0' }}>{sec.title}</h3>
                    </div>
                    <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.8, whiteSpace: 'pre-line', marginBottom: sec.analogy ? 20 : 0 }}>
                        {sec.content}
                    </p>
                    {sec.analogy && (
                        <div style={{
                            background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)',
                            borderRadius: 10, padding: '14px 18px', display: 'flex', gap: 14
                        }}>
                            <div style={{
                                width: 36, height: 36, borderRadius: 8, background: 'rgba(99,102,241,0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                            }}>
                                <Lightbulb size={18} color="#818cf8" />
                            </div>
                            <div>
                                <div style={{ fontSize: 11, fontWeight: 700, color: '#818cf8', letterSpacing: '0.5px', marginBottom: 4 }}>ANALOGY MODE 💡</div>
                                <p style={{ fontSize: 13, color: '#a5b4fc', fontStyle: 'italic', lineHeight: 1.6 }}>"{sec.analogy}"</p>
                            </div>
                        </div>
                    )}
                </div>
            ))}

            {/* Call to action */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px',
                background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)',
                borderRadius: 12
            }}>
                <BrainCircuit size={24} color="#10b981" />
                <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', marginBottom: 2 }}>Ready to test your understanding?</div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>Take the adaptive quiz to update your Mastery Index.</div>
                </div>
                <ChevronRight size={20} color="#34d399" />
            </div>
        </div>
    );
}

// ─── Main Module Page ────────────────────────────────────────────────────────
export function CRISPRModule() {
    const [mode, setMode] = useState('learn');
    const [quizScore, setQuizScore] = useState(null);
    const navigate = useNavigate();

    const handleComplete = (score) => {
        setQuizScore(score);
        setMode('complete');
    };

    return (
        <div style={{ padding: '36px 40px', maxWidth: 900, margin: '0 auto' }}>
            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
                <button onClick={() => navigate('/')} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#64748b', fontSize: 13, padding: '6px 10px',
                    borderRadius: 8, transition: 'all 0.2s'
                }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(148,163,184,0.08)'; e.currentTarget.style.color = '#e2e8f0'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#64748b'; }}
                >
                    <ArrowLeft size={14} /> Dashboard
                </button>
                <span style={{ color: '#334155' }}>/</span>
                <span style={{ fontSize: 13, color: '#34d399' }}>CRISPR-Cas9 Gene Editing</span>
            </div>

            {/* Completion Screen */}
            {mode === 'complete' ? (
                <div className="glass-card" style={{
                    textAlign: 'center', padding: '60px 40px',
                    animation: 'slideInUp 0.4s ease-out'
                }}>
                    <div style={{
                        width: 80, height: 80, borderRadius: '50%',
                        background: 'rgba(16,185,129,0.15)', border: '2px solid rgba(16,185,129,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 20px'
                    }}>
                        {quizScore >= crisprModule.quiz.length * 0.7
                            ? <CheckCircle size={40} color="#10b981" />
                            : <Dna size={40} color="#f59e0b" />
                        }
                    </div>
                    <h2 style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 8 }}>
                        {quizScore >= crisprModule.quiz.length * 0.7 ? 'Module Complete! 🎉' : 'Good Try!'}
                    </h2>
                    <p style={{ color: '#64748b', fontSize: 14, marginBottom: 6 }}>
                        You scored <span style={{ color: '#34d399', fontWeight: 800, fontSize: 18 }}>{quizScore} / {crisprModule.quiz.length}</span> on the adaptive assessment.
                    </p>
                    <p style={{ color: '#475569', fontSize: 13, marginBottom: 32 }}>
                        {quizScore >= crisprModule.quiz.length * 0.7
                            ? 'Your CRISPR-Cas9 mastery has been updated. You unlocked: Bioethics.'
                            : 'Review the material and retry. AI has queued remedial steps for you.'}
                    </p>

                    {/* Score bar */}
                    <div style={{ maxWidth: 300, margin: '0 auto 32px' }}>
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${(quizScore / crisprModule.quiz.length) * 100}%` }} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                        <button onClick={() => navigate('/')} style={{
                            padding: '11px 24px', borderRadius: 10, border: 'none',
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                            boxShadow: '0 4px 16px rgba(16,185,129,0.3)'
                        }}>Return to Dashboard</button>
                        <button onClick={() => { setMode('learn'); setQuizScore(null); }} style={{
                            padding: '11px 24px', borderRadius: 10,
                            border: '1px solid rgba(148,163,184,0.1)',
                            background: 'rgba(30,41,59,0.5)',
                            color: '#94a3b8', fontWeight: 600, fontSize: 14, cursor: 'pointer'
                        }}>Review Material</button>
                    </div>
                </div>
            ) : (
                <>
                    {/* Mode Toggle */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
                        <div style={{
                            background: 'rgba(15,23,42,0.8)', border: '1px solid rgba(148,163,184,0.08)',
                            borderRadius: 12, padding: 4, display: 'inline-flex', gap: 4
                        }}>
                            {[
                                { id: 'learn', label: 'Learn', icon: <BookOpen size={14} /> },
                                { id: 'quiz', label: 'Adaptivity Check', icon: <BrainCircuit size={14} /> }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setMode(tab.id)}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        padding: '8px 20px', borderRadius: 8, border: 'none',
                                        background: mode === tab.id
                                            ? tab.id === 'quiz' ? 'linear-gradient(135deg, #10b981, #059669)' : '#1e293b'
                                            : 'transparent',
                                        color: mode === tab.id ? '#fff' : '#64748b',
                                        fontWeight: 600, fontSize: 13, cursor: 'pointer',
                                        boxShadow: mode === tab.id && tab.id === 'quiz' ? '0 4px 16px rgba(16,185,129,0.3)' : 'none',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {tab.icon}{tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    {mode === 'learn'
                        ? <ModuleContent data={crisprModule} />
                        : <QuizComponent quizData={crisprModule.quiz} onComplete={handleComplete} />
                    }
                </>
            )}
        </div>
    );
}
