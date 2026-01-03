import React, { useState, useRef, useEffect } from 'react';
import { Orb } from './components/Orb';
import { ChatMessage } from './components/ChatMessage';
import { InputArea } from './components/InputArea';
import { Message, Role } from './types';
import { sendMessageToGeminiStream, resetChat } from './services/geminiService';
import { Stars, Plus } from 'lucide-react';

const INITIAL_MESSAGE: Message = {
  id: 'init-1',
  role: Role.MODEL,
  content: "I am here. The void listens. What seeks clarity within you?",
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Create a placeholder for the AI response
    const aiMessageId = (Date.now() + 1).toString();
    const aiPlaceholder: Message = {
      id: aiMessageId,
      role: Role.MODEL,
      content: '',
      isStreaming: true,
    };
    
    setMessages((prev) => [...prev, aiPlaceholder]);

    try {
      await sendMessageToGeminiStream(text, (chunk) => {
        setMessages((prev) => 
          prev.map((msg) => 
            msg.id === aiMessageId 
              ? { ...msg, content: msg.content + chunk } 
              : msg
          )
        );
      });
    } catch (error) {
      console.error("Failed to send message", error);
      setMessages((prev) => 
        prev.map((msg) => 
          msg.id === aiMessageId 
            ? { ...msg, content: "The connection to the void has been disrupted. Please try again." } 
            : msg
        )
      );
    } finally {
      setIsLoading(false);
      setMessages((prev) => 
        prev.map((msg) => 
          msg.id === aiMessageId 
            ? { ...msg, isStreaming: false } 
            : msg
        )
      );
    }
  };

  const handleNewChat = () => {
    resetChat();
    setMessages([INITIAL_MESSAGE]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-void relative font-serif text-mystic-100 selection:bg-ethereal/30">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-mystic-900/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-ethereal/10 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute top-[20%] right-[20%] w-[2px] h-[2px] bg-white rounded-full shadow-[0_0_10px_white] animate-pulse"></div>
        <div className="absolute bottom-[30%] left-[20%] w-[3px] h-[3px] bg-ethereal rounded-full shadow-[0_0_15px_cyan] animate-pulse delay-700"></div>
      </div>

      {/* Header */}
      <header className="flex-none p-4 md:p-6 flex justify-between items-center z-10 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <Stars className="text-ethereal" size={24} />
          <h1 className="text-2xl tracking-widest font-light text-transparent bg-clip-text bg-gradient-to-r from-mystic-100 to-mystic-300">
            SJINN
          </h1>
        </div>
        <button
          onClick={handleNewChat}
          className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-ethereal/30 transition-all duration-300 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)]"
          aria-label="New Chat"
        >
           <Plus size={16} className="text-mystic-500 group-hover:text-ethereal transition-colors duration-300" />
           <span className="text-xs text-mystic-500 group-hover:text-mystic-100 uppercase tracking-widest font-sans transition-colors duration-300">New Chat</span>
        </button>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto scrollbar-hide p-4 md:p-0 z-10">
        <div className="max-w-3xl mx-auto min-h-full flex flex-col justify-end pb-4">
          
          {/* Central Orb Display - Only visible when few messages to set mood */}
          {messages.length < 3 && (
             <div className="flex flex-col items-center justify-center flex-1 py-12 opacity-80 transition-opacity duration-1000">
               <Orb isActive={isLoading} />
               <p className="text-mystic-500 text-sm tracking-[0.2em] uppercase mt-4">
                 {isLoading ? "Thinking..." : "Awaiting Presence"}
               </p>
             </div>
          )}

          {/* Messages */}
          <div className="flex flex-col gap-2 pt-10">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>

        </div>
      </main>

      {/* Input Area */}
      <footer className="flex-none z-20">
        <InputArea onSend={handleSendMessage} isLoading={isLoading} />
      </footer>

    </div>
  );
}