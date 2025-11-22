import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Code, X, Layout, FileCode, HelpCircle, Eye, Loader2, Sparkles, Bot } from 'lucide-react';
import { callGemini } from '../lib/gemini';
import { SymbolBar } from './SymbolBar';

interface ChallengeModalProps {
  problem: any;
  onCheck: (success: boolean) => void;
  onClose: () => void;
  isCompleted: boolean;
}

export const ChallengeModal: React.FC<ChallengeModalProps> = ({ problem, onCheck, onClose, isCompleted }) => {
    const [code, setCode] = useState(problem.initialCode);
    const [output, setOutput] = useState('');
    const [status, setStatus] = useState<'pending' | 'success' | 'error' | null>(null);
    const [hintIndex, setHintIndex] = useState(-1);
    const [activeTab, setActiveTab] = useState<'task' | 'code'>('task'); 
    const [isFocused, setIsFocused] = useState(false); 
    const [aiHint, setAiHint] = useState<string | null>(null);
    const [isAskingAi, setIsAskingAi] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const modalContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleResize = () => {
            if (modalContainerRef.current && window.visualViewport) {
                modalContainerRef.current.style.height = `${window.visualViewport.height}px`;
                window.scrollTo(0, 0);
            }
        };

        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', handleResize);
            handleResize();
        } else {
            window.addEventListener('resize', handleResize);
        }

        return () => {
            if (window.visualViewport) {
                window.visualViewport.removeEventListener('resize', handleResize);
            } else {
                window.removeEventListener('resize', handleResize);
            }
        };
    }, []);


    const handleSymbolInsert = (symbol: string) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newCode = code.substring(0, start) + symbol + code.substring(end);
        
        setCode(newCode);
        
        setTimeout(() => {
            textarea.selectionStart = textarea.selectionEnd = start + symbol.length;
            textarea.focus();
        }, 0);
    };

    const handleRun = useCallback(() => {
        setOutput('Running...');
        setStatus('pending');
        let consoleOutput = '';
        const customConsole = {
            log: (...args: any[]) => { consoleOutput += args.map(arg => typeof arg === 'object' && arg !== null ? JSON.stringify(arg) : String(arg)).join(' ') + '\n'; },
            error: (...args: any[]) => { consoleOutput += 'ERROR: ' + args.map(String).join(' ') + '\n'; }
        };
        try {
            const fullCode = `const console = arguments[0]; ${code} ; return ${problem.testCode};`;
            // eslint-disable-next-line no-new-func
            const executor = new Function(fullCode);
            const executionResult = executor(customConsole);
            const resultString = typeof executionResult === 'object' && executionResult !== null ? JSON.stringify(executionResult) : String(executionResult);
            
            const finalOutput = consoleOutput + (executionResult !== undefined ? `=> ${resultString}` : '');
            setOutput(finalOutput);
            return { result: resultString, output: finalOutput };
        } catch (error: any) {
            const errOutput = consoleOutput + `\nError: ${error.message}`;
            setOutput(errOutput);
            setStatus('error');
            return { result: null, output: errOutput };
        }
    }, [code, problem]);

    const handleCheck = useCallback(() => {
        const { result, output } = handleRun();
        if (result === null) return; 

        const expected = String(problem.expectedOutput);
        if (result.trim() === expected.trim()) {
            setStatus('success');
            onCheck(true);
        } else {
            setStatus('error');
            setOutput(output + `\n\nExpected: ${expected}`);
        }
    }, [handleRun, onCheck, problem]);

    const showNextHint = () => {
        if (hintIndex < (problem.hints?.length || 0) - 1) setHintIndex(prev => prev + 1);
    };

    const askAiForHint = async () => {
        setIsAskingAi(true);
        const prompt = `I am a student learning JavaScript. I am trying to solve this problem: "${problem.instruction}". 
        My current code is: 
        \`\`\`javascript
        ${code}
        \`\`\`
        The expected result is ${problem.expectedOutput}.
        Please give me a short, encouraging hint pointing out what I might be missing or doing wrong. Do NOT give me the full solution code. Keep it under 2 sentences.`;
        
        const response = await callGemini(prompt);
        setAiHint(response);
        setIsAskingAi(false);
    };

    return (
        <div 
            ref={modalContainerRef}
            className="fixed inset-0 z-50 bg-white dark:bg-neutral-900 flex flex-col"
            style={{ height: '100dvh' }}
        >
            {/* Header */}
            <div className="flex-shrink-0 px-4 py-3 border-b border-gray-100 dark:border-neutral-800 flex justify-between items-center bg-white dark:bg-neutral-900 shadow-sm z-20">
                <div className="flex items-center space-x-2 truncate">
                    <div className="p-1.5 bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200 rounded-lg">
                        <Code className="w-4 h-4" />
                    </div>
                    <h2 className="text-sm font-bold text-gray-900 dark:text-white truncate">{problem.title}</h2>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Mobile Tabs */}
            <div className="flex-shrink-0 flex border-b border-gray-100 dark:border-neutral-800 lg:hidden bg-white dark:bg-neutral-900 z-10">
                <button 
                    onClick={() => setActiveTab('task')}
                    className={`flex-1 py-3 text-sm font-medium flex items-center justify-center space-x-2 transition-colors ${activeTab === 'task' ? 'text-gray-900 dark:text-white border-b-2 border-gray-900 dark:border-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
                >
                    <Layout className="w-4 h-4" /> <span>Instructions</span>
                </button>
                <button 
                    onClick={() => setActiveTab('code')}
                    className={`flex-1 py-3 text-sm font-medium flex items-center justify-center space-x-2 transition-colors ${activeTab === 'code' ? 'text-gray-900 dark:text-white border-b-2 border-gray-900 dark:border-white' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
                >
                    <FileCode className="w-4 h-4" /> <span>Code</span>
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden relative bg-white dark:bg-neutral-900">
                
                {/* LEFT PANEL: Task */}
                <div className={`
                    absolute inset-0 bg-white dark:bg-neutral-900 z-10 overflow-y-auto p-6 lg:static lg:z-0 lg:w-1/3 lg:border-r lg:border-gray-100 dark:lg:border-neutral-800
                    ${activeTab === 'task' ? 'block' : 'hidden lg:block'}
                `}>
                    <div className="space-y-6 pb-20">
                        <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed font-light">{problem.instruction}</p>
                        
                        <div className="flex items-center space-x-2 text-sm">
                            <span className="px-2 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-mono rounded text-xs font-bold uppercase tracking-wide">Goal</span>
                            <span className="text-gray-500 dark:text-gray-400 font-mono text-xs">Expected Output:</span>
                            <code className="font-mono text-gray-900 dark:text-white bg-gray-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded">{problem.expectedOutput}</code>
                        </div>

                        <div className="pt-6 border-t border-gray-100 dark:border-neutral-800">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center">
                                    <HelpCircle className="w-3 h-3 mr-1.5" /> Assistance
                                </h3>
                                <div className="flex space-x-2">
                                    <button 
                                        onClick={showNextHint}
                                        disabled={hintIndex >= (problem.hints?.length || 0) - 1}
                                        className="p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors disabled:opacity-30"
                                        title="Reveal Next Hint"
                                    >
                                        <Eye className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={askAiForHint}
                                        disabled={isAskingAi}
                                        className="p-2 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/20 text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors disabled:opacity-30"
                                        title="Ask AI"
                                    >
                                        {isAskingAi ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {problem.hints && problem.hints.map((hint: string, i: number) => (
                                    i <= hintIndex && (
                                        <div key={i} className="flex gap-3 text-sm text-gray-600 dark:text-gray-400 animate-in slide-in-from-top-2 fade-in">
                                            <div className="w-1 h-1 mt-2 rounded-full bg-amber-400 flex-shrink-0" />
                                            <p>{hint}</p>
                                        </div>
                                    )
                                ))}
                                {hintIndex === -1 && (
                                    <p className="text-xs text-gray-400 italic">Need help? Tap the eye icon to reveal a hint.</p>
                                )}
                            </div>

                            {aiHint && (
                                <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-sm text-purple-900 dark:text-purple-200 border border-purple-100 dark:border-purple-800/50 animate-in slide-in-from-top-2 fade-in">
                                    <div className="flex items-start gap-3">
                                        <Bot className="w-4 h-4 mt-0.5 text-purple-600 dark:text-purple-400 flex-shrink-0" />
                                        <span className="leading-relaxed">{aiHint}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => setActiveTab('code')}
                        className="lg:hidden absolute bottom-6 right-6 w-14 h-14 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                    >
                        <FileCode className="w-6 h-6" />
                    </button>
                </div>

                {/* RIGHT PANEL: Editor */}
                <div className={`
                    absolute inset-0 bg-white dark:bg-neutral-900 z-10 flex flex-col lg:static lg:z-0 lg:flex-1
                    ${activeTab === 'code' ? 'flex' : 'hidden lg:flex'}
                `}>
                    <div className="flex-1 flex flex-col relative">
                        <textarea
                            ref={textareaRef}
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            className="flex-1 w-full p-5 font-mono text-sm resize-none focus:outline-none text-gray-800 dark:text-gray-200 bg-white dark:bg-neutral-900 leading-relaxed"
                            spellCheck={false}
                            placeholder="// Write your solution..."
                        />
                        
                        {isFocused && (
                            <SymbolBar onInsert={handleSymbolInsert} />
                        )}
                    </div>

                    <div className={`flex-shrink-0 bg-gray-50 dark:bg-neutral-800 border-t border-gray-100 dark:border-neutral-700 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)] z-20 ${isFocused ? 'hidden md:block' : 'block'}`}>
                        <div className={`max-h-32 overflow-y-auto border-b border-gray-100 dark:border-neutral-700 font-mono text-xs p-4 whitespace-pre-wrap ${status === 'error' ? 'text-red-500 bg-red-50/50 dark:bg-red-900/20' : 'text-gray-500 dark:text-gray-400'}`}>
                            {output || "// Console output will appear here..."}
                        </div>

                        <div className="p-4 flex items-center justify-between gap-4">
                            <button onClick={handleRun} className="px-6 py-2.5 bg-white dark:bg-neutral-700 border border-gray-200 dark:border-neutral-600 hover:bg-gray-50 dark:hover:bg-neutral-600 text-gray-700 dark:text-gray-200 rounded-full font-semibold text-sm transition-colors shadow-sm">
                                Run Code
                            </button>
                            <button 
                                onClick={handleCheck}
                                disabled={isCompleted}
                                className={`flex-1 py-2.5 rounded-full font-semibold text-sm text-white shadow-md transition-all active:scale-95 ${isCompleted ? 'bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600' : 'bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100'}`}
                            >
                                {isCompleted ? "Success! 🎉" : "Check Solution"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
