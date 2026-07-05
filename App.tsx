import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { Header } from './components/Header';
import { RapControls } from './components/RapControls';
import { LyricsCard } from './components/LyricsCard';
import { AlbumArt } from './components/AlbumArt';
import { InfoSections } from './components/InfoSections';
import { HistoryModal } from './components/HistoryModal';
import { generateRapLyrics, generateAlbumCover } from './services/geminiService';
import { RapState, GeneratedRapResponse, Language } from './types';
import { PERSONAS } from './constants';
import { AlertCircle, LogIn, LogOut, Save, History, Settings, Shield } from 'lucide-react';
import { auth, db, googleProvider } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, addDoc, query, where, getDocs, Timestamp, deleteDoc, doc, setDoc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { AdminDashboard } from './components/AdminDashboard';
import { UserSettingsModal } from './components/UserSettingsModal';
import { StyleGeneratorModal } from './components/StyleGeneratorModal';
import { MyAlbumsPage } from './pages/MyAlbumsPage';
import { SaveSongModal } from './components/SaveSongModal';
import { SongHistorySection } from './components/SongHistorySection';
import { TodoViewer } from './components/TodoViewer';
import { AboutModal } from './components/AboutModal';
import { Modal } from './components/Modal';
import { TODO_CONTENT } from './constants';
import { Library, ListTodo, Info, Sparkles } from 'lucide-react';
import { CustomStyle } from './types';
import { HollyHypeStudio } from './components/SongwritingStudio/HollyHypeStudio';

