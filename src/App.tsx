import React, { useState, useEffect, useMemo } from 'react';
import { Zap, Loader2 } from 'lucide-react';
import { fullCurriculum, fullProblems, getLessonList } from './lib/data';
import { CourseCard } from './components/CourseCard';
import { UnitContentView } from './components/UnitContentView';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { projectId, publicAnonKey } from './utils/supabase/info';
import { supabase } from './lib/supabase';

const LOCAL_STORAGE_KEY = 'js_pro_progress';

const App = () => {
    const [isLoading, setIsLoading] = useState(true); 
    const [userId, setUserId] = useState<string | null>(null);
    
    const [currentView, setCurrentView] = useState<'home' | 'lesson'>('home');
    const [activeLesson, setActiveLesson] = useState<any>(null);
    const [completedLessons, setCompletedLessons] = useState<string[]>([]);
    const [completedProblems, setCompletedProblems] = useState<string[]>([]);
    
    const allLessons = useMemo(getLessonList, []);
    const problemsMap = useMemo(() => fullProblems.reduce((acc: any, p) => { acc[p.id] = p; return acc; }, {}), []);

    // Authenticate with Supabase (or use Guest ID)
    useEffect(() => {
        const initAuth = async () => {
            // Check active session
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                setUserId(session.user.id);
            } else {
                // Anonymous sign-in is disabled, so we use a local guest ID
                let localId = localStorage.getItem('js_pro_local_id');
                if (!localId) {
                    localId = crypto.randomUUID();
                    localStorage.setItem('js_pro_local_id', localId);
                }
                setUserId(localId);
            }
        };
        initAuth();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                setUserId(session.user.id);
            } else {
                // On sign out, revert to local ID
                const localId = localStorage.getItem('js_pro_local_id');
                if (localId) setUserId(localId);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    // Load Progress
    useEffect(() => {
        if (!userId) return;

        const loadProgress = async () => {
            try {
                const url = `https://${projectId}.supabase.co/functions/v1/make-server-b149152e/progress/${userId}`;
                const response = await fetch(url, {
                    headers: { 'Authorization': `Bearer ${publicAnonKey}` }
                });

                if (response.ok) {
                    const data = await response.json();
                    setCompletedLessons(data.completedLessons || []);
                    setCompletedProblems(data.completedProblems || []);
                } else {
                    throw new Error('Server responded with error');
                }
            } catch (e) {
                console.warn("Syncing from local backup due to:", e);
                const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
                if (saved) {
                    try {
                        const data = JSON.parse(saved);
                        setCompletedLessons(data.completedLessons || []);
                        setCompletedProblems(data.completedProblems || []);
                    } catch (parseErr) {
                        console.error("Local backup corrupted");
                    }
                }
            } finally {
                setIsLoading(false);
            }
        };
        loadProgress();
    }, [userId]);

    // Save Progress
    useEffect(() => {
        if (isLoading || !userId) return;

        const saveProgress = async () => {
            const dataToSave = {
                completedLessons,
                completedProblems,
                lastUpdated: new Date().toISOString()
            };

            // 1. Local Backup
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));

            // 2. Server Sync
            try {
                const url = `https://${projectId}.supabase.co/functions/v1/make-server-b149152e/progress/${userId}`;
                await fetch(url, {
                    method: 'POST',
                    headers: { 
                        'Authorization': `Bearer ${publicAnonKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(dataToSave)
                });
            } catch (e) {
                console.error("Failed to sync to server", e);
            }
        };
        
        saveProgress();
    }, [completedLessons, completedProblems, isLoading, userId]);

    const handleLessonSelect = (lesson: any) => { 
        setActiveLesson(lesson); 
        setCurrentView('lesson'); 
        window.scrollTo(0, 0);
    };
    
    const handleCompleteReading = (id: string) => { 
        if (!completedLessons.includes(id)) setCompletedLessons(prev => [...prev, id]); 
    };
    
    const handleCompleteProblem = (id: string) => { 
        if (!completedProblems.includes(id)) setCompletedProblems(prev => [...prev, id]); 
    };

    const { prevLesson, nextLesson } = useMemo(() => {
        if (!activeLesson) return { prevLesson: null, nextLesson: null };
        const idx = allLessons.findIndex(l => l.id === activeLesson.id);
        return {
            prevLesson: idx > 0 ? allLessons[idx - 1] : null,
            nextLesson: idx < allLessons.length - 1 ? allLessons[idx + 1] : null,
        };
    }, [activeLesson, allLessons]);

    const activeProblem = useMemo(() => activeLesson && activeLesson.problemId ? problemsMap[activeLesson.problemId] : null, [activeLesson, problemsMap]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-neutral-950 flex flex-col items-center justify-center p-8">
                <Loader2 className="w-10 h-10 text-gray-900 dark:text-white animate-spin mb-4" />
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Loading Progress...</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">Connecting to your account...</p>
            </div>
        );
    }

    if (currentView === 'lesson' && activeLesson) {
        return <UnitContentView 
            lesson={activeLesson} 
            problem={activeProblem}
            onBack={() => setCurrentView('home')}
            onCompleteReading={handleCompleteReading}
            onCompleteProblem={handleCompleteProblem}
            onNavigate={handleLessonSelect}
            prevLesson={prevLesson}
            nextLesson={nextLesson}
            completedLessons={completedLessons}
            completedProblems={completedProblems}
        />;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-neutral-950 font-sans selection:bg-emerald-100 selection:text-emerald-900 transition-colors duration-300">
            <div className="max-w-2xl mx-auto px-6 py-12">
                <header className="mb-12 flex justify-between items-start">
                    <div>
                        <div className="flex items-center space-x-3 mb-3">
                             <div className="p-2 bg-gray-900 dark:bg-white rounded-xl shadow-md">
                                 <Zap className="w-5 h-5 text-white dark:text-gray-900" />
                             </div>
                             <span className="text-sm font-bold text-gray-400 dark:text-gray-500 tracking-widest uppercase">JS Pro</span>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">Learning Path</h1>
                        <p className="text-lg text-gray-500 dark:text-gray-400">Master JavaScript from zero to hero.</p>
                    </div>
                    <ThemeToggle />
                </header>
                <div className="space-y-4">
                    {fullCurriculum.map((course, i) => (
                        <CourseCard 
                            key={i} 
                            course={course} 
                            onLessonSelect={handleLessonSelect} 
                            completedLessons={completedLessons}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default App;
