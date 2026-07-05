import React, { useState } from 'react';
import { Modal } from './Modal';
import { Music, Check, Sparkles, Wand2, Copy, Save, Trash2, List } from 'lucide-react';
import { toast } from 'sonner';
import { generateCustomStyle } from '../services/geminiService';
import { CustomStyle } from '../types';

const INSTRUMENT_CATEGORIES = [
  {
    name: 'מיתרים (Strings)',
    instruments: ['🎸 Acoustic Guitar', '🎸 Electric Guitar', '🎸 Bass Guitar', '🎻 Violin', '🎻 Cello', '🎻 Viola', '🎻 Double Bass', '🪕 Oud', '🪕 Banjo', '🪕 Mandolin', '🪕 Sitar', '🪕 Harp']
  },
  {
    name: 'קלידים (Keys)',
    instruments: ['🎹 Grand Piano', '🎹 Upright Piano', '🎹 Electric Piano', '🎹 Synthesizer', '🎹 Hammond Organ', '🎹 Accordion', '🎹 Harpsichord']
  },
  {
    name: 'כלי נשיפה (Wind & Brass)',
    instruments: ['🎷 Saxophone', '🎺 Trumpet', '🎺 Trombone', '🪈 Flute', '🪈 Clarinet', '🪈 Oboe', '🪈 Piccolo', '🪈 Recorder', '🪈 Harmonica', '🪈 Duduk']
  },
  {
    name: 'כלי הקשה (Percussion)',
    instruments: ['🥁 Drum Kit', '🥁 Snare', '🥁 Kick', '🪘 Congas', '🪘 Bongos', '🪘 Darbuka', '🪘 Djembe', '🪘 Cajon', '🪘 Tabla', '🔔 Tambourine', '🪘 Shakers', '🔔 Cowbell', '🔔 Triangle', '🔔 Marimba', '🔔 Vibraphone']
  },
  {
    name: 'אלקטרוני (Electronic)',
    instruments: ['🎛️ Sub Bass', '🎛️ 808 Bass', '🎛️ Drum Machine', '🎛️ Sampler', '🎛️ Vocoder', '🎛️ Arpeggiator', '🎛️ Synth Pad', '🎛️ Synth Lead']
  }
];

const BASE_STYLES = [
  'Old School', 'Trap', 'Lo-Fi', 'Orchestral', 'Middle Eastern', 'Jazz-Hop', 'Drill', 'Boom Bap', 'Cloud Rap', 'Gospel Rap', 'Techno-Trap', 'Glitch Rave', 'Reggaeton', 'Afrobeat', 'R&B', 'Pop Rap', 'Acoustic', 'Cinematic'
];

interface StyleGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyStyle: (style: string) => void;
  onSaveStyle?: (name: string, prompt: string) => Promise<void>;
  savedStyles?: CustomStyle[];
}

