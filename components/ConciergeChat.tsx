import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ConciergeChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Welcome to Brick Aura. I am your personal concierge. How may I assist you with your property search today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Check if API key exists, otherwise mock the response for demo purposes
      if (process.env.API_KEY) {
         const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
         const model = 'gemini-3-flash-preview';
         
         const response = await ai.models.generateContent({
            model: model,
            contents: `System: You are a luxury real estate concierge for "Brick Aura". You are polite, sophisticated, and helpful. You help users find homes, answer questions about the luxury market, or schedule viewings. Keep answers concise (under 50 words) and elegant.
            
            User: ${userMsg}`,
         });
         
         setMessages(prev => [...prev, { role: 'model', text: response.text || "I apologize, I am having trouble connecting to the service momentarily." }]);
      } else {
        // Fallback simulation for demo if no key provided
        await new Promise(resolve => setTimeout(resolve, 1500));
        setMessages(prev => [...prev, { role: 'model', text: "Thank you for your inquiry. One of our senior agents will review your request regarding '" + userMsg + "' and contact you shortly." }]);
      }
    } catch (error) {
      console.error("AI Error", error);
      setMessages(prev => [...prev, { role: 'model', text: "I seem to be experiencing a temporary connection issue. Please contact our support line directly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            {...({
              initial: { opacity: 0, scale: 0.9, y: 20 },
              animate: { opacity: 1, scale: 1, y: 0 },
              exit: { opacity: 0, scale: 0.9, y: 20 }
            } as any)}
            className="mb-4 bg-white w-[350px] md:w-[400px] h-[500px] shadow-2xl rounded-lg overflow-hidden border border-gray-100 flex flex-col"
          >
            {/* Header */}
            <div className="bg-dark-900 text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-400" />
                <span className="font-serif font-medium">Brick Aura Concierge</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-15" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 text-sm rounded-lg ${
                    msg.role === 'user' 
                      ? 'bg-gold-400 text-white rounded-br-none' 
                      : 'bg-white text-dark-900 border border-gray-100 shadow-sm rounded-bl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex justify-start mb-4">
                    <div className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm flex gap-1">
                      <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce delay-75" />
                      <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce delay-150" />
                    </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about our listings..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-gold-400"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !inputValue.trim()}
                  className="bg-dark-900 text-white p-2 rounded hover:bg-gold-400 transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        {...({
          whileHover: { scale: 1.05 },
          whileTap: { scale: 0.95 }
        } as any)}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gold-400 text-white p-4 rounded-full shadow-lg shadow-gold-400/30 hover:bg-gold-500 transition-colors flex items-center justify-center"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>
    </div>
  );
};

export default ConciergeChat;