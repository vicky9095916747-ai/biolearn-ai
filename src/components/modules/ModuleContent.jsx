import React from 'react';
import { Card } from '../ui';
import { Lightbulb } from 'lucide-react';

export const ModuleContent = ({ data }) => {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="prose prose-invert max-w-none">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-4">
                    {data.title}
                </h1>
                <p className="text-xl text-slate-300 leading-relaxed border-l-4 border-emerald-500 pl-4">
                    {data.summary}
                </p>
            </div>

            <div className="grid gap-6">
                {data.sections.map((section) => (
                    <Card key={section.id} className="relative overflow-hidden">
                        <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            {section.title}
                        </h3>
                        <p className="text-slate-300 leading-relaxed whitespace-pre-line mb-6">
                            {section.content}
                        </p>

                        {section.analogy && (
                            <div className="bg-indigo-950/30 border border-indigo-500/20 rounded-xl p-4 flex gap-4">
                                <div className="p-2 bg-indigo-500/20 rounded-lg h-fit text-indigo-400">
                                    <Lightbulb size={24} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-indigo-300 mb-1">Analogy Mode</h4>
                                    <p className="text-indigo-200/80 italic">"{section.analogy}"</p>
                                </div>
                            </div>
                        )}
                    </Card>
                ))}
            </div>
        </div>
    );
};