const App: React.FC = () => {
  const [state, setState] = useState<RapState>({
    topic: '',
    personaId: '',
    lyrics: [],
    albumArtUrl: null,
    isLoadingLyrics: false,
    isLoadingArt: false,
    error: null,
  });

  const handleFirestoreError = (error: unknown, operation: string, path: string) => {
    const errInfo = {
      error: error instanceof Error ? error.message : String(error),
      authInfo: {
        userId: auth.currentUser?.uid,
        email: auth.currentUser?.email,
        emailVerified: auth.currentUser?.emailVerified,
      },
      operation,
      path
    };
    console.error('Firestore Error:', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  };

  const [currentTitle, setCurrentTitle] = useState<string>('');
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [savedSongs, setSavedSongs] = useState<any[]>([]);
  const [albums, setAlbums] = useState<any[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isStyleGenOpen, setIsStyleGenOpen] = useState(false);
  const [isMyAlbumsOpen, setIsMyAlbumsOpen] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isTodoOpen, setIsTodoOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isHollyHypeOpen, setIsHollyHypeOpen] = useState(false);
  const [customStyle, setCustomStyle] = useState<string | null>(null);
  const [savedStyles, setSavedStyles] = useState<CustomStyle[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        fetchSavedSongs(currentUser.uid);
        fetchAlbums(currentUser.uid);
        fetchCustomStyles(currentUser.uid);
        await handleUserSync(currentUser);
      } else {
        setSavedSongs([]);
        setAlbums([]);
        setSavedStyles([]);
        setIsAdmin(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleUserSync = async (currentUser: FirebaseUser) => {
    const userRef = doc(db, 'users', currentUser.uid);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      setIsAdmin(userData.role === 'admin');
      await updateDoc(userRef, {
        lastLogin: serverTimestamp(),
        displayName: currentUser.displayName,
        photoURL: currentUser.photoURL
      });
    } else {
      // New user
      const isFirstAdmin = currentUser.email === 'quadcosmos@gmail.com';
      const newUser = {
        uid: currentUser.uid,
        email: currentUser.email,
        displayName: currentUser.displayName,
        photoURL: currentUser.photoURL,
        role: isFirstAdmin ? 'admin' : 'user',
        lastLogin: serverTimestamp(),
        createdAt: serverTimestamp()
      };
      await setDoc(userRef, newUser);
      setIsAdmin(isFirstAdmin);
    }
  };

  const fetchSavedSongs = async (uid: string) => {
    try {
      const q = query(collection(db, 'songs'), where('uid', '==', uid));
      const querySnapshot = await getDocs(q);
      const songs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSavedSongs(songs);
    } catch (err) {
      handleFirestoreError(err, 'list', 'songs');
    }
  };

  const fetchAlbums = async (uid: string) => {
    try {
      const q = query(collection(db, 'albums'), where('uid', '==', uid));
      const querySnapshot = await getDocs(q);
      const albumsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAlbums(albumsList);
    } catch (err) {
      handleFirestoreError(err, 'list', 'albums');
    }
  };

  const fetchCustomStyles = async (uid: string) => {
    try {
      const q = query(collection(db, 'customStyles'), where('uid', '==', uid));
      const querySnapshot = await getDocs(q);
      const stylesList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CustomStyle));
      setSavedStyles(stylesList);
    } catch (err) {
      handleFirestoreError(err, 'list', 'customStyles');
    }
  };

  const compressImage = (base64Str: string, maxWidth = 400, maxHeight = 400): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); // Compress to JPEG with 0.7 quality
      };
      img.onerror = () => resolve(base64Str);
    });
  };

  const handleSaveSong = async (title: string, albumId: string, dueDate: string) => {
    if (!user) return;
    try {
      let finalArtUrl = state.albumArtUrl;
      if (finalArtUrl && finalArtUrl.startsWith('data:')) {
        finalArtUrl = await compressImage(finalArtUrl);
      }

      await addDoc(collection(db, 'songs'), {
        uid: user.uid,
        title: title,
        lyrics: state.lyrics,
        style: state.personaId,
        albumArtUrl: finalArtUrl,
        sunoUrl: '',
        albumId: albumId || '',
        dueDate: dueDate || null,
        createdAt: serverTimestamp()
      });
      await fetchSavedSongs(user.uid);
      setIsMyAlbumsOpen(true);
    } catch (err) {
      handleFirestoreError(err, 'create', 'songs');
    }
  };

  const handleSaveStyle = async (name: string, prompt: string) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'customStyles'), {
        uid: user.uid,
        name,
        prompt,
        createdAt: serverTimestamp()
      });
      await fetchCustomStyles(user.uid);
      toast.success('הסטייל נשמר בהצלחה!');
    } catch (err) {
      handleFirestoreError(err, 'create', 'customStyles');
    }
  };

  const handleDeleteSong = async (songId: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'songs', songId));
      fetchSavedSongs(user.uid);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLoadSong = (song: any) => {
    setCurrentTitle(song.title);
    let parsedLyrics = song.lyrics;
    if (typeof song.lyrics === 'string') {
      try {
        parsedLyrics = JSON.parse(song.lyrics);
      } catch (e) {
        console.error("Error parsing lyrics:", e);
        parsedLyrics = [];
      }
    }
    setState(prev => ({ 
      ...prev, 
      lyrics: parsedLyrics, 
      personaId: song.style,
      albumArtUrl: song.albumArtUrl
    }));
    setIsHistoryOpen(false);
    setIsMyAlbumsOpen(false);
  };

  const handleGenerate = async (topic: string, personaId: string, structure: string, language: Language) => {
    setState(prev => ({ 
      ...prev, 
      topic, 
      personaId, 
      isLoadingLyrics: true, 
      isLoadingArt: true, 
      error: null,
      lyrics: [],
      albumArtUrl: null
    }));
    setCurrentTitle('');

    const persona = PERSONAS.find(p => p.id === personaId);
    if (!persona) return;

    try {
      // Log prompt
      if (user) {
        await addDoc(collection(db, 'promptLogs'), {
          uid: user.uid,
          email: user.email,
          topic,
          personaId,
          language,
          createdAt: serverTimestamp()
        });
      }

      const stylePrompt = customStyle || persona.stylePrompt;
      const rapResponse: GeneratedRapResponse = await generateRapLyrics(topic, stylePrompt, structure, language);
      setCurrentTitle(rapResponse.title);
      setState(prev => ({ 
        ...prev, 
        lyrics: rapResponse.blocks, 
        isLoadingLyrics: false 
      }));
    } catch (err) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isLoadingLyrics: false,
        isLoadingArt: false,
        error: "שגיאה ביצירת השיר. אנא נסה שוב." 
      }));
      return;
    }

    try {
      const artUrl = await generateAlbumCover(topic, persona.name);
      setState(prev => ({ 
        ...prev, 
        albumArtUrl: artUrl.url, 
        isLoadingArt: false 
      }));
    } catch (err) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isLoadingArt: false,
      }));
      if (err instanceof Error && !err.message.includes("No image data")) {
        toast.error("שגיאה ביצירת עטיפת האלבום");
      }
    }
  };

  const handleRegenerateArt = async () => {
    if (!state.topic) return;
    setState(prev => ({ ...prev, isLoadingArt: true, albumArtUrl: null }));
    try {
      const persona = PERSONAS.find(p => p.id === state.personaId);
      const personaName = persona ? persona.name : "Holy Rap";
      const artUrl = await generateAlbumCover(state.topic, personaName);
      setState(prev => ({ ...prev, albumArtUrl: artUrl.url, isLoadingArt: false }));
    } catch (err) {
      console.error(err);
      setState(prev => ({ ...prev, isLoadingArt: false }));
    }
  };

  return (
    <div className="min-h-screen bg-holy-black text-white font-rubik selection:bg-holy-gold selection:text-black pb-12 rtl-text">
      <Toaster position="top-center" richColors />
      <Header 
        onGenerate={handleGenerate} 
        isLoading={state.isLoadingLyrics} 
        onOpenStyleGenerator={() => setIsStyleGenOpen(true)}
        customStyle={customStyle}
      />
      
      {/* Auth & Save Controls */}
      <div className="container mx-auto px-4 py-4 flex flex-wrap justify-end gap-4">
        {user ? (
          <>
            <div className="flex items-center gap-2 mr-auto">
               {user.photoURL && <img src={user.photoURL} alt="" className="w-6 h-6 rounded-full border border-holy-gold/30" />}
               <span className="text-xs text-gray-400 hidden sm:inline">{user.displayName || user.email}</span>
            </div>
            <button onClick={() => signOut(auth)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"><LogOut className="w-4 h-4"/> התנתק</button>
            <button onClick={() => setIsSettingsOpen(true)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"><Settings className="w-4 h-4"/> הגדרות</button>
            {isAdmin && (
              <button onClick={() => setIsAdminOpen(true)} className="flex items-center gap-2 text-holy-gold hover:text-white transition-colors text-sm"><Shield className="w-4 h-4"/> ניהול</button>
            )}
            <button onClick={() => setIsHistoryOpen(true)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"><History className="w-4 h-4"/> היסטוריה</button>
            <button onClick={() => setIsTodoOpen(true)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"><ListTodo className="w-4 h-4"/> TODO</button>
            <button onClick={() => setIsAboutOpen(true)} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"><Info className="w-4 h-4"/> אודות</button>
            <button onClick={() => setIsHollyHypeOpen(true)} className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm"><Sparkles className="w-4 h-4"/> HollyHype</button>
            <button onClick={() => setIsMyAlbumsOpen(true)} className="flex items-center gap-2 text-holy-gold hover:text-white transition-colors text-sm"><Library className="w-4 h-4"/> האלבומים שלי</button>
            <button onClick={() => setIsSaveModalOpen(true)} disabled={!state.lyrics.length} className="flex items-center gap-2 text-holy-gold hover:text-white transition-colors text-sm disabled:opacity-50"><Save className="w-4 h-4"/> שמור שיר</button>
          </>
        ) : (
          <button onClick={() => signInWithPopup(auth, googleProvider)} className="flex items-center gap-2 text-holy-gold hover:text-white transition-colors"><LogIn className="w-4 h-4"/> התחבר</button>
        )}
      </div>
      
      <HistoryModal 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        songs={savedSongs} 
        onLoadSong={handleLoadSong}
        onDeleteSong={handleDeleteSong}
      />

      <UserSettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        uid={user?.uid || ''} 
      />

      <AdminDashboard 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
      />

      <StyleGeneratorModal 
        isOpen={isStyleGenOpen} 
        onClose={() => setIsStyleGenOpen(false)} 
        onApplyStyle={(style) => setCustomStyle(style)}
        onSaveStyle={handleSaveStyle}
        savedStyles={savedStyles}
      />

      <SaveSongModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onSave={handleSaveSong}
        initialTitle={currentTitle}
        albums={albums}
      />

      <Modal isOpen={isTodoOpen} onClose={() => setIsTodoOpen(false)} title="רשימת משימות">
        <TodoViewer content={TODO_CONTENT} />
      </Modal>

      <Modal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} title="אודות המערכת וקרדיטים">
        <AboutModal />
      </Modal>

      {isMyAlbumsOpen && (
        <MyAlbumsPage 
          uid={user?.uid || ''}
          songs={savedSongs} 
          albums={albums}
          onRefresh={() => {
            if (user) {
              fetchSavedSongs(user.uid);
              fetchAlbums(user.uid);
            }
          }} 
          onClose={() => setIsMyAlbumsOpen(false)} 
        />
      )}

      {isHollyHypeOpen && (
        <HollyHypeStudio 
          onClose={() => setIsHollyHypeOpen(false)} 
          onUseLyrics={(lyrics) => {
            setState(prev => ({
              ...prev,
              lyrics,
              isGenerated: true,
            }));
          }}
        />
      )}
      
      <div className="relative overflow-hidden bg-holy-dark border-b border-holy-gray py-8 md:py-20 text-right">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-holy-gold/10 via-holy-black to-holy-black opacity-50"></div>
         <div className="container mx-auto px-4 relative z-10 text-center md:text-right">
            <h1 className="text-3xl md:text-7xl font-display font-bold mb-3 md:mb-6 text-white drop-shadow-lg">
                יצירת ראפ של <span className="text-holy-gold">קדושה</span>
            </h1>
            <p className="text-base md:text-2xl text-gray-400 max-w-2xl mx-auto md:mx-0 font-light">
                הופכים את כוח המילים לאור ✨
                <br/>
                פלטפורמה ייחודית לכתיבת שירי ראפ עם מסרים של אמונה.
            </p>
         </div>
      </div>

      <main className="container mx-auto px-4 -mt-4 md:-mt-10 relative z-20">
        
        {state.error && (
            <div className="mb-6 bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg flex items-center gap-3 animate-pulse">
                <AlertCircle className="w-5 h-5" />
                {state.error}
            </div>
        )}

        {/* Generator Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 mb-10 md:mb-20">
          
          {/* Right Column (Controls/Art) - Visually prioritized on mobile */}
          <div className="lg:col-span-4 space-y-6 md:space-y-8 order-2 lg:order-1">
            <div className="sticky top-24">
                <h3 className="text-xs font-bold text-gray-500 mb-2 text-right uppercase tracking-wider">עטיפת האלבום</h3>
                <AlbumArt 
                    imageUrl={state.albumArtUrl} 
                    isLoading={state.isLoadingArt}
                    topic={state.topic}
                    onRegenerate={handleRegenerateArt}
                />
            </div>
          </div>

          {/* Left Column (Output/Lyrics) */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <LyricsCard 
              title={currentTitle || "השיר שלך יופיע כאן"} 
              lyrics={state.lyrics} 
              isLoading={state.isLoadingLyrics} 
            />
          </div>

        </div>

        {/* Educational Content */}
        <InfoSections />

        {/* Song History Section */}
        <SongHistorySection 
          songs={savedSongs} 
          onLoadSong={handleLoadSong} 
          currentUser={user} 
        />

      </main>
      
      {/* Background ambient effects */}
      <div className="fixed top-20 right-10 w-64 h-64 bg-holy-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="fixed bottom-20 left-10 w-96 h-96 bg-holy-blue/5 rounded-full blur-[120px] pointer-events-none"></div>
    </div>
  );
};

export default App;
