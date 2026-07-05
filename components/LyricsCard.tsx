import React, { useState } from 'react';
import { Copy, Music2, Scroll, Flame, Zap, Mic, Sparkles, Wand2 } from 'lucide-react';
import { LyricBlock } from '../types';
import { StyleModal } from './StyleModal';

interface LyricsCardProps {
  title: string;
  lyrics: LyricBlock[];
  isLoading: boolean;
}

export const LyricsCard: React.FC<LyricsCardProps> = ({ title, lyrics, isLoading }) => {
  const [isStyleModalOpen, setIsStyleModalOpen] = useState(false);

  const handleCopy = () => {
    const text = lyrics.map(block => `[${block.type}]\n${block.content}`).join('\n\n');
    navigator.clipboard.writeText(`${title}\n\n${text}`);
  };

  const fullLyrics = lyrics.map(block => block.content).join('\n');

  if (isLoading) {
    return (
      <div className="h-full min-h-[600px] bg-holy-dark border border-holy-gray rounded-2xl p-8 flex flex-col items-center justify-center text-center animate-pulse relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-holy-gold to-holy-blue animate-[shimmer_2s_infinite]"></div>
        
        <Scroll className="w-16 h-16 text-holy-gold mb-6 animate-float" />
        <h3 className="text-xl font-display font-bold text-holy-white mb-2 tracking-wider">מוריד השראה...</h3>
        <p className="text-gray-500 font-rubik text-sm">מחבר חרוזים של קדושה</p>
        
        <div className="mt-8 flex gap-3">
            <div className="w-3 h-3 bg-holy-gold rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="w-3 h-3 bg-holy-blue-light rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-3 h-3 bg-holy-gold rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    );
  }

  if (!lyrics || lyrics.length === 0) {
    return (
      <div className="h-full min-h-[600px] bg-holy-dark border border-dashed border-holy-gray rounded-2xl p-8 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-full bg-holy-black flex items-center justify-center mb-6 border border-holy-gray shadow-[0_0_30px_-10px_rgba(255,255,255,0.1)]">
          <Music2 className="w-10 h-10 text-gray-600" />
        </div>
        <h3 className="text-3xl font-display font-bold text-gray-400 mb-3">הבמה שלך</h3>
        <p className="text-gray-500 max-w-xs text-lg font-rubik">
          בחר נושא, בחר סגנון, ותן למילים לזרום מהלב.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-holy-dark border border-holy-gray rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full relative group">
        {/* Card Header */}
        <div className="p-4 md:p-6 border-b border-holy-gray bg-holy-black/80 backdrop-blur-md flex justify-between items-start sticky top-0 z-10">
          <div className="text-right w-full">
              <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-holy-gold animate-pulse"></span>
                  <span className="text-xs font-bold text-holy-gold uppercase tracking-wider">NEW TRACK</span>
              </div>
              <h2 className="text-xl md:text-3xl font-display font-bold text-white leading-tight">{title}</h2>
          </div>
          <div className="flex gap-2">
            <button 
                onClick={() => setIsStyleModalOpen(true)}
                className="p-3 hover:bg-holy-gold/20 rounded-xl transition-all text-holy-gold hover:text-white hover:scale-105 active:scale-95"
                title="צור סטייל"
            >
                <Wand2 className="w-5 h-5" />
            </button>
            <button 
                onClick={handleCopy}
                className="p-3 hover:bg-white/10 rounded-xl transition-all text-gray-400 hover:text-white hover:scale-105 active:scale-95"
                title="העתק מילים"
            >
                <Copy className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Content Area */}
        <div className="p-4 md:p-8 overflow-y-auto max-h-[800px] custom-scrollbar bg-gradient-to-b from-holy-dark to-black text-right space-y-4 md:space-y-6">
          
          {lyrics.map((block, index) => {
              // Determine styles based on block type
              let containerClass = "p-4 md:p-6 rounded-2xl border transition-all duration-300 hover:scale-[1.01]";
              let headerClass = "text-xs md:text-sm font-bold uppercase tracking-wider mb-2 md:mb-3 flex items-center gap-2";
              let textClass = "font-rubik text-base md:text-lg leading-loose whitespace-pre-wrap";
              let headerText = "";
              
              if (block.type === 'chorus') {
                  containerClass += " bg-gradient-to-l from-holy-gold/20 to-transparent border-holy-gold/30 hover:border-holy-gold/60 hover:shadow-[0_0_25px_-10px_rgba(212,175,55,0.4)]";
                  headerClass += " text-holy-gold";
                  textClass += " text-yellow-50 font-bold";
                  headerText = "פזמון";
              } else if (block.type === 'verse') {
                  containerClass += " bg-holy-black/40 border-holy-gray hover:border-gray-600";
                  headerClass += " text-gray-400";
                  textClass += " text-gray-200";
                  headerText = "בית";
              } else if (block.type === 'intro') {
                  containerClass += " bg-transparent border-transparent text-center max-w-2xl mx-auto";
                  headerClass += " text-gray-500 justify-center";
                  textClass += " text-gray-400 italic";
                  headerText = "פתיחה";
              } else if (block.type === 'outro') {
                  containerClass += " bg-transparent border-transparent text-center max-w-2xl mx-auto";
                  headerClass += " text-gray-500 justify-center";
                  textClass += " text-gray-400 italic";
                  headerText = "סיום";
              }
  
              return (
                  <div key={index} className={containerClass}>
                      <div className={headerClass}>
                          {block.type === 'chorus' && <Flame className="w-4 h-4 text-holy-gold" />}
                          {block.type === 'verse' && <Mic className="w-4 h-4" />}
                          {(block.type === 'intro' || block.type === 'outro') && <Sparkles className="w-4 h-4" />}
                          {headerText}
                      </div>
                      <div className={textClass}>
                          {block.content}
                      </div>
                  </div>
              );
          })}
  
          {/* End of Lyrics Indicator */}
          <div className="flex justify-center mt-12 mb-4 opacity-30">
              <Sparkles className="w-6 h-6 text-holy-gold" />
          </div>
        </div>
      </div>
      <StyleModal 
        isOpen={isStyleModalOpen} 
        onClose={() => setIsStyleModalOpen(false)} 
        lyrics={fullLyrics}
      />
    </>
  );
};
