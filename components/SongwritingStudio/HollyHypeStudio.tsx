import React, { useState } from 'react';
import { Music, Save, Play, Sparkles, Wind, Brain, Leaf, Heart, X, SpellCheck, Type, ListMusic, Eye, Activity } from 'lucide-react';
import { toast } from 'sonner';
import { generateHollyHypeLyrics, applyNikud, suggestRhymes, analyzeHollyHypeLyrics } from '../../services/geminiService';

export function HollyHypeStudio({ onClose, onUseLyrics }: { onClose: () => void, onUseLyrics?: (lyrics: string) => void }) {
  const [topic, setTopic] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [vibe, setVibe] = useState('פוקוס עמוק');
  const [length, setLength] = useState('בינוני');
  const [depth, setDepth] = useState('חיבור עמוק');
  const [style, setStyle] = useState('שירה מדוברת');
  const [bpm, setBpm] = useState('80 BPM - רגוע');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isNikudLoading, setIsNikudLoading] = useState(false);
  const [autoNikud, setAutoNikud] = useState(false);
  const [analysis, setAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleGenerate = async () => {
    if (!topic) {
      toast.error('נא להזין נושא להשראה');
      return;
    }
    
    setIsGenerating(true);
    setAnalysis('');
    
    try {
      const generated = await generateHollyHypeLyrics(topic, vibe, length, depth, style + ' - ' + bpm, autoNikud);
      setLyrics(generated);
      toast.success('נוצרה חוויית תודעה חדשה!');
    } catch (error) {
      toast.error('שגיאה ביצירת התוכן. נסה שוב.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAnalyze = async () => {
    if (!lyrics) {
      toast.error('יש לכתוב טקסט קודם');
      return;
    }
    setIsAnalyzing(true);
    try {
      const result = await analyzeHollyHypeLyrics(lyrics);
      setAnalysis(result);
    } catch (error) {
      toast.error('שגיאה בניתוח הטקסט.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApplyNikud = async () => {
    if (!lyrics) return;
    setIsNikudLoading(true);
    try {
      const nikudText = await applyNikud(lyrics);
      setLyrics(nikudText);
      toast.success('הטקסט נוקד בהצלחה!');
    } catch (error) {
      toast.error('שגיאה בניקוד הטקסט.');
    } finally {
      setIsNikudLoading(false);
    }
  };

  const handleRhymeSuggest = async () => {
    if (!lyrics) {
      toast.error('יש לכתוב טקסט קודם');
      return;
    }
    const toastId = toast.loading('מחפש חרוזים מעוררי השראה...');
    try {
      const suggestions = await suggestRhymes(lyrics);
      toast.dismiss(toastId);
      toast(suggestions, {
        icon: <ListMusic className="w-4 h-4 text-pink-400" />,
        duration: 8000
      });
    } catch (error) {
      toast.dismiss(toastId);
      toast.error('שגיאה במציאת חרוזים.');
    }
  };

  const handleSave = () => {
    if (onUseLyrics && lyrics) {
      onUseLyrics(lyrics);
      toast.success('היצירה נטענה למערכת הראשית!');
      onClose();
    } else {
      toast.success('היצירה נשמרה ביומן המסע שלך!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0a0a16] p-6 overflow-y-auto text-white" dir="rtl">
      <div className="max-w-5xl w-full mx-auto space-y-8 relative">
        <button 
          onClick={onClose}
          className="absolute top-0 left-0 p-2 text-purple-400 hover:text-white hover:bg-purple-900/30 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        
        {/* Header */}
        <header className="border-b border-purple-900/50 pb-6 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-purple-400 to-pink-500 flex items-center gap-3">
              <Leaf className="w-8 h-8 text-emerald-400" />
              HollyHype Studio
            </h1>
            <p className="text-purple-200/70 mt-2 font-light">
              סטודיו תודעתי ליצירת מסעות, מנטרות ושירים - חיבור בין עולם המקצוע לחקר המודעות.
            </p>
          </div>
          
          <button 
            onClick={handleSave}
            disabled={!lyrics}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600/80 to-emerald-600/80 hover:from-purple-500 hover:to-emerald-500 text-white rounded-full font-bold shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed border border-purple-500/30"
          >
            <Sparkles className="w-5 h-5" />
            השתמש ביצירה בסטודיו
          </button>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-2 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-[#131124] rounded-xl p-1 border border-purple-900/50">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="מה נושא המסע שלך היום? (למשל: 'הארה מתוך נתונים')"
                  className="w-full bg-transparent px-4 py-3 text-xl text-white placeholder-purple-300/30 focus:outline-none transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-mono text-emerald-400/80 uppercase tracking-wider flex items-center justify-between px-1">
                <span className="flex items-center gap-2"><Wind className="w-4 h-4"/> הקנבס התודעתי</span>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-purple-300">
                    <input 
                      type="checkbox" 
                      checked={autoNikud} 
                      onChange={(e) => setAutoNikud(e.target.checked)}
                      className="accent-purple-500 rounded bg-purple-900/30"
                    />
                    <span>ניקוד אוטומטי (AI)</span>
                  </label>
                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="text-xs px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-full hover:bg-purple-500/40 flex items-center gap-2 transition-colors border border-purple-500/30"
                  >
                    <Sparkles className="w-3 h-3" />
                    {isGenerating ? 'מתחבר לתדר...' : 'צור חוויה בעזרת AI'}
                  </button>
                </div>
              </label>
              
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600/30 to-purple-600/30 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                <textarea
                  value={lyrics}
                  onChange={(e) => setLyrics(e.target.value)}
                  placeholder="כאן תיווצר החוויה או השיר שלך..."
                  className="relative w-full h-[500px] bg-[#131124]/90 border border-purple-900/50 rounded-xl px-6 py-6 text-lg text-emerald-50 placeholder-purple-300/20 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all resize-none leading-relaxed font-light shadow-inner"
                  dir="auto"
                />
                
                {/* Actions Bar inside textarea */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-70 hover:opacity-100 transition-opacity">
                  <div className="flex gap-2">
                    <button 
                      onClick={handleApplyNikud}
                      disabled={isNikudLoading || !lyrics}
                      className="px-3 py-1.5 bg-[#0a0a16]/80 text-purple-300 text-xs rounded-lg border border-purple-900/50 hover:bg-purple-900/30 flex items-center gap-1 transition-colors disabled:opacity-50"
                    >
                      <SpellCheck className="w-3 h-3" />
                      {isNikudLoading ? 'מנקד...' : 'הוסף ניקוד (AI)'}
                    </button>
                    <button 
                      onClick={handleRhymeSuggest}
                      disabled={!lyrics}
                      className="px-3 py-1.5 bg-[#0a0a16]/80 text-emerald-300 text-xs rounded-lg border border-emerald-900/50 hover:bg-emerald-900/30 flex items-center gap-1 transition-colors disabled:opacity-50"
                    >
                      <ListMusic className="w-3 h-3" />
                      הצע חרוזים
                    </button>
                    <button 
                      onClick={handleAnalyze}
                      disabled={isAnalyzing || !lyrics}
                      className="px-3 py-1.5 bg-[#0a0a16]/80 text-pink-300 text-xs rounded-lg border border-pink-900/50 hover:bg-pink-900/30 flex items-center gap-1 transition-colors disabled:opacity-50"
                    >
                      <Eye className="w-3 h-3" />
                      {isAnalyzing ? 'מנתח...' : 'ניתוח תודעתי'}
                    </button>
                  </div>
                  <div className="text-xs text-purple-400 flex items-center gap-1">
                    <Type className="w-3 h-3" />
                    {lyrics.length} תווים
                  </div>
                </div>
              </div>
              
              {analysis && (
                <div className="mt-4 p-5 bg-pink-900/10 border border-pink-900/30 rounded-xl">
                  <h4 className="text-pink-400 font-bold flex items-center gap-2 mb-2 text-sm">
                    <Eye className="w-4 h-4" />
                    פיענוח תודעתי
                  </h4>
                  <p className="text-purple-200/80 text-sm leading-relaxed whitespace-pre-wrap">{analysis}</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar / Tools */}
          <div className="space-y-6">
            <div className="bg-[#131124] border border-purple-900/40 p-6 rounded-2xl space-y-6 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
              
              <div className="space-y-4">
                <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                  <Heart className="w-5 h-5 text-pink-400" />
                  תדר האווירה
                </h3>
                
                <div className="grid grid-cols-2 gap-2">
                  {['פוקוס עמוק', 'השראה פתוחה', 'שלוות נתונים', 'מסע גילוי'].map((v) => (
                    <button
                      key={v}
                      onClick={() => setVibe(v)}
                      className={`w-full text-right px-3 py-2 text-sm rounded-xl border transition-all ${
                        vibe === v 
                          ? 'bg-purple-500/20 border-purple-500/50 text-emerald-300 shadow-[0_0_10px_rgba(167,139,250,0.2)]' 
                          : 'bg-black/20 border-transparent text-purple-200/60 hover:bg-white/5 hover:text-purple-200'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                  <Activity className="w-5 h-5 text-purple-400" />
                  קצב הלב (BPM)
                </h3>
                <select 
                  value={bpm}
                  onChange={(e) => setBpm(e.target.value)}
                  className="w-full bg-black/40 border border-purple-900/50 rounded-xl px-4 py-3 text-purple-200 focus:outline-none focus:border-purple-500/80 transition-colors"
                >
                  <option value="60 BPM - מדיטטיבי ואיטי">60 BPM - מדיטטיבי ואיטי</option>
                  <option value="80 BPM - רגוע">80 BPM - רגוע ונינוח (Lofi)</option>
                  <option value="100 BPM - עירני ופתוח">100 BPM - עירני ופתוח (Boombap)</option>
                  <option value="120 BPM - מרים ומניע">120 BPM - מרים ומניע (House)</option>
                  <option value="140 BPM - טראנס אקסטטי">140 BPM - טראנס אקסטטי (Trap/Psy)</option>
                </select>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                  <Wind className="w-5 h-5 text-emerald-400" />
                  אורך המסע
                </h3>
                <div className="flex bg-black/20 p-1 rounded-xl border border-purple-900/30">
                  {['קצר', 'בינוני', 'ארוך'].map((l) => (
                    <button
                      key={l}
                      onClick={() => setLength(l)}
                      className={`flex-1 py-1.5 text-sm rounded-lg transition-all ${
                        length === l
                          ? 'bg-purple-600/50 text-white shadow-md'
                          : 'text-purple-200/60 hover:text-purple-200'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                  <Brain className="w-5 h-5 text-purple-400" />
                  עומק תודעתי
                </h3>
                <select 
                  value={depth}
                  onChange={(e) => setDepth(e.target.value)}
                  className="w-full bg-black/40 border border-purple-900/50 rounded-xl px-4 py-3 text-purple-200 focus:outline-none focus:border-purple-500/80 transition-colors"
                >
                  <option value="מודעות בסיסית">מודעות בסיסית (למתחילים)</option>
                  <option value="חיבור עמוק">חיבור עמוק (מומלץ)</option>
                  <option value="התעלות תודעתית">התעלות תודעתית (מתקדם)</option>
                </select>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-bold text-white flex items-center gap-2 text-lg">
                  <Music className="w-5 h-5 text-pink-400" />
                  סגנון הגשה
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {['ראפ תודעתי', 'שירה מדוברת', 'מנטרה קצבית', 'טקסט חופשי'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStyle(s)}
                      className={`w-full text-right px-3 py-2 text-sm rounded-xl border transition-all ${
                        style === s 
                          ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.2)]' 
                          : 'bg-black/20 border-transparent text-purple-200/60 hover:bg-white/5 hover:text-purple-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#131124] border border-emerald-900/30 p-6 rounded-2xl space-y-4 shadow-lg">
              <h3 className="font-bold text-emerald-400 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                טיפים לחקר המודעות
              </h3>
              <ul className="text-sm text-purple-200/70 space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-1">✧</span>
                  <span className="leading-relaxed">שלב מונחים טכניים מהמקצוע שלך כדי לתת משמעות רוחנית ליומיום.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-1">✧</span>
                  <span className="leading-relaxed">שמור על קצב נשימה - חלק את הטקסט למרווחים המאפשרים הפסקה.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-1">✧</span>
                  <span className="leading-relaxed">השתמש בדימויים של טבע, התרחבות, וגילוי אמת פנימית.</span>
                </li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
