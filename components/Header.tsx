import React, { useState } from 'react';
import { Mic2, Music, Sparkles, Settings2, X } from 'lucide-react';
import { RapControls } from './RapControls';
import { Language } from '../types';
import { APP_VERSION, CHANGELOG_CONTENT } from '../constants';
import { Modal } from './Modal';
import { ChangelogViewer } from './ChangelogViewer';

interface HeaderProps {
  onGenerate: (topic: string, personaId: string, structure: string, language: Language) => void;
  isLoading: boolean;
  onOpenStyleGenerator: () => void;
  customStyle: string | null;
  userData?: any;
}

export const Header: React.FC<HeaderProps> = ({ onGenerate, isLoading, onOpenStyleGenerator, customStyle, userData }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between py-2 md:py-4 px-4 md:px-8 border-b border-holy-gray bg-holy-black/90 backdrop-blur-md sticky top-0 z-50 shadow-[0_4px_20px_-5px_rgba(212,175,55,0.2)]">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="relative group">
            <div className="absolute inset-0 bg-holy-gold blur-md opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-pulse-slow"></div>
            <Mic2 className="w-6 h-6 md:w-8 md:h-8 text-holy-gold relative z-10" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-4xl font-display font-bold tracking-wider text-white">
              HOLLY<span className="text-holy-gold">RAP</span>
            </h1>
            <button 
              onClick={() => setIsChangelogOpen(true)}
              className="text-[8px] md:text-[10px] text-holy-gold font-mono hover:underline text-right"
            >
              v{APP_VERSION}
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          {userData && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-holy-gold/10 border border-holy-gold/20 rounded-full text-holy-gold text-xs font-mono">
              <Sparkles className="w-3 h-3" />
              <span>{userData.tokensUsed?.toLocaleString() || 0} / {userData.tokensLimit?.toLocaleString() || '100K'}</span>
            </div>
          )}
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-holy-dark border border-holy-gray rounded-full hover:border-holy-gold hover:text-holy-gold active:scale-95 transition-all text-gray-300 text-sm md:text-base min-h-[44px]"
          >
            <Settings2 className="w-4 h-4 md:w-5 md:h-5" />
            <span className="font-rubik font-bold">הגדרות</span>
          </button>
        </div>
      </header>

      <Modal isOpen={isChangelogOpen} onClose={() => setIsChangelogOpen(false)} title="יומן אירועים">
        <ChangelogViewer content={CHANGELOG_CONTENT} />
      </Modal>

      {/* Drawer / Sidebar Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          ></div>

          {/* Drawer Content */}
          <div className="relative w-full max-w-7xl h-full bg-holy-black border-l border-holy-gray shadow-2xl overflow-hidden animate-slide-in-right flex flex-col pb-safe">
            <div className="p-4 md:p-6 border-b border-holy-gray flex justify-between items-center bg-holy-black/95 backdrop-blur z-20">
              <h2 className="text-2xl font-bold text-white font-rubik flex items-center gap-2">
                <Settings2 className="text-holy-gold" />
                הגדרות יצירה
              </h2>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              <RapControls 
                onGenerate={(t, p, s, l) => {
                  onGenerate(t, p, s, l);
                  setIsDrawerOpen(false);
                }} 
                isLoading={isLoading} 
                isDrawer={true}
                onOpenStyleGenerator={onOpenStyleGenerator}
                customStyle={customStyle}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
