import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { marked } from 'marked';
import useStore from '../store/useStore';
import { askAI } from '../services/huggingface';

const suggestions = [
  'Where is the ISS right now?',
  'How fast does the ISS travel?',
  'Explain black holes simply',
  'What are wormholes?',
  'How do astronauts sleep in space?',
];

export default function AssistantPage() {
  const { chatMessages, chatLoading, addChatMessage, setChatLoading } = useStore();
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatLoading]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || chatLoading) return;
    setInput('');
    addChatMessage({ role: 'user', text: msg });
    setChatLoading(true);
    try {
      const reply = await askAI(msg);
      addChatMessage({ role: 'bot', text: reply });
    } catch (e) {
      addChatMessage({ role: 'bot', text: `⚠️ Error: ${e.message}. Make sure your VITE_HF_TOKEN is set in .env` });
    }
    setChatLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-[calc(100vh-64px-56px)] bg-space-800/60 backdrop-blur-xl border border-white/[0.06] rounded-2xl overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {chatMessages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 max-w-[80%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-sm ${m.role === 'bot' ? 'bg-gradient-to-br from-accent-cyan to-accent-purple' : 'bg-gradient-to-br from-accent-blue to-accent-pink'}`}>
              {m.role === 'bot' ? '🤖' : '👤'}
            </div>
            <div
              className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                m.role === 'bot'
                  ? 'bg-space-800 border border-white/[0.06] rounded-bl-sm'
                  : 'bg-gradient-to-br from-accent-cyan/15 to-accent-purple/15 border border-accent-cyan/20 rounded-br-sm'
              }`}
              dangerouslySetInnerHTML={{ __html: marked.parse(m.text || '') }}
            />
          </motion.div>
        ))}
        {chatLoading && (
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-sm">🤖</div>
            <div className="bg-space-800 border border-white/[0.06] rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {chatMessages.length <= 1 && (
        <div className="flex flex-wrap gap-2 px-6 pb-3">
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => send(s)} className="px-3.5 py-2 rounded-full text-xs bg-accent-cyan/[0.08] border border-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/15 hover:border-accent-cyan/30 transition-all">
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-white/[0.06] flex gap-3 items-end">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask about space, astronomy, the ISS..."
          rows={1}
          className="flex-1 px-4 py-3 bg-space-800 border border-white/[0.06] rounded-xl text-sm text-slate-200 outline-none resize-none min-h-[44px] max-h-[120px] focus:border-accent-cyan/40 transition-all placeholder:text-slate-500"
        />
        <button
          onClick={() => send()}
          disabled={chatLoading || !input.trim()}
          className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-purple text-white flex items-center justify-center flex-shrink-0 hover:scale-105 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <Send size={16} />
        </button>
      </div>
    </motion.div>
  );
}
