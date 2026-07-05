import React from 'react';
import { Image as ImageIcon, Download, RefreshCw } from 'lucide-react';

interface AlbumArtProps {
  imageUrl: string | null;
  isLoading: boolean;
  topic?: string;
  onRegenerate?: () => void;
}

export const AlbumArt: React.FC<AlbumArtProps> = ({ imageUrl, isLoading, topic, onRegenerate }) => {
  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `hollyrap-${topic?.replace(/\s+/g, '-').toLowerCase() || 'cover'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (isLoading) {
    return (
      <div className="aspect-square w-full bg-holy-dark border border-holy-gray rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-holy-gold/10 to-holy-blue/10 animate-pulse"></div>
        <div className="relative z-10 flex flex-col items-center text-center p-4">
            <div className="w-12 h-12 border-4 border-t-holy-gold border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin mb-4"></div>
            <span className="font-bold text-sm text-holy-gold">מייצר עטיפה...</span>
        </div>
      </div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="aspect-square w-full bg-holy-dark border border-dashed border-holy-gray rounded-2xl flex flex-col items-center justify-center p-6 text-center">
        <ImageIcon className="w-12 h-12 text-gray-700 mb-3" />
        <span className="text-gray-600 text-sm font-rubik">העטיפה תופיע כאן</span>
      </div>
    );
  }

  return (
    <div className="relative group aspect-square w-full rounded-2xl overflow-hidden border border-holy-gray shadow-2xl">
      <img 
        src={imageUrl} 
        alt="Album Cover" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
        <button 
          onClick={handleDownload}
          className="bg-white text-black px-4 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-holy-gold active:scale-95 transition-all min-h-[44px]"
        >
          <Download className="w-4 h-4" />
          שמור עטיפה
        </button>

        {onRegenerate && (
          <button 
            onClick={onRegenerate}
            className="bg-holy-gold text-black px-4 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-yellow-400 active:scale-95 transition-all min-h-[44px]"
          >
            <RefreshCw className="w-4 h-4" />
            ייצר מחדש
          </button>
        )}
      </div>
      
      {/* Kosher Sticker Mockup */}
      <div className="absolute bottom-4 right-4 bg-white/90 px-2 py-1 rounded-sm border-2 border-black rotate-[-2deg]">
         <div className="text-[10px] font-black leading-none text-center text-black">KOSHER</div>
         <div className="text-[8px] font-black leading-none text-center text-black">CONTENT</div>
      </div>
    </div>
  );
};
