import React, { useState, useEffect } from 'react';
import { PERSONAS } from '../constants';
import { Disc, Wand2, Loader2, LayoutList, Eye, Code, Languages, Sparkles, Mic2, Music } from 'lucide-react';
import { Language } from '../types';

interface RapControlsProps {
  onGenerate: (topic: string, personaId: string, structure: string, language: Language) => void;
  isLoading: boolean;
  isDrawer?: boolean;
  onOpenStyleGenerator?: () => void;
  customStyle?: string | null;
}

const STRUCTURES = [
  { id: 'standard', name: 'רגיל', desc: 'פתיחה, בית, פזמון, בית, פזמון, סיום' },
  { id: 'extended', name: 'מורחב', desc: 'פתיחה, בית, פזמון, בית, פזמון, גשר, פזמון, סיום' },
  { id: 'freestyle', name: 'פריסטייל', desc: '3 בתים רצופים, סיום' },
  { id: 'short', name: 'קצר', desc: 'בית, פזמון, סיום' },
];

const LANGUAGES: { id: Language; name: string; flag: string }[] = [
  { id: 'hebrew', name: 'עברית', flag: '🇮🇱' },
  { id: 'english', name: 'אנגלית', flag: '🇺🇸' },
  { id: 'russian', name: 'רוסית', flag: '🇷🇺' },
];

