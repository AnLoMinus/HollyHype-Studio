import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, limit, getDocs, Timestamp } from 'firebase/firestore';
import { X, Users, MessageSquare, Clock, Shield } from 'lucide-react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const [users, setUsers] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'users' | 'logs'>('users');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const usersSnap = await getDocs(query(collection(db, 'users'), orderBy('lastLogin', 'desc'), limit(50)));
      setUsers(usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      const logsSnap = await getDocs(query(collection(db, 'promptLogs'), orderBy('createdAt', 'desc'), limit(100)));
      setLogs(logsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) {
      console.error("Error fetching admin data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm rtl-text">
      <div className="bg-holy-dark border border-holy-gray w-full max-w-5xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-holy-gray flex justify-between items-center bg-holy-black/50">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-holy-gold" />
            <h2 className="text-2xl font-display font-bold text-white">לוח בקרה מנהל</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="flex border-b border-holy-gray bg-holy-black/30">
          <button 
            onClick={() => setActiveTab('users')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium transition-all ${activeTab === 'users' ? 'text-holy-gold border-b-2 border-holy-gold bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <Users className="w-4 h-4" />
            משתמשים ({users.length})
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium transition-all ${activeTab === 'logs' ? 'text-holy-gold border-b-2 border-holy-gold bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
          >
            <MessageSquare className="w-4 h-4" />
            היסטוריית שאלות ({logs.length})
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-holy-black/20">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-holy-gold"></div>
            </div>
          ) : activeTab === 'users' ? (
            <div className="grid gap-4">
              {users.map(u => (
                <div key={u.id} className="bg-holy-dark/50 border border-holy-gray p-4 rounded-xl flex items-center justify-between hover:border-holy-gold/30 transition-all">
                  <div className="flex items-center gap-4">
                    {u.photoURL ? (
                      <img src={u.photoURL} alt="" className="w-12 h-12 rounded-full border border-holy-gray" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-holy-gray flex items-center justify-center text-xl font-bold">
                        {u.displayName?.[0] || u.email?.[0]}
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        {u.displayName || 'משתמש ללא שם'}
                        {u.role === 'admin' && <span className="text-[10px] bg-holy-gold/20 text-holy-gold px-2 py-0.5 rounded-full uppercase tracking-wider">מנהל</span>}
                      </div>
                      <div className="text-sm text-gray-400">{u.email}</div>
                    </div>
                  </div>
                  <div className="text-right text-xs text-gray-500">
                    <div className="flex items-center gap-1 justify-end mb-1">
                      <Clock className="w-3 h-3" />
                      התחברות אחרונה:
                    </div>
                    {u.lastLogin?.toDate ? u.lastLogin.toDate().toLocaleString('he-IL') : 'לא ידוע'}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {logs.map(l => (
                <div key={l.id} className="bg-holy-dark/50 border border-holy-gray p-4 rounded-xl hover:border-holy-gold/30 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-holy-gold/10 flex items-center justify-center text-holy-gold text-xs font-bold">
                        {l.email?.[0] || '?'}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{l.email || 'אנונימי'}</div>
                        <div className="text-[10px] text-gray-500">{l.createdAt?.toDate ? l.createdAt.toDate().toLocaleString('he-IL') : 'לא ידוע'}</div>
                      </div>
                    </div>
                    <div className="text-[10px] bg-white/5 text-gray-400 px-2 py-1 rounded border border-white/10 uppercase">
                      {l.language} | {l.personaId}
                    </div>
                  </div>
                  <div className="text-gray-200 bg-holy-black/40 p-3 rounded-lg border border-white/5 text-sm leading-relaxed">
                    <span className="text-holy-gold font-bold ml-2">נושא:</span>
                    {l.topic}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
