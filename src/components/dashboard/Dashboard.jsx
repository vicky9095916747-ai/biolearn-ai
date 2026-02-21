import React from 'react';
import { Card, ProgressBar, Button } from '../ui';
import { studentProfile } from '../../data/mockStudentProfile';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { Play, Clock, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Welcome back, {studentProfile.name}</h2>
                    <p className="text-slate-400">Your retention rate is <span className="text-emerald-400 font-medium">Top 5%</span> this week.</p>
                </div>
                <div className="flex gap-4">
                    <div className="text-right">
                        <div className="text-2xl font-bold text-white">{studentProfile.overallMastery * 100}%</div>
                        <div className="text-xs text-slate-400 uppercase tracking-wider">Overall Mastery</div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Focus / Next Step */}
                <Card className="lg:col-span-2 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10" />

                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2 inline-block">
                                    Recommended Module
                                </span>
                                <h3 className="text-2xl font-bold text-white mb-2">CRISPR-Cas9 Gene Editing</h3>
                                <p className="text-slate-400 max-w-lg">
                                    Focus on understanding off-target effects and experimental design.
                                    This is a prerequisite for Bioethics.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 mb-8">
                            <div className="flex items-center gap-2 text-slate-300">
                                <Clock size={16} className="text-emerald-500" />
                                <span>~15 mins</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-300">
                                <TrendingUp size={16} className="text-emerald-500" />
                                <span>Intermediate</span>
                            </div>
                        </div>

                        <Button onClick={() => navigate('/module/BIO-MOD-042')} size="lg" className="flex items-center gap-2">
                            <Play size={20} fill="currentColor" />
                            Start Module
                        </Button>
                    </div>
                </Card>

                {/* Cognitive Radar */}
                <Card className="flex flex-col items-center justify-center min-h-[300px]">
                    <h3 className="text-lg font-semibold text-white mb-4 w-full">Cognitive Profile</h3>
                    <div className="w-full h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={Array.isArray(studentProfile.radarData) ? studentProfile.radarData : []}>
                                <PolarGrid stroke="#334155" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Radar
                                    name="Mike"
                                    dataKey="A"
                                    stroke="#10b981"
                                    strokeWidth={2}
                                    fill="#10b981"
                                    fillOpacity={0.3}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            {/* Recent Topics / Knowledge Graph List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-6">Recent Progress</h3>
                    <div className="space-y-6">
                        {studentProfile.knowledgeGraph.slice(0, 4).map((topic, i) => (
                            <div key={i} className="group">
                                <div className="flex justify-between mb-2">
                                    <span className="text-slate-200 font-medium group-hover:text-emerald-400 transition-colors">{topic.topic}</span>
                                    <span className="text-slate-400 text-sm">{Math.round(topic.mastery * 100)}%</span>
                                </div>
                                <ProgressBar value={topic.mastery * 100} />
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/30">
                    <h3 className="text-lg font-semibold text-white mb-4">Daily Insight</h3>
                    <div className="p-4 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 italic">
                        "Your analytical scores are rising, but recall on enzyme kinetics is dipping. Consider a quick 5-minute flashcard review."
                    </div>
                </Card>
            </div>
        </div>
    );
};
