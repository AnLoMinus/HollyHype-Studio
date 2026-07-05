import React, { useState } from 'react';
import { Scroll, Zap, Star, Users, Music, Video, Trophy, Mic, ShieldCheck, Rocket, Target, Heart, Flame, Headphones, Layout } from 'lucide-react';
import { LEVELS } from '../constants';

export const InfoSections: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'manifesto' | 'goals' | 'process' | 'levels' | 'credits'>('manifesto');

  const songExample = {
    verse1: [
      "אני קם בבוקר, מודה על הנשמה",
      "פותח את העיניים, רואה את החכמה",
      "בכל פרח, בכל עלה, בכל טיפה של ים",
      "מרגיש את האור שלך, בורא עולם"
    ],
    chorus: [
      "זה הניגון של הלב, שלא מפסיק לנגן",
      "גם בחושך הכי גדול, אתה עלי מגן",
      "שיר חדש עולה, פורץ את הגבולות",
      "הופך את הכאב, לאלפי התחלות"
    ],
    verse2: [
      "לפעמים הדרך קשה, מלאה במכשולים",
      "אבל אני יודע, אלה רק תרגילים",
      "לחזק את השריר, של האמונה בלב",
      "להפוך את הקושי, למשהו שאוהב"
    ]
  };

  const tabs = [
    { id: 'manifesto', label: 'מניפסט', icon: <Scroll className="w-4 h-4" /> },
    { id: 'goals', label: 'מטרות ועקרונות', icon: <Target className="w-4 h-4" /> },
    { id: 'process', label: 'תהליך היצירה', icon: <Zap className="w-4 h-4" /> },
    { id: 'levels', label: 'שלבי התפתחות', icon: <Trophy className="w-4 h-4" /> },
    { id: 'credits', label: 'אודות וקרדיטים', icon: <Heart className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-8 md:space-y-12 mt-10 md:mt-20 text-right font-rubik mb-10 md:mb-20">
      
      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center gap-1 md:gap-2 mb-6 md:mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-1 md:gap-2 px-3 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-holy-gold text-black shadow-lg shadow-holy-gold/20 scale-105' 
                : 'bg-holy-dark text-gray-400 border border-holy-gray hover:border-holy-gold/50'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'manifesto' && (
          <section id="project-manifesto" className="relative animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="absolute -left-20 top-20 w-72 h-72 bg-holy-blue/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                    יצירת ראפ של <span className="text-holy-gold">קדושה</span>
                </h2>
                <h3 className="text-xl text-holy-blue-light font-bold mb-4">להפוך את המילים לתפילה 🔥</h3>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                    ראפ הוא כלי ביטוי עוצמתי. המקצב, החריזה והזרימה מאפשרים לגעת בלבבות.
                    אנחנו כאן כדי לקחת את הכלי הזה ולהשתמש בו לקדושה.
                    <br />
                    <strong className="text-white">מוזיקה יהודית חדשה</strong> שמדברת בשפה של הדור, אבל עם מסרים של הנצח.
                </p>
            </div>

            <div className="bg-holy-gold/10 border border-holy-gold/30 rounded-3xl p-6 md:p-10 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-holy-gold/5 animate-pulse-slow"></div>
                <h3 className="text-3xl font-bold text-white mb-8 flex justify-center items-center gap-2 relative z-10">
                    <Rocket className="text-holy-gold" />
                    מתחילים ליצור!
                </h3>
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 relative z-10">
                    {[
                        "1. בחרו נושא", "2. בחרו סגנון", "3. לחצו על 'כתוב שיר'", "4. קבלו השראה"
                    ].map((step, i) => (
                        <div key={i} className="bg-black/60 px-6 py-3 rounded-full text-holy-gold font-bold border border-holy-gold/20 backdrop-blur-sm">
                            {step}
                        </div>
                    ))}
                </div>
                <p className="mt-8 text-xl font-bold text-white relative z-10">
                    🔥 העולם מחכה לשיר שלכם! 🔥
                </p>
            </div>
          </section>
        )}

        {activeTab === 'goals' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid md:grid-cols-2 gap-12 items-stretch mb-12">
                {/* Goals */}
                <div className="bg-holy-dark border border-holy-gray p-8 rounded-3xl relative overflow-hidden flex flex-col">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-holy-gold/10 rounded-bl-full"></div>
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <Target className="text-holy-gold" />
                        מטרת הפרויקט
                    </h3>
                    <ul className="space-y-4 text-gray-300 flex-1">
                        {[
                            "יצירת מרחב לביטוי אישי אמוני",
                            "חיבור בין עולם הראפ לעולם התורה",
                            "פיתוח כישרונות כתיבה והלחנה",
                            "הפצת אור ושמחה דרך המוזיקה"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <span className="text-holy-gold mt-1 shrink-0">✔️</span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Guidelines */}
                <div className="bg-holy-dark border border-holy-gray p-8 rounded-3xl relative overflow-hidden flex flex-col">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-holy-blue/10 rounded-bl-full"></div>
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <ShieldCheck className="text-holy-blue-light" />
                        עקרונות היצירה
                    </h3>
                    <ul className="space-y-4 text-gray-300 flex-1">
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 mt-1 shrink-0">✅</span>
                            <span><strong>מילים נקיות</strong> – שפה שמכבדת את המאזין ואת היוצר</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 mt-1 shrink-0">✅</span>
                            <span><strong>מסר חיובי</strong> – לחזק, לעודד, לשמח</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 mt-1 shrink-0">✅</span>
                            <span>כנות ואותנטיות – לכתוב מהלב</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-green-500 mt-1 shrink-0">✅</span>
                            <span>מקצועיות ואיכות ללא פשרות</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-b from-holy-dark to-black p-6 rounded-2xl border-t-4 border-holy-blue">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Video className="w-5 h-5 text-holy-blue-light" /> כלים ליוצרים
                    </h3>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li>📀 ביטים מקוריים לשימוש חופשי</li>
                        <li>📹 מדריכים לכתיבה והקלטה</li>
                        <li>🎟️ סדנאות אמן עם יוצרים מובילים</li>
                    </ul>
                </div>
                <div className="bg-gradient-to-b from-holy-dark to-black p-6 rounded-2xl border-t-4 border-holy-gold">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5 text-holy-gold" /> הקהילה שלנו
                    </h3>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li>🎤 שיתופי פעולה בין יוצרים</li>
                        <li>🏆 אתגרי כתיבה שבועיים</li>
                        <li>💿 יצירת אלבומי אוסף קהילתיים</li>
                    </ul>
                </div>
                <div className="bg-gradient-to-b from-holy-dark to-black p-6 rounded-2xl border-t-4 border-green-500">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Heart className="w-5 h-5 text-green-500" /> השפעה
                    </h3>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li>📌 מוזיקה שבונה ומחזקת</li>
                        <li>📌 אלטרנטיבה איכותית לנוער</li>
                        <li>📌 קידוש השם דרך האומנות</li>
                    </ul>
                </div>
            </div>
          </section>
        )}

        {activeTab === 'process' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-3xl font-display font-bold text-white mb-10 text-center flex items-center justify-center gap-3">
                <Mic className="text-holy-gold" />
                תהליך היצירה
            </h3>
            <div className="grid md:grid-cols-4 gap-4 mb-12">
                {[
                    { title: "1. השראה", desc: "בחירת נושא, לימוד, התבוננות פנימית.", icon: "💡" },
                    { title: "2. כתיבה", desc: "חריזה, משקל, בניית בתים ופזמון.", icon: "✍️" },
                    { title: "3. ביצוע", desc: "אימון על הזרימה (Flow) והגשה.", icon: "🎙️" },
                    { title: "4. הפצה", desc: "שיתוף היצירה והפצת האור.", icon: "✨" },
                ].map((stage, i) => (
                    <div key={i} className="bg-holy-black border border-holy-gray p-6 rounded-2xl hover:border-holy-gold transition-colors text-center group">
                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{stage.icon}</div>
                        <h4 className="text-xl font-bold text-white mb-2">{stage.title}</h4>
                        <p className="text-gray-400 text-sm">{stage.desc}</p>
                    </div>
                ))}
            </div>

            <div className="bg-gradient-to-br from-holy-dark to-black p-8 rounded-3xl border border-holy-gray">
                <h2 className="text-2xl font-bold text-center text-white mb-8">🔥 דוגמה לשיר: אמונה פשוטה 🔥</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-holy-black/50 border border-holy-gray p-6 rounded-2xl">
                        <h3 className="text-gray-400 font-bold text-lg mb-4 flex items-center gap-2">
                            <Mic className="w-4 h-4" /> בית 1
                        </h3>
                        <div className="space-y-2 text-gray-300 font-rubik">
                            {songExample.verse1.map((line, i) => <p key={i}>{line}</p>)}
                        </div>
                    </div>
                    
                    <div className="bg-holy-gold/10 border border-holy-gold/30 p-6 rounded-2xl transform md:-translate-y-4 shadow-xl">
                        <h3 className="text-holy-gold font-bold text-lg mb-4 flex items-center gap-2">
                            <Flame className="w-4 h-4" /> פזמון
                        </h3>
                        <div className="space-y-2 text-yellow-100 font-rubik font-bold">
                            {songExample.chorus.map((line, i) => <p key={i}>{line}</p>)}
                        </div>
                    </div>

                    <div className="bg-holy-black/50 border border-holy-gray p-6 rounded-2xl">
                        <h3 className="text-gray-400 font-bold text-lg mb-4 flex items-center gap-2">
                            <Mic className="w-4 h-4" /> בית 2
                        </h3>
                        <div className="space-y-2 text-gray-300 font-rubik">
                            {songExample.verse2.map((line, i) => <p key={i}>{line}</p>)}
                        </div>
                    </div>
                </div>
            </div>
          </section>
        )}

        {activeTab === 'levels' && (
          <section id="levels" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-display font-bold text-white mb-8 flex items-center gap-3">
                <span className="text-holy-gold">🎯</span>
                שלבי התפתחות
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {LEVELS.map((lvl) => (
                    <div key={lvl.level} className="bg-holy-dark border border-holy-gray p-6 rounded-2xl hover:bg-holy-gray transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                            <span className="bg-holy-black text-holy-gold text-xs font-bold px-3 py-1 rounded-full border border-holy-gold/30">
                                שלב {lvl.level}
                            </span>
                            {lvl.level > 4 && <Star className="w-4 h-4 text-holy-blue-light" />}
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-holy-gold transition-colors">{lvl.title}</h3>
                        <p className="text-sm text-gray-400">{lvl.desc}</p>
                    </div>
                ))}
            </div>
          </section>
        )}

        {activeTab === 'credits' && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-4xl mx-auto bg-holy-dark border border-holy-gray rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-holy-gold/5 rounded-bl-full"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-holy-blue/5 rounded-tr-full"></div>
              
              <div className="text-center mb-10">
                <div className="w-24 h-24 bg-holy-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-holy-gold/50">
                  <span className="text-4xl">👑</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">לאון יעקובוב (AnLoMinus)</h2>
                <p className="text-holy-gold font-bold">מפתח ויוצר המערכת</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-holy-gray pb-2">פרטי קשר</h3>
                  <div className="space-y-4">
                    <a 
                      href="https://wa.me/972543285967" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-gray-300 hover:text-green-500 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center group-hover:bg-green-500/20">
                        <span className="text-xl">📱</span>
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-500">WhatsApp</p>
                        <p className="font-mono">054-328-5967</p>
                      </div>
                    </a>
                    
                    <a 
                      href="mailto:GlobalElite8200@gmail.com" 
                      className="flex items-center gap-3 text-gray-300 hover:text-holy-blue-light transition-colors group"
                    >
                      <div className="w-10 h-10 bg-holy-blue/10 rounded-lg flex items-center justify-center group-hover:bg-holy-blue/20">
                        <span className="text-xl">📧</span>
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="font-mono">GlobalElite8200@gmail.com</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-holy-gray pb-2">רשתות חברתיות</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'LinkedIn', url: 'https://www.linkedin.com/in/anlominus/', icon: '🔗' },
                      { name: 'GitHub', url: 'https://github.com/Anlominus', icon: '💻' },
                      { name: 'Facebook', url: 'https://www.facebook.com/AnlominusX', icon: '👥' },
                      { name: 'CodePen', url: 'https://codepen.io/Anlominus', icon: '🎨' },
                    ].map((link) => (
                      <a 
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 bg-holy-black border border-holy-gray rounded-xl hover:border-holy-gold transition-all hover:scale-105"
                      >
                        <span>{link.icon}</span>
                        <span className="text-sm font-bold text-gray-300">{link.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-holy-gray text-center">
                <p className="text-gray-400 text-sm leading-relaxed">
                  מערכת HollyRap נבנתה מתוך רצון לחבר בין עולמות - בין הטכנולוגיה המתקדמת ביותר לבין הרוחניות היהודית העמוקה.
                  <br />
                  תודה לכל מי שלוקח חלק במסע הזה להפצת אור בעולם.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Footer substitute */}
      <footer className="border-t border-holy-gray pt-8 pb-4 text-center text-gray-500 text-sm">
        <p>© 2024 🎤 HollyRap - כל הזכויות שמורות ✨</p>
        <p className="mt-2">נבנה בסיעתא דשמיא</p>
      </footer>
    </div>
  );
};
