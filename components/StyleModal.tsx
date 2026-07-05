import React, { useState } from 'react';
import { X, Sparkles, Wand2, Copy, Check } from 'lucide-react';
import { generateStyleFromLyrics } from '../services/styleService';

interface StyleModalProps {
  isOpen: boolean;
  onClose: () => void;
  lyrics: string;
}

export const StyleModal: React.FC<StyleModalProps> = ({ isOpen, onClose, lyrics }) => {
  const [style, setStyle] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const generatedStyle = await generateStyleFromLyrics(lyrics);
      setStyle(generatedStyle);
    } catch (error) {
      console.error("Error generating style:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (style) {
      navigator.clipboard.writeText(style);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm rtl-text">
      <div className="bg-holy-black border border-holy-gray rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl">
        <div className="p-6 border-b border-holy-gray flex justify-between items-center">
          <h2 className="text-xl font-bold text-white font-rubik flex items-center gap-2">
            <Sparkles className="text-holy-gold" />
            מחולל סטיילים לסונו
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X /></button>
        </div>
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
          {!style && (
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full bg-holy-gold text-black font-bold py-3 rounded-xl hover:bg-yellow-400 transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
              ) : (
                <Wand2 className="w-5 h-5" />
              )}
              {isLoading ? 'מייצר סטייל...' : 'צור ערכת סטיילים'}
            </button>
          )}
          {style && (
            <div className="p-4 bg-holy-dark border border-holy-gold/30 rounded-xl animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-holy-gold">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">הסטייל שנוצר:</span>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-[10px] bg-white/5 hover:bg-white/10 px-2 py-1 rounded border border-white/10 transition-colors text-white"
                >
                  {isCopied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                  {isCopied ? 'הועתק!' : 'העתק סטייל'}
                </button>
              </div>
              <pre className="text-white text-xs leading-relaxed italic whitespace-pre-wrap font-mono bg-black/30 p-3 rounded border border-white/5 max-h-[400px] overflow-y-auto custom-scrollbar text-left" dir="ltr">
                {style}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
