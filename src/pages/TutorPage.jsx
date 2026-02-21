import React, { useState, useRef, useEffect } from 'react';
import { getAIResponse } from '../data/socraticAI';
import { Send, Bot, User, BookOpen, Dna, Lightbulb, RefreshCw } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
    "How does CRISPR-Cas9 work?",
    "What is the role of mRNA in protein synthesis?",
    "Explain the structure of DNA",
    "Why is transcription important?",
    "What are the ethics of germline gene editing?",
    "How do restriction enzymes work?",
];

const typeConfig = {
    question: { label: 'SOCRATIC QUESTION', color: '#10b981', bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.2)' },
    hint: { label: 'HINT', color: '#f59e0b', bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.2)' },
    answer: { label: 'EXPLANATION', color: '#6366f1', bg: 'rgba(99,102,241,0.06)', border: 'rgba(99,102,241,0.2)' },
    info: { label: 'GUIDED INSIGHT', color: '#22d3ee', bg: 'rgba(34,211,238,0.06)', border: 'rgba(34,211,238,0.2)' },
};

export default function TutorPage() {
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            type: 'question',
            text: "Hello, Alex! I'm your Socratic Biotech Tutor. I don't just give answers — I guide you to discover them yourself. 🧬\n\nWhat concept would you like to explore today?",
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const sendMessage = (text) => {
        const msg = text || input.trim();
        if (!msg) return;
        setInput('');

        setMessages(prev => [...prev, { role: 'user', text: msg }]);
        setIsTyping(true);

        setTimeout(() => {
            const response = getAIResponse(msg);
            setMessages(prev => [...prev, { role: 'ai', ...response }]);
            setIsTyping(false);
        }, 900 + Math.random() * 700);
    };

    const handleKey = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    };

    const clearChat = () => {
        setMessages([{
            role: 'ai', type: 'question',
            text: "Chat cleared! What would you like to explore next?",
        }]);
    };

    return (
        <div style={{ padding: '36px 40px', maxWidth: 900, margin: '0 auto', height: '100vh', display: 'flex', flexDirection: 'column' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.4px', marginBottom: 4 }}>
                        Socratic <span className="text-gradient">AI Tutor</span>
                    </h1>
                    <p style={{ color: '#64748b', fontSize: 13 }}>
                        Powered by Socratic Method · Temperature 0.3 · RAG-enhanced accuracy
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '5px 12px', borderRadius: 100,
                        background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)'
                    }}>
                        <div className="pulse-dot" style={{ width: 6, height: 6, flexShrink: 0 }} />
                        <span style={{ fontSize: 11, color: '#34d399', fontWeight: 700 }}>AI ONLINE</span>
                    </div>
                    <button onClick={clearChat} style={{
                        padding: '6px 12px', borderRadius: 8, border: '1px solid rgba(148,163,184,0.1)',
                        background: 'rgba(30,41,59,0.5)', color: '#64748b', cursor: 'pointer',
                        fontSize: 12, display: 'flex', alignItems: 'center', gap: 5
                    }}>
                        <RefreshCw size={12} /> Clear
                    </button>
                </div>
            </div>

            {/* Suggested Questions */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                {SUGGESTED_QUESTIONS.map((q, i) => (
                    <button key={i} onClick={() => sendMessage(q)} style={{
                        padding: '5px 12px', borderRadius: 100,
                        border: '1px solid rgba(148,163,184,0.1)', background: 'rgba(30,41,59,0.4)',
                        color: '#94a3b8', fontSize: 12, cursor: 'pointer', transition: 'all 0.2s',
                        whiteSpace: 'nowrap'
                    }}
                        onMouseEnter={e => { e.target.style.borderColor = 'rgba(16,185,129,0.3)'; e.target.style.color = '#34d399'; }}
                        onMouseLeave={e => { e.target.style.borderColor = 'rgba(148,163,184,0.1)'; e.target.style.color = '#94a3b8'; }}
                    >
                        {q}
                    </button>
                ))}
            </div>

            {/* Chat Window */}
            <div style={{
                flex: 1, overflowY: 'auto', marginBottom: 16, paddingRight: 4,
                display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0
            }}>
                {messages.map((msg, i) => (
                    <div key={i} style={{
                        display: 'flex', gap: 12, animation: 'slideInUp 0.3s ease-out',
                        flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                    }}>
                        {/* Avatar */}
                        <div style={{
                            width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: msg.role === 'ai'
                                ? 'linear-gradient(135deg, #10b981, #22d3ee)'
                                : 'linear-gradient(135deg, #6366f1, #c084fc)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
                        }}>
                            {msg.role === 'ai' ? <Bot size={18} color="#fff" /> : <User size={18} color="#fff" />}
                        </div>

                        {/* Bubble */}
                        <div style={{ maxWidth: '75%' }}>
                            {msg.role === 'ai' && msg.type && (
                                <div style={{
                                    fontSize: 10, fontWeight: 700, letterSpacing: '0.5px', marginBottom: 4,
                                    color: typeConfig[msg.type]?.color || '#64748b'
                                }}>
                                    {typeConfig[msg.type]?.label}
                                </div>
                            )}
                            <div style={{
                                padding: '12px 16px', borderRadius: msg.role === 'user' ? '12px 4px 12px 12px' : '4px 12px 12px 12px',
                                background: msg.role === 'ai'
                                    ? (typeConfig[msg.type]?.bg || 'rgba(30,41,59,0.6)')
                                    : 'rgba(99,102,241,0.15)',
                                border: msg.role === 'ai'
                                    ? `1px solid ${typeConfig[msg.type]?.border || 'rgba(148,163,184,0.1)'}`
                                    : '1px solid rgba(99,102,241,0.2)',
                                color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-wrap'
                            }}>
                                {msg.text}
                            </div>
                        </div>
                    </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                    <div style={{ display: 'flex', gap: 12, animation: 'slideInUp 0.3s ease-out' }}>
                        <div style={{
                            width: 36, height: 36, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #10b981, #22d3ee)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                        }}>
                            <Bot size={18} color="#fff" />
                        </div>
                        <div style={{
                            padding: '14px 18px', borderRadius: '4px 12px 12px 12px',
                            background: 'rgba(30,41,59,0.6)', border: '1px solid rgba(148,163,184,0.1)',
                            display: 'flex', gap: 5, alignItems: 'center'
                        }}>
                            {[0, 1, 2].map(d => (
                                <div key={d} style={{
                                    width: 7, height: 7, borderRadius: '50%', background: '#34d399',
                                    animation: `pulse 1.2s infinite ${d * 0.2}s`
                                }} />
                            ))}
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div style={{
                background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(148,163,184,0.1)',
                borderRadius: 14, padding: '6px 8px 6px 16px',
                display: 'flex', alignItems: 'flex-end', gap: 10
            }}>
                <textarea
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Ask a biotech question... (e.g. 'How does CRISPR target specific genes?')"
                    rows={1}
                    style={{
                        flex: 1, background: 'none', border: 'none', outline: 'none', resize: 'none',
                        color: '#e2e8f0', fontSize: 14, lineHeight: 1.6, padding: '8px 0',
                        fontFamily: 'inherit', maxHeight: 120, overflowY: 'auto'
                    }}
                />
                <button
                    onClick={() => sendMessage()}
                    disabled={!input.trim()}
                    style={{
                        width: 40, height: 40, borderRadius: 10, border: 'none',
                        background: input.trim() ? 'linear-gradient(135deg, #10b981, #059669)' : 'rgba(30,41,59,0.8)',
                        color: '#fff', cursor: input.trim() ? 'pointer' : 'not-allowed',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        transition: 'all 0.2s',
                        boxShadow: input.trim() ? '0 2px 12px rgba(16,185,129,0.3)' : 'none'
                    }}
                >
                    <Send size={16} />
                </button>
            </div>
            <p style={{ textAlign: 'center', fontSize: 11, color: '#334155', marginTop: 8 }}>
                AI uses Socratic Method · Does not give direct answers · Guides you to discover concepts
            </p>
        </div>
    );
}
