import React from 'react';
import { Message, Role } from '../types';
import { Sparkles, User } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === Role.MODEL;

  return (
    <div className={`flex w-full mb-6 ${isModel ? 'justify-start' : 'justify-end'} animate-fade-in-up`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isModel ? 'flex-row' : 'flex-row-reverse'} items-end gap-3`}>
        
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isModel ? 'bg-mystic-900/50 border border-ethereal/30' : 'bg-mystic-100/10 border border-white/10'}`}>
          {isModel ? <Sparkles size={14} className="text-ethereal" /> : <User size={14} className="text-mystic-300" />}
        </div>

        {/* Content Bubble */}
        <div 
          className={`
            relative px-5 py-3 rounded-2xl text-base leading-relaxed tracking-wide font-sans
            ${isModel 
              ? 'bg-gradient-to-br from-mystic-900/40 to-void border border-mystic-500/20 text-mystic-100 shadow-[0_0_15px_rgba(99,102,241,0.1)]' 
              : 'bg-white/5 border border-white/10 text-white backdrop-blur-sm'}
          `}
        >
          <div className="markdown-content whitespace-pre-wrap">
            {message.content}
            {message.isStreaming && (
               <span className="inline-block w-1.5 h-4 ml-1 bg-ethereal align-middle animate-pulse"></span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};