export const RapControls: React.FC<RapControlsProps> = ({ 
  onGenerate, 
  isLoading, 
  isDrawer = false,
  onOpenStyleGenerator,
  customStyle
}) => {
  const [topic, setTopic] = useState('');
  const [selectedPersonaId, setSelectedPersonaId] = useState(PERSONAS[0].id);
  const [selectedStructure, setSelectedStructure] = useState(STRUCTURES[0].id);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('hebrew');
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onGenerate(topic, selectedPersonaId, selectedStructure, selectedLanguage);
  };

  const containerClass = isDrawer 
    ? "bg-transparent h-full" 
    : "bg-holy-dark border border-holy-gray p-4 md:p-6 rounded-2xl shadow-xl relative overflow-hidden";

  const getPreviewPrompt = () => {
    const persona = PERSONAS.find(p => p.id === selectedPersonaId);
    let languageInstruction = '';
    
    switch (selectedLanguage) {
      case 'english':
        languageInstruction = 'Language: English (MUST be in English).';
        break;
      case 'russian':
        languageInstruction = 'Language: Russian (MUST be in Russian).';
        break;
      case 'hebrew':
      default:
        languageInstruction = 'Language: Hebrew (MUST be in Hebrew).\n    IMPORTANT: All Hebrew text MUST include Nikud (vocalization) for correct pronunciation.';
        break;
    }

    return `
    Task: Create a full, inspiring rap song.
    Topic: ${topic || '[נושא השיר]'}
    Style/Vibe: ${persona?.stylePrompt || ''}
    ${languageInstruction}
    
    Structure: ${STRUCTURES.find(s => s.id === selectedStructure)?.desc}
    `;
  };

  const getImagePrompt = () => {
    const persona = PERSONAS.find(p => p.id === selectedPersonaId);
    return `
    A high-quality artistic album cover for a Jewish Rap song.
    Theme: ${topic || '[נושא השיר]'}.
    Style: ${persona?.name} aesthetic.
    Vibe: Holy, spiritual, mystical, yet urban and gritty.
    Colors: Gold, Blue, Black, Fire.
    Elements: Hebrew letters abstractly, urban Jerusalem streets, or mystical skies.
    IMPORTANT: Do NOT include any text, letters, or words in the image. Purely visual art.
    High resolution, 4k.
    `;
  };

  return (
    <div className={containerClass}>
      {!isDrawer && (
        <>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-holy-gold to-holy-blue"></div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white font-rubik">
            <Disc className="w-6 h-6 text-holy-gold animate-spin-slow" />
            הגדרות השיר
          </h2>
        </>
      )}

      <form onSubmit={handleSubmit} className={`h-full ${isDrawer ? 'flex flex-col lg:flex-row gap-4 md:gap-8' : 'space-y-6'}`}>
        
        {/* Right Column (Settings) */}
        <div className={`${isDrawer ? 'w-full lg:w-1/3 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2' : 'space-y-6'}`}>
            <div>
            <label className="block text-sm font-rubik font-bold text-gray-400 mb-2">
                נושא השיר
            </label>
            <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="דוגמה: אמונה, שמחה, התמודדות, תפילה..."
                className="w-full bg-holy-black border border-holy-gray rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-holy-gold focus:ring-1 focus:ring-holy-gold transition-all font-rubik text-right resize-y min-h-[120px] text-base"
                maxLength={3333}
                dir="rtl"
            />
            </div>

            <div>
              <label className="block text-sm font-rubik font-bold text-gray-400 mb-3">
                שפת השיר
              </label>
              <div className="flex gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setSelectedLanguage(lang.id)}
                    className={`flex-1 min-h-[44px] py-2 px-3 rounded-lg border transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 ${
                      selectedLanguage === lang.id
                        ? 'border-holy-gold bg-holy-gold/10 text-white'
                        : 'border-holy-gray hover:border-gray-500 bg-holy-black text-gray-400'
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className="font-bold text-sm">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
            <label className="block text-sm font-rubik font-bold text-gray-400 mb-3">
                בחר מבנה
            </label>
            <div className="grid grid-cols-1 gap-2">
                {STRUCTURES.map((struct) => (
                <button
                    key={struct.id}
                    type="button"
                    onClick={() => setSelectedStructure(struct.id)}
                    className={`text-right p-4 rounded-lg border transition-all duration-200 flex items-center justify-between min-h-[44px] active:scale-95 ${
                    selectedStructure === struct.id
                        ? 'border-holy-gold bg-holy-gold/10 text-white'
                        : 'border-holy-gray hover:border-gray-500 bg-holy-black text-gray-400'
                    }`}
                >
                    <div className="flex items-center gap-3">
                        <LayoutList className={`w-4 h-4 ${selectedStructure === struct.id ? 'text-holy-gold' : 'text-gray-600'}`} />
                        <div>
                            <div className="font-bold text-sm">{struct.name}</div>
                            <div className="text-xs opacity-70">{struct.desc}</div>
                        </div>
                    </div>
                    {selectedStructure === struct.id && <div className="w-2 h-2 rounded-full bg-holy-gold"></div>}
                </button>
                ))}
            </div>
            </div>

            <button
            type="submit"
            disabled={isLoading || !topic.trim()}
            className="w-full bg-holy-gold text-black font-black text-lg py-4 rounded-xl hover:bg-yellow-400 hover:scale-[1.02] active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group shadow-[0_0_15px_rgba(212,175,55,0.1)] lg:sticky lg:bottom-0 z-10 mt-4 md:mt-0 min-h-[44px]"
            >
            {isLoading ? (
                <>
                <Loader2 className="w-5 h-5 animate-spin" />
                כותב שיר...
                </>
            ) : (
                <>
                <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                כתוב שיר
                </>
            )}
            </button>
        </div>

        {/* Left Column (Display/Visuals) */}
        <div className={`${isDrawer ? 'w-full lg:w-2/3 flex flex-col gap-6 overflow-y-auto custom-scrollbar pl-2 border-r border-holy-gray/30 pr-6' : 'space-y-6'}`}>
            <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-rubik font-bold text-gray-400">
                  בחר סגנון
              </label>
              {onOpenStyleGenerator && (
                <button
                  type="button"
                  onClick={onOpenStyleGenerator}
                  className="text-xs font-bold text-holy-gold hover:text-white transition-colors flex items-center gap-1 bg-holy-gold/10 px-2 py-1 rounded border border-holy-gold/20"
                >
                  <Sparkles className="w-3 h-3" />
                  מחולל סטייל אישי
                </button>
              )}
            </div>

            {customStyle && (
              <div className="mb-4 bg-holy-gold/5 border border-holy-gold/20 p-3 rounded-lg text-xs text-holy-gold/90 italic">
                <div className="font-bold mb-1 flex items-center gap-1">
                  <Music className="w-3 h-3" />
                  סטייל מותאם אישית פעיל:
                </div>
                {customStyle}
              </div>
            )}

            <div className={`grid gap-3 ${isDrawer ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {PERSONAS.map((persona) => (
                <button
                    key={persona.id}
                    type="button"
                    onClick={() => setSelectedPersonaId(persona.id)}
                    className={`text-right p-4 rounded-xl border transition-all duration-200 group relative overflow-hidden h-full flex flex-col justify-between min-h-[44px] active:scale-95 ${
                    selectedPersonaId === persona.id
                        ? `border-${persona.color} bg-holy-gray/80 ring-1 ring-${persona.color}`
                        : 'border-holy-gray hover:border-gray-500 bg-holy-black'
                    }`}
                >
                    <div className={`absolute top-0 right-0 w-1 h-full bg-${persona.color} ${selectedPersonaId === persona.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'} transition-opacity`}></div>
                    <div className="pr-3 w-full">
                    <div className={`font-bold text-sm ${selectedPersonaId === persona.id ? 'text-white' : 'text-gray-300'}`}>
                        {persona.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {persona.description}
                    </div>
                    </div>
                </button>
                ))}
            </div>
            </div>

            {/* Preview Section - Always visible in drawer mode, toggle in normal mode */}
            <div className={`border-t border-holy-gray pt-4 ${isDrawer ? 'flex-1 flex flex-col' : ''}`}>
                {!isDrawer && (
                    <button
                        type="button"
                        onClick={() => setShowPreview(!showPreview)}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-holy-gold transition-colors w-full justify-end mb-4"
                    >
                        <span>{showPreview ? 'הסתר תצוגה מקדימה' : 'הצג פרומפט ל-API'}</span>
                        <Code className="w-4 h-4" />
                    </button>
                )}
                
                {(showPreview || isDrawer) && (
                    <div className={`space-y-4 animate-fade-in text-left ${isDrawer ? 'grid grid-cols-1 md:grid-cols-2 gap-4 space-y-0 h-full' : ''}`} dir="ltr">
                        <div className="bg-black/50 p-3 rounded-lg border border-holy-gray/50 flex flex-col h-full overflow-hidden">
                            <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase flex items-center gap-2 shrink-0">
                                <Wand2 className="w-3 h-3" /> Lyrics Prompt Preview
                            </h4>
                            <pre className="text-[10px] text-green-400 whitespace-pre-wrap font-mono overflow-y-auto custom-scrollbar flex-1">
                                {getPreviewPrompt()}
                            </pre>
                        </div>
                        <div className="bg-black/50 p-3 rounded-lg border border-holy-gray/50 flex flex-col h-full overflow-hidden">
                            <h4 className="text-xs font-bold text-gray-500 mb-2 uppercase flex items-center gap-2 shrink-0">
                                <Eye className="w-3 h-3" /> Image Prompt Preview
                            </h4>
                            <pre className="text-[10px] text-blue-400 whitespace-pre-wrap font-mono overflow-y-auto custom-scrollbar flex-1">
                                {getImagePrompt()}
                            </pre>
                        </div>
                    </div>
                )}
            </div>
        </div>

      </form>
    </div>
  );
};
