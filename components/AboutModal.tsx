import React from 'react';
import { Github, Linkedin, Facebook, Codepen, Mail, Phone, ExternalLink } from 'lucide-react';

export const AboutModal: React.FC = () => {
  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/anlominus/' },
    { icon: <Github className="w-5 h-5" />, label: 'GitHub', url: 'https://github.com/Anlominus' },
    { icon: <Facebook className="w-5 h-5" />, label: 'Facebook', url: 'https://www.facebook.com/AnlominusX' },
    { icon: <Codepen className="w-5 h-5" />, label: 'CodePen', url: 'https://codepen.io/Anlominus' },
    { icon: <Github className="w-5 h-5" />, label: 'Repositories', url: 'https://github.com/AnLoMinus?tab=repositories' },
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/972543285967', '_blank');
  };

  return (
    <div className="bg-holy-dark border border-holy-gray rounded-3xl p-8 font-rubik text-right" dir="rtl">
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-24 h-24 bg-holy-gold rounded-full flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
          <span className="text-4xl font-bold text-black">LY</span>
        </div>
        <h2 className="text-3xl font-bold text-white mb-1">לאון יעקובוב</h2>
        <p className="text-holy-gold font-mono text-sm">AnLoMinus</p>
      </div>

      <div className="space-y-6">
        <p className="text-gray-300 leading-relaxed text-lg">
          מפתח פול-סטאק המתמחה בפתרונות בינה מלאכותית, ממשקי משתמש מתקדמים וחווית משתמש יוצאת דופן. 
          HollyRap היא פלטפורמה ליצירת מוזיקה וטקסטים מבוססת AI, שנועדה להנגיש את עולם הראפ וההיפ-הופ לכולם.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button 
            onClick={handleWhatsApp}
            className="flex items-center justify-center gap-3 p-4 bg-green-600/10 border border-green-600/30 rounded-2xl hover:bg-green-600/20 transition-all group"
          >
            <Phone className="w-5 h-5 text-green-500 group-hover:scale-110 transition-transform" />
            <span className="text-green-500 font-bold">054-328-5967</span>
          </button>

          <a 
            href="mailto:GlobalElite8200@gmail.com"
            className="flex items-center justify-center gap-3 p-4 bg-holy-gold/10 border border-holy-gold/30 rounded-2xl hover:bg-holy-gold/20 transition-all group"
          >
            <Mail className="w-5 h-5 text-holy-gold group-hover:scale-110 transition-transform" />
            <span className="text-holy-gold font-bold">GlobalElite8200@gmail.com</span>
          </a>
        </div>

        <div className="border-t border-holy-gray pt-6">
          <h3 className="text-white font-bold mb-4 text-center">עקבו אחריי:</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((link, index) => (
              <a 
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-holy-black border border-holy-gray rounded-xl hover:border-holy-gold hover:text-holy-gold transition-all"
                title={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 text-xs">
        <p>© 2026 HollyRap - כל הזכויות שמורות ללאון יעקובוב</p>
      </div>
    </div>
  );
};
