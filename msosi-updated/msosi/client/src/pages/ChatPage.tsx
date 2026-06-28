import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Send, Phone, MoreVertical, Image, Smile } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'other';
  timestamp: string;
}

export default function ChatPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your delivery rider. I\'ve picked up your order from Mama Ntilie.',
      sender: 'other',
      timestamp: '2:30 PM',
    },
    {
      id: '2',
      text: 'Great! How long until you arrive?',
      sender: 'user',
      timestamp: '2:31 PM',
    },
    {
      id: '3',
      text: 'I\'ll be there in about 15 minutes. Traffic is a bit heavy on Bagamoyo Road.',
      sender: 'other',
      timestamp: '2:32 PM',
    },
    {
      id: '4',
      text: 'No problem, take your time. Please call when you arrive at the gate.',
      sender: 'user',
      timestamp: '2:33 PM',
    },
    {
      id: '5',
      text: 'Sure! I will call you. See you soon.',
      sender: 'other',
      timestamp: '2:33 PM',
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;
    const newMsg: Message = {
      id: String(messages.length + 1),
      text: message,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setMessages([...messages, newMsg]);
    setMessage('');

    // Simulate reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: String(prev.length + 1),
          text: 'Got it! I\'ll keep you updated.',
          sender: 'other',
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      {/* Chat Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center text-white font-bold">
              J
            </div>
            <div>
              <h3 className="font-semibold text-sm">John Rider</h3>
              <p className="text-xs text-success">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="tel:+255712345678"
              className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted"
            >
              <Phone size={20} />
            </a>
            <button className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-4xl mx-auto space-y-3">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'gradient-primary text-white rounded-br-md'
                    : 'bg-white shadow-card rounded-bl-md'
                }`}
              >
                <p className="text-sm">{msg.text}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    msg.sender === 'user' ? 'text-white/70' : 'text-muted'
                  }`}
                >
                  {msg.timestamp}
                </p>
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-100 px-4 py-3 pb-20 md:pb-3">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <button className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted">
            <Image size={20} />
          </button>
          <button className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors text-muted">
            <Smile size={20} />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-gray-100 text-sm outline-none focus:ring-2 focus:ring-primary/20"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            disabled={!message.trim()}
            className="p-2.5 gradient-primary rounded-xl text-white disabled:opacity-50"
          >
            <Send size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
