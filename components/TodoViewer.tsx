import React from 'react';
import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

interface TodoViewerProps {
  content: string;
}

export const TodoViewer: React.FC<TodoViewerProps> = ({ content }) => {
  const lines = content.split('\n').filter(line => line.trim() !== '');
  
  return (
    <div className="bg-holy-dark border border-holy-gray rounded-3xl p-4 sm:p-8 font-rubik text-right" dir="rtl">
      <div className="flex items-center gap-3 mb-6 border-b border-holy-gray pb-4">
        <ListTodo className="text-holy-gold w-6 h-6" />
        <h2 className="text-xl sm:text-2xl font-bold text-white">רשימת משימות ושדרוגים (TODO)</h2>
      </div>
      
      <div className="space-y-3">
        {lines.map((line, index) => {
          const trimmed = line.trim();
          if (!trimmed) return null;
          
          if (trimmed.startsWith('##')) {
            const categoryText = trimmed.replace(/^##\s*/, '').trim();
            return (
              <div key={index} className="pt-6 pb-2 first:pt-0">
                <h3 className="text-lg sm:text-xl font-bold text-holy-gold border-b border-holy-gray/20 pb-2 mb-3 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-holy-gold shadow-[0_0_8px_#D4AF37]"></span>
                  {categoryText}
                </h3>
              </div>
            );
          }
          
          if (trimmed.startsWith('#')) return null;
          
          const isCompleted = trimmed.includes('[x]');
          const text = trimmed.replace(isCompleted ? /^- \[(x)\] / : /^- \[( )\] /, '').trim();
          
          if (!text) return null;

          return (
            <div 
              key={index} 
              className={`flex items-start gap-4 p-3.5 sm:p-4 rounded-xl border transition-all ${
                isCompleted 
                  ? 'bg-green-500/5 border-green-500/10 opacity-65' 
                  : 'bg-holy-black border-holy-gray hover:border-holy-gold/30'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {isCompleted ? (
                  <CheckCircle2 className="w-5.5 h-5.5 text-green-500 shrink-0" />
                ) : (
                  <Circle className="w-5.5 h-5.5 text-gray-600 shrink-0 hover:text-holy-gold transition-colors" />
                )}
              </div>
              <span className={`text-sm sm:text-base leading-relaxed ${isCompleted ? 'text-gray-500 line-through font-light' : 'text-gray-200'}`}>
                {text}
              </span>
            </div>
          );
        })}
      </div>
      
      <div className="mt-10 p-6 bg-holy-gold/5 border border-holy-gold/20 rounded-2xl text-center">
        <p className="text-holy-gold font-bold">🚀 השדרוגים הבאים בדרך! יש לכם רעיון? צרו קשר.</p>
      </div>
    </div>
  );
};
