import React, { useState } from 'react';
import { Modal } from './Modal';
import { Save, Calendar, Folder } from 'lucide-react';
import { Album } from '../types';

interface SaveSongModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string, albumId: string, dueDate: string) => void;
  initialTitle: string;
  albums: Album[];
}

export const SaveSongModal: React.FC<SaveSongModalProps> = ({ isOpen, onClose, onSave, initialTitle, albums }) => {
  const [title, setTitle] = useState(initialTitle);
  const [albumId, setAlbumId] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSave = () => {
    onSave(title, albumId, dueDate);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="שמירת שיר">
      <div className="space-y-6 text-right">
        <div>
          <label className="block text-sm font-bold text-gray-400 mb-2">כותרת השיר</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-holy-black border border-holy-gray rounded-xl px-4 py-3 text-white focus:border-holy-gold outline-none transition-colors"
            placeholder="הכנס כותרת..."
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-400 mb-2 flex items-center justify-end gap-2">
            <Folder className="w-4 h-4 text-holy-gold" />
            בחר אלבום (אופציונלי)
          </label>
          <select
            value={albumId}
            onChange={(e) => setAlbumId(e.target.value)}
            className="w-full bg-holy-black border border-holy-gray rounded-xl px-4 py-3 text-white focus:border-holy-gold outline-none transition-colors"
          >
            <option value="">ללא אלבום</option>
            {albums.map((album) => (
              <option key={album.id} value={album.id}>{album.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-400 mb-2 flex items-center justify-end gap-2">
            <Calendar className="w-4 h-4 text-holy-gold" />
            תאריך יעד (דדליין)
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full bg-holy-black border border-holy-gray rounded-xl px-4 py-3 text-white focus:border-holy-gold outline-none transition-colors"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={!title}
          className="w-full bg-holy-gold text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-500 transition-all disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          שמור שיר
        </button>
      </div>
    </Modal>
  );
};
