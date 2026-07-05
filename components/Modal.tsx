import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  fullScreen?: boolean;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, fullScreen = false }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className={`bg-holy-black border border-holy-gray rounded-2xl flex flex-col shadow-2xl ${
        fullScreen ? 'w-full h-full max-w-none max-h-none' : 'w-full max-w-2xl max-h-[80vh]'
      }`}>
        <div className="p-6 border-b border-holy-gray flex justify-between items-center shrink-0">
          <h2 className="text-xl font-bold text-white font-rubik">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X /></button>
        </div>
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};
