import React, { useState } from 'react';
import { ChevronLeft, CheckCircle, BookOpen } from 'lucide-react';
import { iconMap } from '../lib/data';

interface Lesson {
  id: string;
  title: string;
  problemId: string | null;
  content: string;
}

interface Course {
  level: string;
  subtitle: string;
  icon: string;
  color: string;
  bg: string;
  description: string;
  lessons: Lesson[];
}

interface CourseCardProps {
  course: Course;
  onLessonSelect: (lesson: Lesson) => void;
  completedLessons: string[];
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onLessonSelect, completedLessons }) => {
  const [isOpen, setIsOpen] = useState(false);
  // @ts-ignore - dealing with string indexing into the icon map
  const IconComponent = iconMap[course.icon] || BookOpen; 

  const totalLessons = course.lessons.length;
  const lessonsCompleted = course.lessons.filter(l => completedLessons.includes(l.id)).length;
  
  return (
    <div className="mb-4 last:mb-24">
        <div 
            onClick={() => setIsOpen(!isOpen)}
            className="group cursor-pointer flex items-start space-x-4 p-4 rounded-3xl bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all duration-300"
        >
            <div className={`p-3 rounded-2xl ${course.bg} ${course.color}`}>
                <IconComponent className="w-6 h-6" />
            </div>
            <div className="flex-1 pt-1">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white tracking-tight">{course.level}</h2>
                    <ChevronLeft className={`w-5 h-5 text-gray-400 dark:text-gray-500 transform transition-transform duration-300 ${isOpen ? '-rotate-90' : 'rotate-0'}`} />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-0.5">{course.subtitle}</p>
                <div className="flex items-center space-x-1 mt-4">
                     {course.lessons.map((l, i) => (
                         <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i < lessonsCompleted ? 'bg-emerald-400 dark:bg-emerald-500' : 'bg-gray-100 dark:bg-neutral-700'}`} />
                     ))}
                </div>
            </div>
        </div>

        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[600px] opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
            <div className="pl-2 pr-2 space-y-1">
                {course.lessons.map((lesson, index) => {
                    const isDone = completedLessons.includes(lesson.id);
                    return (
                        <button
                            key={lesson.id}
                            onClick={(e) => { e.stopPropagation(); onLessonSelect(lesson); }}
                            className="w-full text-left py-3 px-4 rounded-xl hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors flex items-center justify-between group"
                        >
                            <span className={`text-sm font-medium transition-colors ${isDone ? 'text-gray-400 dark:text-neutral-500 line-through' : 'text-gray-700 dark:text-neutral-300 group-hover:text-gray-900 dark:group-hover:text-white'}`}>
                                <span className="opacity-50 mr-2 text-xs">{index + 1}</span> {lesson.title}
                            </span>
                            {isDone ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <div className="w-2 h-2 rounded-full bg-gray-200 dark:bg-neutral-700 group-hover:bg-gray-300 dark:group-hover:bg-neutral-600" />}
                        </button>
                    );
                })}
            </div>
        </div>
    </div>
  );
};
