import React, { useState } from 'react';
import { Card, Button, ProgressBar } from '../ui';
import { CheckCircle, XCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const QuizComponent = ({ quizData, onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);

    const currentQuestion = quizData[currentIndex];

    const handleSelect = (index) => {
        if (isAnswered) return;
        setSelectedOption(index);
    };

    const handleSubmit = () => {
        const isCorrect = selectedOption === currentQuestion.correctAnswer;
        if (isCorrect) setScore(score + 1);
        setIsAnswered(true);
    };

    const handleNext = () => {
        if (currentIndex < quizData.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            onComplete(score);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6 flex justify-between items-center text-slate-400 text-sm">
                <span>Question {currentIndex + 1} of {quizData.length}</span>
                <span className="px-2 py-1 rounded bg-slate-800 text-slate-200 text-xs font-mono uppercase">
                    Tier: {currentQuestion.tier}
                </span>
            </div>

            <ProgressBar value={((currentIndex) / quizData.length) * 100} className="mb-8" />

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                >
                    <Card className="mb-6">
                        <h3 className="text-lg font-medium text-white mb-6">
                            {currentQuestion.question}
                        </h3>

                        <div className="space-y-3">
                            {currentQuestion.options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleSelect(idx)}
                                    disabled={isAnswered}
                                    className={`w-full text-left p-4 rounded-lg border transition-all ${isAnswered
                                            ? idx === currentQuestion.correctAnswer
                                                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-200"
                                                : idx === selectedOption
                                                    ? "bg-red-500/10 border-red-500/30 text-red-200"
                                                    : "bg-slate-900/40 border-slate-700/50 text-slate-500"
                                            : idx === selectedOption
                                                ? "bg-emerald-500/10 border-emerald-500 text-emerald-100 shadow-[0_0_15px_-3px_rgba(16,185,129,0.2)]"
                                                : "bg-slate-900/40 border-slate-700/50 text-slate-300 hover:bg-slate-800 hover:border-slate-600"
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span>{option}</span>
                                        {isAnswered && idx === currentQuestion.correctAnswer && <CheckCircle size={18} className="text-emerald-500" />}
                                        {isAnswered && idx === selectedOption && idx !== currentQuestion.correctAnswer && <XCircle size={18} className="text-red-500" />}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            </AnimatePresence>

            <AnimatePresence>
                {isAnswered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-xl border mb-6 ${selectedOption === currentQuestion.correctAnswer
                                ? "bg-emerald-950/30 border-emerald-500/30"
                                : "bg-red-950/20 border-red-500/20"
                            }`}
                    >
                        <div className="flex gap-3">
                            <div className="mt-1">
                                {selectedOption === currentQuestion.correctAnswer
                                    ? <CheckCircle className="text-emerald-500" size={20} />
                                    : <AlertCircle className="text-red-500" size={20} />
                                }
                            </div>
                            <div>
                                <h4 className={`font-semibold mb-1 ${selectedOption === currentQuestion.correctAnswer ? "text-emerald-400" : "text-red-400"
                                    }`}>
                                    {selectedOption === currentQuestion.correctAnswer ? "Excellent!" : "Not quite right."}
                                </h4>
                                <p className="text-slate-300 text-sm">
                                    {selectedOption === currentQuestion.correctAnswer
                                        ? currentQuestion.feedback.correct
                                        : currentQuestion.feedback.incorrect
                                    }
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex justify-end">
                {!isAnswered ? (
                    <Button onClick={handleSubmit} disabled={selectedOption === null}>
                        Submit Answer
                    </Button>
                ) : (
                    <Button onClick={handleNext} className="group">
                        {currentIndex < quizData.length - 1 ? "Next Question" : "Finish Quiz"}
                        <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                )}
            </div>
        </div>
    );
};