export const StyleGeneratorModal: React.FC<StyleGeneratorModalProps> = ({ isOpen, onClose, onApplyStyle, onSaveStyle, savedStyles = [] }) => {
  const [selectedBaseStyle, setSelectedBaseStyle] = useState(BASE_STYLES[0]);
  const [selectedInstruments, setSelectedInstruments] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDescription, setGeneratedDescription] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [styleName, setStyleName] = useState('');
  const [showSaved, setShowSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const toggleInstrument = (inst: string) => {
    setSelectedInstruments(prev => 
      prev.includes(inst) ? prev.filter(i => i !== inst) : [...prev, inst]
    );
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const description = await generateCustomStyle(selectedBaseStyle, selectedInstruments);
      setGeneratedDescription(description);
      setIsCopied(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedDescription);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSave = async () => {
    if (onSaveStyle && styleName && generatedDescription) {
      setIsSaving(true);
      try {
        await onSaveStyle(styleName, generatedDescription);
        setStyleName('');
      } catch (err) {
        console.error('Failed to save style:', err);
        toast.error('שגיאה בשמירת הסטייל.');
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="מחולל סטיילים מותאם אישית" fullScreen={true}>
      <div className="space-y-8 rtl-text h-full flex flex-col pr-2">
        
        <div className="flex justify-center gap-4 mb-4 shrink-0">
          <button 
            onClick={() => setShowSaved(false)}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${!showSaved ? 'bg-holy-gold text-black' : 'bg-holy-dark text-gray-400 border border-holy-gray'}`}
          >
            מחולל חדש
          </button>
          <button 
            onClick={() => setShowSaved(true)}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${showSaved ? 'bg-holy-gold text-black' : 'bg-holy-dark text-gray-400 border border-holy-gray'}`}
          >
            סטיילים שמורים ({savedStyles.length})
          </button>
        </div>

        {!showSaved ? (
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-8 pb-8">
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Music className="w-4 h-4 text-holy-gold" />
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">בחר סגנון בסיס</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {BASE_STYLES.map(style => (
                  <button
                    key={style}
                    onClick={() => setSelectedBaseStyle(style)}
                    className={`p-4 rounded-xl border transition-all text-sm font-medium min-h-[44px] active:scale-95 ${
                      selectedBaseStyle === style 
                        ? 'border-holy-gold bg-holy-gold/10 text-holy-gold shadow-[0_0_15px_rgba(212,175,55,0.2)]' 
                        : 'border-holy-gray bg-holy-dark text-gray-400 hover:border-white/30'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-holy-blue" />
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">בחר כלי נגינה (תיבות סימון)</h3>
              </div>
              
              <div className="space-y-6">
                {INSTRUMENT_CATEGORIES.map(category => (
                  <div key={category.name} className="bg-holy-dark/50 p-4 rounded-xl border border-holy-gray/50">
                    <h4 className="text-holy-gold font-bold mb-3 text-sm">{category.name}</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {category.instruments.map(inst => (
                        <button
                          key={inst}
                          onClick={() => toggleInstrument(inst)}
                          className={`p-3 rounded-lg border flex items-center justify-between text-xs transition-all min-h-[44px] active:scale-95 ${
                            selectedInstruments.includes(inst)
                              ? 'border-holy-blue bg-holy-blue/10 text-holy-blue'
                              : 'border-holy-gray bg-holy-dark text-gray-500 hover:border-white/20'
                          }`}
                        >
                          <span className="truncate">{inst}</span>
                          <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ml-2 ${
                            selectedInstruments.includes(inst) ? 'bg-holy-blue border-holy-blue' : 'border-gray-600'
                          }`}>
                            {selectedInstruments.includes(inst) && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-4 border-t border-holy-gray">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full py-4 bg-white text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-holy-gold active:scale-95 transition-all disabled:opacity-50 min-h-[56px]"
              >
                {isGenerating ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    חולל תיאור סטייל עשיר
                  </>
                )}
              </button>
            </div>

            {generatedDescription && (
              <div className="p-4 bg-holy-dark border border-holy-gold/30 rounded-xl animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-holy-gold">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">הסטייל שנוצר:</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-[10px] bg-white/5 hover:bg-white/10 px-2 py-1 rounded border border-white/10 transition-colors"
                  >
                    {isCopied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                    {isCopied ? 'הועתק!' : 'העתק סטייל'}
                  </button>
                </div>
                <pre className="text-white text-xs leading-relaxed italic whitespace-pre-wrap font-mono bg-black/30 p-3 rounded border border-white/5 max-h-[200px] overflow-y-auto custom-scrollbar">
                  {generatedDescription}
                </pre>
                
                <div className="mt-4 flex gap-2">
                  <input 
                    type="text"
                    value={styleName}
                    onChange={(e) => setStyleName(e.target.value)}
                    placeholder="שם לסטייל..."
                    className="flex-1 bg-black/50 border border-holy-gray rounded-lg px-3 py-2 text-base outline-none focus:border-holy-gold"
                  />
                  <button
                    onClick={handleSave}
                    disabled={!styleName || isSaving}
                    className="bg-holy-gold text-black px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 disabled:opacity-50"
                  >
                    {isSaving ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    {isSaving ? 'שומר...' : 'שמור'}
                  </button>
                </div>

                <button
                  onClick={() => {
                    onApplyStyle(generatedDescription);
                    onClose();
                  }}
                  className="mt-4 w-full py-2 bg-holy-gold/20 text-holy-gold border border-holy-gold/50 rounded-lg text-sm font-bold hover:bg-holy-gold hover:text-black transition-all"
                >
                  החל סטייל זה על השיר
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pb-8">
            {savedStyles.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Music className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>עדיין לא שמרת סטיילים</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedStyles.map((style) => (
                  <div key={style.id} className="bg-holy-dark border border-holy-gray p-4 rounded-xl hover:border-holy-gold transition-all group flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-white">{style.name}</h4>
                      <button 
                        onClick={() => {
                          onApplyStyle(style.prompt);
                          onClose();
                        }}
                        className="text-xs bg-holy-gold text-black px-3 py-1 rounded-full font-bold hover:bg-yellow-500 transition-colors"
                      >
                        השתמש
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-3 italic flex-1">{style.prompt}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
