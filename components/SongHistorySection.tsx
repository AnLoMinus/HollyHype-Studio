import React from 'react';
import { Clock, ExternalLink, User } from 'lucide-react';
import { Song } from '../types';
import { User as FirebaseUser } from 'firebase/auth';

interface SongHistorySectionProps {
  songs: Song[];
  onLoadSong: (song: Song) => void;
  currentUser: FirebaseUser | null;
}

export const SongHistorySection: React.FC<SongHistorySectionProps> = ({ songs, onLoadSong, currentUser }) => {
  if (!currentUser) return null;

  const sortedSongs = [...songs].sort((a, b) => {
    const dateA = a.createdAt?.seconds || 0;
    const dateB = b.createdAt?.seconds || 0;
    return dateB - dateA;
  });

  return (
    <section className="mt-10 md:mt-16 mb-10 md:mb-20 rtl-text">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4 md:mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-holy-gold/10 rounded-lg">
            <Clock className="w-6 h-6 text-holy-gold" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">היסטוריית יצירה</h2>
            <p className="text-sm text-gray-400">כל השירים שכתבת בעבר</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 bg-holy-dark/50 px-4 py-2 rounded-full border border-holy-gray w-full md:w-auto justify-between md:justify-start">
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-white">{currentUser.displayName || 'משתמש'}</span>
            <span className="text-[10px] text-gray-500">יוצר השירים</span>
          </div>
          {currentUser.photoURL ? (
            <img src={currentUser.photoURL} alt="" className="w-8 h-8 rounded-full border border-holy-gold/30" />
          ) : (
            <div className="w-8 h-8 rounded-full bg-holy-gray flex items-center justify-center">
              <User className="w-4 h-4 text-gray-400" />
            </div>
          )}
        </div>
      </div>

      {sortedSongs.length === 0 ? (
        <div className="bg-holy-dark/30 border border-dashed border-holy-gray rounded-2xl py-16 text-center">
          <p className="text-gray-500">עדיין לא שמרת שירים. צור שיר ושמור אותו כדי לראות אותו כאן!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedSongs.slice(0, 6).map((song) => (
            <div 
              key={song.id} 
              className="group bg-holy-dark border border-holy-gray rounded-2xl overflow-hidden hover:border-holy-gold/50 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden">
                {song.albumArtUrl ? (
                  <img 
                    src={song.albumArtUrl} 
                    alt={song.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-holy-black flex items-center justify-center">
                    <Clock className="w-12 h-12 text-gray-800" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button 
                    onClick={() => onLoadSong(song)}
                    className="w-full py-2 bg-holy-gold text-black font-bold rounded-lg flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform"
                  >
                    <ExternalLink className="w-4 h-4" />
                    פתח שיר
                  </button>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-white mb-1 truncate">{song.title}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[10px] text-gray-500">
                    {song.createdAt?.seconds ? new Date(song.createdAt.seconds * 1000).toLocaleDateString('he-IL') : 'לאחרונה'}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 bg-white/5 rounded text-holy-gold border border-holy-gold/20 uppercase tracking-widest">
                    {song.style || 'Rap'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {sortedSongs.length > 6 && (
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 italic">יש לך עוד {sortedSongs.length - 6} שירים בהיסטוריה המלאה</p>
        </div>
      )}
    </section>
  );
};
