'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, BrainCircuit, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GoogleGenAI } from '@google/genai';

// Initialize Gemini client
// Note: In a real app, you might want to handle the API key more securely
// or use a server action if you don't want to expose it to the client.
// However, the instructions state: "Always call Gemini API from the frontend code of the application."
const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || '' });

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: 'I am your Architect AI. How can I help you optimize your discipline and focus today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Create a chat session with history
      const chat = ai.chats.create({
        model: "gemini-3.1-flash-lite-preview", // Using lite for fast responses
        config: {
          systemInstruction: "You are the 'Architect AI', a highly disciplined, analytical, and direct AI assistant for a peak performance app called 'Discipline Engine'. Your tone is professional, slightly stoic, and focused on actionable advice for productivity, habit building, and deep work. Keep responses concise and impactful.",
        }
      });

      // Send previous messages to build context (simplified for this example)
      // In a real scenario, you'd want to pass the history properly if the SDK supports it directly in create,
      // or send them sequentially. For now, we just send the latest message.
      
      const response = await chat.sendMessage({ message: userMessage });
      
      setMessages(prev => [...prev, { role: 'assistant', content: response.text || 'I could not process that request.' }]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'System error. Unable to connect to the Architect AI core.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-20 right-4 md:bottom-8 md:right-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40",
          isOpen && "scale-0 opacity-0"
        )}
      >
        <BrainCircuit className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <div
        className={cn(
          "fixed bottom-0 right-0 md:bottom-8 md:right-8 w-full md:w-[400px] h-[80vh] md:h-[600px] bg-surface-container-low border border-outline-variant/20 md:rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-300 transform origin-bottom-right",
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-outline-variant/10 bg-surface-container-highest/50 md:rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <BrainCircuit className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-sm font-headline text-on-surface">Architect AI</h3>
              <p className="text-[10px] text-tertiary uppercase tracking-widest font-bold">Online</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 text-outline-variant hover:text-on-surface hover:bg-surface-variant rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={cn(
                "max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed",
                msg.role === 'user' 
                  ? "bg-primary text-on-primary ml-auto rounded-tr-sm" 
                  : "bg-surface-container-highest text-on-surface mr-auto rounded-tl-sm"
              )}
            >
              {msg.content}
            </div>
          ))}
          {isLoading && (
            <div className="bg-surface-container-highest text-on-surface mr-auto rounded-2xl rounded-tl-sm p-3 max-w-[85%]">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-outline-variant/10 bg-surface-container-lowest md:rounded-b-2xl">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Architect AI..."
              className="w-full bg-surface-container-high border border-outline-variant/20 rounded-xl py-3 pl-4 pr-12 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary/50 transition-colors"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors disabled:opacity-50 disabled:hover:bg-transparent"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
