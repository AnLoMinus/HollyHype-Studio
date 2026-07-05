import React, { useState } from 'react';
import { Modal } from './Modal';
import { Trash2, Calendar, SortAsc, SortDesc, Clock } from 'lucide-react';
import { Song } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  songs: Song[];
  onLoadSong: (song: Song) => void;
  onDeleteSong: (songId: string) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, songs, onLoadSong, onDeleteSong }) => {
  const [sortBy, setSortBy] = useState<'date' | 'deadline'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sortedSongs = [...songs].sort((a, b) => {
    if (sortBy === 'date') {
      const dateA = a.createdAt?.seconds || 0;
      const dateB = b.createdAt?.seconds || 0;
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    } else {
      const dateA = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
      const dateB = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    }
  });

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('he-IL');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="היסטוריית שירים">
      <div className="space-y-4 rtl-text">
        <div className="flex items-center justify-between mb-4 bg-holy-dark/50 p-2 rounded-lg border border-holy-gray">
          <div className="flex gap-2">
            <button 
              onClick={() => setSortBy('date')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${sortBy === 'date' ? 'bg-holy-gold text-black' : 'text-gray-400 hover:text-white'}`}
            >
              לפי תאריך יצירה
            </button>
            <button 
              onClick={() => setSortBy('deadline')}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${sortBy === 'deadline' ? 'bg-holy-gold text-black' : 'text-gray-400 hover:text-white'}`}
            >
              לפי דדליין
            </button>
          </div>
          <button 
            onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
            className="p-1 text-holy-gold hover:bg-white/5 rounded"
          >
            {sortOrder === 'desc' ? <SortDesc className="w-4 h-4" /> : <SortAsc className="w-4 h-4" />}
          </button>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
          {sortedSongs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Clock className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>אין שירים בהיסטוריה</p>
            </div>
          ) : (
            sortedSongs.map(song => (
              <div key={song.id} className="flex items-center justify-between p-4 bg-holy-dark rounded-xl border border-holy-gray hover:border-holy-gold/50 transition-all group">
                <div className="flex items-center gap-4">
                  {song.albumArtUrl && <img src={song.albumArtUrl} alt={song.title} className="w-12 h-12 rounded-lg object-cover border border-white/10" />}
                  <div className="flex flex-col">
                    <span className="font-bold text-white group-hover:text-holy-gold transition-colors">{song.title}</span>
                    {song.dueDate && (
                      <div className="flex items-center gap-1 text-[10px] text-holy-blue mt-1">
                        <Calendar className="w-3 h-3" />
                        <span>דדליין: {formatDate(song.dueDate)}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      onLoadSong(song);
                      onClose();
                    }} 
                    className="px-4 py-1.5 bg-holy-gold text-black rounded-full text-xs font-bold hover:bg-yellow-500 transition-all shadow-lg shadow-holy-gold/10"
                  >
                    טען
                  </button>
                  <button 
                    onClick={() => onDeleteSong(song.id!)} 
                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
};
