import React from 'react';

interface SymbolBarProps {
  onInsert: (symbol: string) => void;
}

export const SymbolBar: React.FC<SymbolBarProps> = ({ onInsert }) => {
  const symbols = ['{', '}', '(', ')', '[', ']', '=>', '=', ';', '.', '"', "'", '`', '$', '!', '+', '-'];
  return (
    <div className="flex items-center space-x-3 overflow-x-auto py-3 px-2 bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 no-scrollbar animate-in slide-in-from-bottom-2 fade-in duration-200 flex-shrink-0 z-50 relative">
      {symbols.map(s => (
        <button
          key={s}
          onMouseDown={(e) => e.preventDefault()} // Prevents losing focus/closing keyboard
          onClick={(e) => { e.preventDefault(); onInsert(s); }}
          className="flex-shrink-0 w-10 h-10 bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-300 dark:border-gray-600 font-mono text-base font-bold text-gray-800 dark:text-gray-200 active:bg-gray-200 dark:active:bg-gray-600 flex items-center justify-center active:scale-95 transition-transform"
        >
          {s}
        </button>
      ))}
    </div>
  );
};
