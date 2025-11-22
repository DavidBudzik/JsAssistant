import React, { useState, useEffect } from 'react';
import { ChevronLeft, Sparkles, Bot, Loader2, ArrowRight, Target, Code } from 'lucide-react';
import { mockCode } from '../lib/data';
import { callGemini } from '../lib/gemini';
import { ChallengeModal } from './ChallengeModal';

interface Lesson {
  id: string;
  title: string;
  problemId: string | null;
  content: string;
}

interface Problem {
  id: string;
  instruction: string;
  // other props as needed by ChallengeModal
  [key: string]: any;
}

interface UnitContentViewProps {
  lesson: Lesson;
  problem: Problem | null;
  onBack: () => void;
  onCompleteReading: (id: string) => void;
  onCompleteProblem: (id: string) => void;
  onNavigate: (lesson: Lesson) => void;
  prevLesson: Lesson | null;
  nextLesson: Lesson | null;
  completedLessons: string[];
  completedProblems: string[];
}

export const UnitContentView: React.FC<UnitContentViewProps> = ({ 
    lesson, problem, onBack, onCompleteReading, onCompleteProblem, onNavigate, 
    prevLesson, nextLesson, completedLessons, completedProblems 
}) => {
    const [isChallengeOpen, setIsChallengeOpen] = useState(false);
    const [isExplaining, setIsExplaining] = useState(false);
    const [explanation, setExplanation] = useState<string | null>(null);
    
    useEffect(() => { 
        setIsChallengeOpen(false); 
        setExplanation(null); 
        window.scrollTo(0, 0);
    }, [lesson.id]);

    const isReadingCompleted = completedLessons.includes(lesson.id);
    const isProblemCompleted = problem && completedProblems.includes(problem.id);
    const isUnitCompleted = isReadingCompleted && (problem ? isProblemCompleted : true);

    const handleExplainCode = async () => {
        setIsExplaining(true);
        const prompt = `Explain the following JavaScript code to a complete beginner in 2-3 simple sentences. Use analogies if possible. Code: "${mockCode(lesson.id)}"`;
        const response = await callGemini(prompt);
        setExplanation(response);
        setIsExplaining(false);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-neutral-900 pb-20 transition-colors duration-300">
            <div className="sticky top-0 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md z-20 px-4 py-3 border-b border-gray-50 dark:border-neutral-800 flex justify-between items-center">
                <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-50 dark:hover:bg-neutral-800 text-gray-500 dark:text-gray-400 transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${isUnitCompleted ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-gray-100 dark:bg-neutral-800 text-gray-500 dark:text-gray-400'}`}>
                    {isUnitCompleted ? 'Completed' : 'In Progress'}
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-6 pt-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight font-sans">{lesson.title}</h1>
                <div className="prose prose-lg prose-slate dark:prose-invert text-gray-600 dark:text-gray-300 leading-relaxed">
                    <p>{lesson.content}</p>
                </div>

                <div className="mt-10 mb-12">
                    <div className="flex items-center justify-between mb-3">
                         <div className="flex items-center space-x-2 text-gray-400 dark:text-gray-500 text-sm font-medium uppercase tracking-wide">
                            <Code className="w-4 h-4" /> <span>Example</span>
                         </div>
                         <button 
                             onClick={handleExplainCode}
                             disabled={isExplaining || !!explanation}
                             className="flex items-center space-x-1 text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 disabled:opacity-50 transition-colors"
                         >
                             {isExplaining ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                             <span>{isExplaining ? "Thinking..." : "✨ Explain Code"}</span>
                         </button>
                    </div>
                    
                    <div className="bg-gray-50 dark:bg-neutral-800 p-6 rounded-3xl border border-gray-100 dark:border-neutral-700 font-mono text-sm text-gray-700 dark:text-gray-300 overflow-x-auto relative shadow-inner">
                        <pre>{mockCode(lesson.id)}</pre>
                        {explanation && (
                            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-neutral-700 animate-in fade-in slide-in-from-top-2">
                                <div className="flex items-start space-x-2">
                                    <Bot className="w-5 h-5 text-purple-500 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed font-sans italic">{explanation}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-6 flex justify-end">
                         <button 
                            onClick={() => onCompleteReading(lesson.id)} 
                            disabled={isReadingCompleted} 
                            className={`px-6 py-3 rounded-full font-semibold text-sm transition-all ${isReadingCompleted ? 'bg-transparent text-emerald-600 dark:text-emerald-400 cursor-default' : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 shadow-lg hover:shadow-xl active:scale-95'}`}
                        >
                            {isReadingCompleted ? "✓ Read" : "Mark as Read"}
                        </button>
                    </div>
                </div>

                {problem && (
                    <div className="mt-16 pt-10 border-t border-gray-100 dark:border-neutral-800">
                        <div className="flex items-center space-x-2 mb-6">
                            <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-xl text-purple-600 dark:text-purple-400"><Sparkles className="w-5 h-5" /></div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Challenge</h2>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 mb-8">{problem.instruction}</p>
                        
                        {!isReadingCompleted && (
                            <p className="text-center text-sm text-red-500 dark:text-red-400 mt-3 font-medium p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-100 dark:border-red-900/30 transition-opacity duration-300">
                                Mark lesson as read to unlock the coding challenge.
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* Navigation Arrows */}
            <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex items-center bg-white/80 dark:bg-neutral-800/80 backdrop-blur-xl border border-gray-200/50 dark:border-neutral-700/50 shadow-2xl rounded-full p-1.5 z-30">
                 <button onClick={() => prevLesson && onNavigate(prevLesson)} disabled={!prevLesson} className="p-3 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-700 text-gray-500 dark:text-gray-400 disabled:opacity-30 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
                <div className="w-px h-4 bg-gray-200 dark:bg-neutral-700 mx-1"></div>
                <button onClick={() => nextLesson && onNavigate(nextLesson)} disabled={!nextLesson || !isUnitCompleted} className={`p-3 rounded-full transition-all ${nextLesson && isUnitCompleted ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-md' : 'text-gray-400 dark:text-gray-500 disabled:opacity-30'}`}><ArrowRight className="w-5 h-5" /></button>
            </div>
            
            {/* FAB for Challenge */}
            {problem && isReadingCompleted && (
                <button 
                    onClick={() => setIsChallengeOpen(true)} 
                    className="fixed bottom-24 right-6 w-14 h-14 bg-purple-600 dark:bg-purple-500 hover:bg-purple-700 dark:hover:bg-purple-400 text-white rounded-2xl shadow-2xl shadow-purple-900/20 flex items-center justify-center group z-40 transition-all hover:scale-110 active:scale-95"
                    title="Start Challenge"
                >
                    <Target className="w-6 h-6" />
                </button>
            )}

            {isChallengeOpen && problem && (
                <ChallengeModal 
                    problem={problem} 
                    onClose={() => setIsChallengeOpen(false)}
                    onCheck={(success) => { if(success) onCompleteProblem(problem.id); }}
                    isCompleted={!!isProblemCompleted}
                />
            )}
        </div>
    );
};
