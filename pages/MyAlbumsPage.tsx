import React, { useState } from 'react';
import { Song, Album, LyricBlock } from '../types';
import { Music, Edit2, Trash2, ExternalLink, Calendar, Save, X, Check, Play, Plus, FolderPlus, Folder, ChevronRight, Image as ImageIcon, SortAsc, SortDesc } from 'lucide-react';
import { doc, updateDoc, deleteDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface MyAlbumsProps {
  uid: string;
  songs: Song[];
  albums: Album[];
  onRefresh: () => void;
  onClose: () => void;
}

type Tab = 'songs' | 'albums';

export const MyAlbumsPage: React.FC<MyAlbumsProps> = ({ uid, songs, albums, onRefresh, onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab>('songs');
  const [editingSongId, setEditingSongId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editSunoUrl, setEditSunoUrl] = useState('');
  const [editAlbumId, setEditAlbumId] = useState<string | undefined>('');
  const [isSaving, setIsSaving] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [deleteAlbumId, setDeleteAlbumId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'deadline'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Album Creation State
  const [showCreateAlbum, setShowCreateAlbum] = useState(false);
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [newAlbumDesc, setNewAlbumDesc] = useState('');
  const [newAlbumArt, setNewAlbumArt] = useState('');

  // Album Editing State
  const [editingAlbumId, setEditingAlbumId] = useState<string | null>(null);

  const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
    console.error(`Firestore Error (${operationType} on ${path}):`, error);
  };

  const handleEdit = (song: Song) => {
    setEditingSongId(song.id || null);
    setEditTitle(song.title);
    setEditSunoUrl(song.sunoUrl || '');
    setEditAlbumId(song.albumId || '');
  };

  const handleSaveEdit = async (songId: string) => {
    setIsSaving(true);
    const path = `songs/${songId}`;
    try {
      const songRef = doc(db, 'songs', songId);
      await updateDoc(songRef, {
        title: editTitle,
        sunoUrl: editSunoUrl,
        albumId: editAlbumId || null
      });
      setEditingSongId(null);
      onRefresh();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (songId: string) => {
    const path = `songs/${songId}`;
    try {
      await deleteDoc(doc(db, 'songs', songId));
      setDeleteConfirmId(null);
      onRefresh();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleCreateAlbum = async () => {
    if (!newAlbumTitle) return;
    setIsSaving(true);
    try {
      await addDoc(collection(db, 'albums'), {
        uid,
        title: newAlbumTitle,
        description: newAlbumDesc,
        artUrl: newAlbumArt || null,
        createdAt: serverTimestamp()
      });
      setShowCreateAlbum(false);
      setNewAlbumTitle('');
      setNewAlbumDesc('');
      setNewAlbumArt('');
      onRefresh();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'albums');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAlbum = async (albumId: string) => {
    try {
      await deleteDoc(doc(db, 'albums', albumId));
      // Also clear albumId from songs in this album
      const songsToUpdate = songs.filter(s => s.albumId === albumId);
      for (const song of songsToUpdate) {
        if (song.id) {
          await updateDoc(doc(db, 'songs', song.id), { albumId: null });
        }
      }
      setDeleteAlbumId(null);
      onRefresh();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `albums/${albumId}`);
    }
  };

  const getLyricsPreview = (lyrics: any) => {
    try {
      const lyricsArray = Array.isArray(lyrics) 
        ? lyrics 
        : (typeof lyrics === 'string' ? JSON.parse(lyrics) : []);
      
      if (!Array.isArray(lyricsArray)) return '';
      
      return lyricsArray.map((b: any) => b.content).join('\n').slice(0, 150);
    } catch (e) {
      return '';
    }
  };

  const getAlbumName = (albumId?: string) => {
    if (!albumId) return 'ללא אלבום';
    const album = albums.find(a => a.id === albumId);
    return album ? album.title : 'אלבום לא נמצא';
  };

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

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-6xl h-[90vh] bg-holy-black border border-holy-gray rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="p-6 border-b border-holy-gray flex flex-col gap-6 bg-holy-black/95 sticky top-0 z-10">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-holy-gold/10 rounded-lg">
                <Music className="w-6 h-6 text-holy-gold" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white font-rubik">האלבומים שלי</h2>
                <p className="text-xs text-gray-500 font-mono">ניהול יצירות - לאון יעקובוב</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowCreateAlbum(true)}
                className="flex items-center gap-2 px-4 py-2 bg-holy-gold/10 border border-holy-gold/30 rounded-full text-holy-gold hover:bg-holy-gold/20 transition-all text-sm font-bold"
              >
                <FolderPlus className="w-4 h-4" />
                אלבום חדש
              </button>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Tabs & Sorting */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex gap-4 border-b border-white/5">
              <button 
                onClick={() => setActiveTab('songs')}
                className={`pb-3 px-4 text-sm font-bold transition-all relative ${activeTab === 'songs' ? 'text-holy-gold' : 'text-gray-500 hover:text-gray-300'}`}
              >
                שירים ({songs.length})
                {activeTab === 'songs' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-holy-gold"></div>}
              </button>
              <button 
                onClick={() => setActiveTab('albums')}
                className={`pb-3 px-4 text-sm font-bold transition-all relative ${activeTab === 'albums' ? 'text-holy-gold' : 'text-gray-500 hover:text-gray-300'}`}
              >
                אלבומים ({albums.length})
                {activeTab === 'albums' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-holy-gold"></div>}
              </button>
            </div>

            {activeTab === 'songs' && (
              <div className="flex items-center gap-3 bg-holy-dark/50 p-1.5 rounded-xl border border-holy-gray">
                <div className="flex gap-1">
                  <button 
                    onClick={() => setSortBy('date')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${sortBy === 'date' ? 'bg-holy-gold text-black' : 'text-gray-400 hover:text-white'}`}
                  >
                    תאריך יצירה
                  </button>
                  <button 
                    onClick={() => setSortBy('deadline')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${sortBy === 'deadline' ? 'bg-holy-gold text-black' : 'text-gray-400 hover:text-white'}`}
                  >
                    דדליין
                  </button>
                </div>
                <div className="w-px h-4 bg-holy-gray"></div>
                <button 
                  onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                  className="p-1 text-holy-gold hover:bg-white/5 rounded-lg transition-colors"
                >
                  {sortOrder === 'desc' ? <SortDesc className="w-4 h-4" /> : <SortAsc className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {activeTab === 'songs' ? (
            songs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-600 gap-4">
                <Music className="w-16 h-16 opacity-20" />
                <p className="text-xl font-rubik">עדיין אין לך שירים שמורים</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedSongs.map((song) => (
                  <div key={song.id} className="bg-holy-dark border border-holy-gray rounded-2xl overflow-hidden group hover:border-holy-gold/50 transition-all duration-300 flex flex-col">
                    {/* Album Art */}
                    <div className="aspect-square relative overflow-hidden">
                      {song.albumArtUrl ? (
                        <img 
                          src={song.albumArtUrl} 
                          alt={song.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full bg-holy-black flex items-center justify-center">
                          <Music className="w-12 h-12 text-gray-800" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <div className="flex gap-2 w-full">
                          {song.sunoUrl && (
                            <a 
                              href={song.sunoUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex-1 bg-holy-gold text-black py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 hover:bg-yellow-400 transition-colors"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              נגן בסונו
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-4 flex-1 flex flex-col gap-3">
                      {editingSongId === song.id ? (
                        <div className="space-y-3">
                          <input 
                            type="text" 
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="w-full bg-holy-black border border-holy-gold/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                            placeholder="כותרת השיר"
                          />
                          <input 
                            type="text" 
                            value={editSunoUrl}
                            onChange={(e) => setEditSunoUrl(e.target.value)}
                            className="w-full bg-holy-black border border-holy-gold/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                            placeholder="לינק לסונו (Suno URL)"
                          />
                          <select 
                            value={editAlbumId}
                            onChange={(e) => setEditAlbumId(e.target.value)}
                            className="w-full bg-holy-black border border-holy-gold/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                          >
                            <option value="">ללא אלבום</option>
                            {albums.map(album => (
                              <option key={album.id} value={album.id}>{album.title}</option>
                            ))}
                          </select>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleSaveEdit(song.id!)}
                              disabled={isSaving}
                              className="flex-1 bg-holy-gold text-black py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1"
                            >
                              <Check className="w-3 h-3" />
                              שמור
                            </button>
                            <button 
                              onClick={() => setEditingSongId(null)}
                              className="flex-1 bg-white/10 text-white py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1"
                            >
                              <X className="w-3 h-3" />
                              ביטול
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold text-white font-rubik line-clamp-1">{song.title}</h3>
                              <div className="flex items-center gap-1 text-[10px] text-holy-gold/70 font-mono mt-0.5">
                                <Folder className="w-2.5 h-2.5" />
                                {getAlbumName(song.albumId)}
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <button 
                                onClick={() => handleEdit(song)}
                                className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-holy-gold transition-colors"
                                title="ערוך"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button 
                                onClick={() => setDeleteConfirmId(song.id!)}
                                className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                                title="מחק"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                              <Calendar className="w-3 h-3" />
                              {song.createdAt?.toDate ? song.createdAt.toDate().toLocaleDateString('he-IL') : 'תאריך לא ידוע'}
                            </div>
                            {song.dueDate && (
                              <div className="flex items-center gap-1.5 text-[10px] text-holy-blue font-mono font-bold">
                                <Calendar className="w-3 h-3" />
                                דדליין: {new Date(song.dueDate).toLocaleDateString('he-IL')}
                              </div>
                            )}
                          </div>

                          {song.sunoUrl && (
                            <div className="flex items-center gap-2 text-[10px] text-holy-gold font-mono truncate">
                              <ExternalLink className="w-3 h-3" />
                              <a href={song.sunoUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                Suno Link
                              </a>
                            </div>
                          )}

                          <div className="mt-2 p-2 bg-holy-black/50 rounded-lg border border-white/5">
                            <p className="text-[10px] text-gray-400 line-clamp-3 leading-relaxed">
                              {getLyricsPreview(song.lyrics)}...
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            albums.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-600 gap-4">
                <Folder className="w-16 h-16 opacity-20" />
                <p className="text-xl font-rubik">עדיין אין לך אלבומים</p>
                <button 
                  onClick={() => setShowCreateAlbum(true)}
                  className="px-6 py-2 bg-holy-gold text-black rounded-full font-bold hover:bg-yellow-400 transition-colors"
                >
                  צור אלבום ראשון
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {albums.map((album) => {
                  const albumSongs = songs.filter(s => s.albumId === album.id);
                  return (
                    <div key={album.id} className="bg-holy-dark border border-holy-gray rounded-2xl overflow-hidden group hover:border-holy-gold/50 transition-all duration-300 flex flex-col">
                      <div className="aspect-video relative overflow-hidden bg-holy-black">
                        {album.artUrl ? (
                          <img 
                            src={album.artUrl} 
                            alt={album.title} 
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Folder className="w-12 h-12 text-gray-800" />
                          </div>
                        )}
                        <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-black/90 to-transparent">
                          <h3 className="text-xl font-bold text-white font-rubik">{album.title}</h3>
                          <p className="text-xs text-gray-400 line-clamp-1">{album.description || 'אין תיאור'}</p>
                        </div>
                        <div className="absolute top-4 right-4 flex gap-2">
                           <button 
                            onClick={() => setDeleteAlbumId(album.id!)}
                            className="p-2 bg-black/50 hover:bg-red-500/80 rounded-full text-white transition-all backdrop-blur-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="p-4 flex flex-col gap-2">
                        <div className="flex justify-between items-center text-xs text-gray-500 font-mono">
                          <span>{albumSongs.length} שירים</span>
                          <span>{album.createdAt?.toDate ? album.createdAt.toDate().toLocaleDateString('he-IL') : ''}</span>
                        </div>
                        <div className="mt-2 space-y-1">
                          {albumSongs.slice(0, 3).map(song => (
                            <div key={song.id} className="flex items-center gap-2 text-[10px] text-gray-400">
                              <Music className="w-2.5 h-2.5 text-holy-gold/50" />
                              <span className="truncate">{song.title}</span>
                            </div>
                          ))}
                          {albumSongs.length > 3 && (
                            <div className="text-[9px] text-gray-600 italic">+{albumSongs.length - 3} שירים נוספים...</div>
                          )}
                        </div>
                        <button 
                          onClick={() => {
                            setActiveTab('songs');
                            // We could add filtering here if we had a filter state
                          }}
                          className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-gray-300 transition-colors flex items-center justify-center gap-2"
                        >
                          צפה בשירים
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          )}
        </div>

        {/* Create Album Modal */}
        {showCreateAlbum && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowCreateAlbum(false)}></div>
            <div className="relative bg-holy-dark border border-holy-gray p-6 rounded-3xl max-w-md w-full shadow-2xl animate-in fade-in zoom-in duration-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white font-rubik">יצירת אלבום חדש</h3>
                <button onClick={() => setShowCreateAlbum(false)} className="text-gray-500 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 mr-1">שם האלבום</label>
                  <input 
                    type="text" 
                    value={newAlbumTitle}
                    onChange={(e) => setNewAlbumTitle(e.target.value)}
                    className="w-full bg-holy-black border border-holy-gray rounded-xl px-4 py-3 text-white focus:border-holy-gold outline-none transition-all"
                    placeholder="למשל: הלהיטים של 2024"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 mr-1">תיאור (אופציונלי)</label>
                  <textarea 
                    value={newAlbumDesc}
                    onChange={(e) => setNewAlbumDesc(e.target.value)}
                    className="w-full bg-holy-black border border-holy-gray rounded-xl px-4 py-3 text-white focus:border-holy-gold outline-none transition-all h-24 resize-none"
                    placeholder="ספר קצת על האלבום..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 mr-1">לינק לתמונה (אופציונלי)</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={newAlbumArt}
                      onChange={(e) => setNewAlbumArt(e.target.value)}
                      className="w-full bg-holy-black border border-holy-gray rounded-xl px-4 py-3 pl-12 text-white focus:border-holy-gold outline-none transition-all"
                      placeholder="URL של תמונת האלבום"
                    />
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
                  </div>
                </div>

                <button 
                  onClick={handleCreateAlbum}
                  disabled={!newAlbumTitle || isSaving}
                  className="w-full bg-holy-gold text-black py-4 rounded-xl font-bold hover:bg-yellow-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4 flex items-center justify-center gap-2"
                >
                  {isSaving ? 'יוצר...' : 'צור אלבום'}
                  <Check className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Custom Delete Confirmation Modal (Song) */}
        {deleteConfirmId && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteConfirmId(null)}></div>
            <div className="relative bg-holy-dark border border-holy-gray p-6 rounded-2xl max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
              <h3 className="text-xl font-bold text-white mb-4 font-rubik">מחיקת יצירה</h3>
              <p className="text-gray-400 text-sm mb-6">האם אתה בטוח שברצונך למחוק את היצירה הזו? פעולה זו אינה ניתנת לביטול.</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => handleDelete(deleteConfirmId)}
                  className="flex-1 bg-red-500 text-white py-2 rounded-lg font-bold hover:bg-red-600 transition-colors"
                >
                  מחק
                </button>
                <button 
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 bg-white/10 text-white py-2 rounded-lg font-bold hover:bg-white/20 transition-colors"
                >
                  ביטול
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Custom Delete Confirmation Modal (Album) */}
        {deleteAlbumId && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteAlbumId(null)}></div>
            <div className="relative bg-holy-dark border border-holy-gray p-6 rounded-2xl max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
              <h3 className="text-xl font-bold text-white mb-4 font-rubik">מחיקת אלבום</h3>
              <p className="text-gray-400 text-sm mb-6">האם אתה בטוח שברצונך למחוק את האלבום הזה? השירים שבתוכו לא יימחקו אך הם לא יהיו משויכים יותר לאלבום זה.</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => handleDeleteAlbum(deleteAlbumId)}
                  className="flex-1 bg-red-500 text-white py-2 rounded-lg font-bold hover:bg-red-600 transition-colors"
                >
                  מחק
                </button>
                <button 
                  onClick={() => setDeleteAlbumId(null)}
                  className="flex-1 bg-white/10 text-white py-2 rounded-lg font-bold hover:bg-white/20 transition-colors"
                >
                  ביטול
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
