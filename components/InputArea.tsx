import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Mic, MicOff } from 'lucide-react';

interface InputAreaProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSend, isLoading }) => {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);
  const textBeforeListening = useRef('');

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input);
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onresult = (event: any) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }

        // Append transcript to the text that existed before listening started
        const prefix = textBeforeListening.current ? textBeforeListening.current + ' ' : '';
        setInput(prefix + transcript);
      };
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      textBeforeListening.current = input;
      recognitionRef.current.start();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 pb-6 pt-2">
      <div className="relative group">
        {/* Glow effect container */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-mystic-500 to-ethereal rounded-xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
        
        <div className="relative flex items-end gap-2 bg-void/90 backdrop-blur-xl border border-white/10 rounded-xl p-2 shadow-2xl">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Whisper to the void..."
            disabled={isLoading}
            rows={1}
            className="w-full bg-transparent text-mystic-100 placeholder-mystic-700/50 resize-none outline-none px-3 py-3 font-sans max-h-[120px] scrollbar-hide"
          />
          
          {/* Voice Input Button */}
          <button
            onClick={toggleListening}
            disabled={isLoading}
            className={`
              p-3 rounded-lg flex items-center justify-center transition-all duration-300 mb-[1px]
              ${isListening 
                ? 'bg-red-500/20 text-red-400 shadow-[0_0_15px_rgba(248,113,113,0.3)] animate-pulse' 
                : 'text-mystic-500 hover:text-mystic-300 hover:bg-white/5'}
            `}
            title={isListening ? "Stop Listening" : "Start Voice Input"}
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          </button>

          {/* Send Button */}
          <button
            onClick={() => handleSubmit()}
            disabled={!input.trim() || isLoading}
            className={`
              p-3 rounded-lg flex items-center justify-center transition-all duration-300 mb-[1px]
              ${input.trim() && !isLoading 
                ? 'bg-ethereal/10 text-ethereal hover:bg-ethereal/20 shadow-[0_0_10px_rgba(6,182,212,0.3)]' 
                : 'bg-transparent text-mystic-700 cursor-not-allowed'}
            `}
          >
            {isLoading ? <Sparkles size={20} className="animate-spin" /> : <Send size={20} />}
          </button>
        </div>
      </div>
      <p className="text-center text-xs text-mystic-700 mt-3 font-sans tracking-wider opacity-60">
        AI can make mistakes. Trust your intuition.
      </p>
    </div>
  );
};