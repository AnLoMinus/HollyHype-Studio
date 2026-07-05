import React, { useState, useEffect } from 'react';
import { X, User, Mail, Shield, Clock, Camera } from 'lucide-react';
import { db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

interface UserSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  uid: string;
}

export const UserSettingsModal: React.FC<UserSettingsModalProps> = ({ isOpen, onClose, uid }) => {
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [displayName, setDisplayName] = useState('');

  useEffect(() => {
    if (isOpen && uid) {
      fetchUserData();
    }
  }, [isOpen, uid]);

  const fetchUserData = async () => {
    setIsLoading(true);
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setUserData(data);
        setDisplayName(data.displayName || '');
      }
    } catch (err) {
      console.error("Error fetching user data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateDoc(doc(db, 'users', uid), {
        displayName: displayName
      });
      onClose();
    } catch (err) {
      console.error("Error saving user data:", err);
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm rtl-text">
      <div className="bg-holy-dark border border-holy-gray w-full max-w-md rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-holy-gray flex justify-between items-center bg-holy-black/50">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-holy-gold" />
            <h2 className="text-xl font-display font-bold text-white">הגדרות משתמש</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-8 space-y-8">
          {isLoading ? (
            <div className="flex items-center justify-center h-48">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-holy-gold"></div>
            </div>
          ) : userData ? (
            <>
              <div className="flex flex-col items-center gap-4">
                <div className="relative group">
                  {userData.photoURL ? (
                    <img src={userData.photoURL} alt="" className="w-24 h-24 rounded-full border-2 border-holy-gold/50 p-1" />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-holy-gray flex items-center justify-center text-4xl font-bold">
                      {userData.displayName?.[0] || userData.email?.[0]}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-holy-gold font-bold text-lg">{userData.displayName || 'משתמש ללא שם'}</div>
                  <div className="text-gray-400 text-sm">{userData.email}</div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">שם תצוגה</label>
                  <input 
                    type="text" 
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-holy-black border border-holy-gray rounded-xl px-4 py-3 text-white focus:border-holy-gold outline-none transition-all"
                    placeholder="הזן שם תצוגה..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-holy-black/40 p-4 rounded-xl border border-holy-gray/30">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                      <Shield className="w-3 h-3" />
                      תפקיד
                    </div>
                    <div className="text-white font-bold capitalize">{userData.role}</div>
                  </div>
                  <div className="bg-holy-black/40 p-4 rounded-xl border border-holy-gray/30">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                      <Clock className="w-3 h-3" />
                      הצטרפות
                    </div>
                    <div className="text-white font-bold text-xs">
                      {userData.createdAt?.toDate ? userData.createdAt.toDate().toLocaleDateString('he-IL') : 'לא ידוע'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full bg-holy-gold text-black font-bold py-4 rounded-xl hover:bg-white transition-all disabled:opacity-50"
                >
                  {isSaving ? 'שומר...' : 'שמור שינויים'}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-400 py-12">לא נמצאו נתוני משתמש</div>
          )}
        </div>
      </div>
    </div>
  );
};
