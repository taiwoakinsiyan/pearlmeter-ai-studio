import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! Have any questions about how Pearlmeter tracks your whitening progress?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    
    const userMsg = inputValue;
    const newMessages = [...messages, { id: Date.now(), text: userMsg, sender: 'user' }];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(-5) // Send last 5 messages as context
        })
      });
      
      if (!response.ok) {
        let errMsg = 'Network response was not ok';
        try {
          const errData = await response.json();
          errMsg = errData.error || errMsg;
        } catch(e) {}
        throw new Error(errMsg);
      }
      const data = await response.json();
      
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: data.reply, 
        sender: 'bot' 
      }]);
    } catch (error: any) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: `Sorry, I couldn't process that. Error: ${error.message}`, 
        sender: 'bot' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[350px] bg-background border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-foreground text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-600 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white"></div>
                </div>
                <div>
                  <h3 className="font-serif italic text-lg leading-tight">Pearlmeter Support</h3>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Typically replies in a few minutes</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="h-[300px] p-4 overflow-y-auto flex flex-col gap-4 bg-slate-50">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`max-w-[85%] p-3 text-sm leading-relaxed ${
                    msg.sender === 'bot' 
                      ? 'bg-white border border-slate-200 text-slate-700 self-start' 
                      : 'bg-brand-600 text-white self-end'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {isLoading && (
                <div className="text-xs text-slate-400 italic self-start mb-2 px-3">
                  Pearlmeter Support is typing...
                </div>
              )}
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                className="flex-1 bg-slate-50 border border-slate-200 px-4 py-2 text-sm focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-all placeholder:text-slate-400 disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="bg-foreground text-white p-2 hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 bg-brand-600 text-white shadow-xl hover:bg-brand-700 transition-transform active:scale-95 flex items-center justify-center ${isOpen ? 'scale-0' : 'scale-100'}`}
        style={{ transformOrigin: 'center' }}
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
}
