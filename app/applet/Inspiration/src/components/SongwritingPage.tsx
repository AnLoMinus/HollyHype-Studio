import React, { useState } from 'react';
import { Music, Save, Play, Sparkles } from 'lucide-react';

export function SongwritingPage() {
  const [title, setTitle] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [genre, setGenre] = useState('Hip Hop / Rap');
  
  const handleSave = () => {
    // In a real app this would save to Firebase or local storage
    alert(`השיר "${title}" נשמר בהצלחה! מותאם ל-HollyHype.`);
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 p-6 overflow-y-auto">
      <div className="max-w-4xl w-full mx-auto space-y-8">
        <header className="border-b border-zinc-800 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 flex items-center gap-3">
              <Music className="w-8 h-8 text-purple-500" />
              סטודיו לכתיבת שירים - HollyHype
            </h1>
            <p className="text-zinc-400 mt-2">
              צור, ערוך ושמור שירים המותאמים לאווירה ולאנרגיה של HollyHype.
            </p>
          </div>
          
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white rounded-full font-bold shadow-lg transition-all transform hover:scale-105"
          >
            <Save className="w-5 h-5" />
            שמור יצירה
          </button>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-mono text-zinc-400 uppercase tracking-wider">שם השיר</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="הכנס את שם השיר כאן..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-mono text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                <span>מילים (Lyrics)</span>
                <button className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  בקש השראה מ-AI
                </button>
              </label>
              <textarea
                value={lyrics}
                onChange={(e) => setLyrics(e.target.value)}
                placeholder="התחל לכתוב את הבית הראשון..."
                className="w-full h-[500px] bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-4 text-lg text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none leading-relaxed"
                dir="auto"
              />
            </div>
          </div>

          {/* Sidebar / Tools */}
          <div className="space-y-6">
            <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Play className="w-5 h-5 text-pink-500" />
                הגדרות מקצב ואווירה
              </h3>
              
              <div className="space-y-2">
                <label className="text-sm text-zinc-400">ז'אנר מרכזי</label>
                <select 
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="Hip Hop / Rap">Hip Hop / Rap</option>
                  <option value="R&B / Soul">R&B / Soul</option>
                  <option value="Pop">Pop</option>
                  <option value="Trap">Trap</option>
                  <option value="Spoken Word">Spoken Word</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-zinc-400">BPM (קצב)</label>
                <div className="flex items-center gap-4">
                  <input type="range" min="60" max="180" defaultValue="120" className="flex-1 accent-purple-500" />
                  <span className="text-mono text-zinc-300 w-8">120</span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-white">טיפים לכתיבה (HollyHype)</h3>
              <ul className="text-sm text-zinc-400 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-0.5">•</span>
                  <span>שמור על זרימה קצבית - השתמש במשפטים קצרים וקליטים.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-0.5">•</span>
                  <span>חרוזים פנימיים מגבירים את האנרגיה של השיר.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-0.5">•</span>
                  <span>בנה פזמון (Hook) חזק שחוזר על עצמו וקל לזכור.</span>
                </li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
