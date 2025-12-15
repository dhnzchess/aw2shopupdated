import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2 } from 'lucide-react';
import { generateChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const NeonChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: 'init', role: 'model', text: 'Welcome to AW2 Systems. How can I assist you today?', timestamp: new Date() }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        // Prepare history for API
        const history = messages.map(m => ({
            role: m.role,
            parts: [m.text]
        }));

        try {
            const responseText = await generateChatResponse(history, userMsg.text);
            const botMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: responseText,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMsg]);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Toggle Button */}
            {!isOpen && (
                <button 
                    onClick={() => setIsOpen(true)}
                    className="group flex items-center justify-center w-14 h-14 rounded-full bg-aw2-dark border border-aw2-neonRed shadow-[0_0_15px_rgba(255,0,60,0.5)] hover:shadow-[0_0_25px_rgba(255,0,60,0.8)] transition-all duration-300"
                >
                    <MessageSquare className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="flex flex-col w-[350px] h-[500px] bg-aw2-dark/95 backdrop-blur-md border border-aw2-neonBlue/50 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.2)] animate-in slide-in-from-bottom-5 fade-in duration-300">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-aw2-neonBlue/20 bg-gradient-to-r from-aw2-blue/20 to-transparent">
                        <div className="flex items-center gap-2">
                            <Bot className="w-5 h-5 text-aw2-neonBlue" />
                            <span className="font-display font-bold text-aw2-neonBlue tracking-wide">AW2 ASSISTANT</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div 
                                    className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
                                        msg.role === 'user' 
                                            ? 'bg-aw2-red/20 border border-aw2-neonRed/30 text-white rounded-br-none' 
                                            : 'bg-aw2-blue/20 border border-aw2-neonBlue/30 text-gray-100 rounded-bl-none'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-aw2-blue/10 border border-aw2-neonBlue/20 p-3 rounded-lg rounded-bl-none">
                                    <Loader2 className="w-4 h-4 text-aw2-neonBlue animate-spin" />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-aw2-neonBlue/20 bg-black/50">
                        <div className="relative flex items-center">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Initialize inquiry..."
                                className="w-full bg-aw2-panel border border-gray-700 focus:border-aw2-neonBlue text-white text-sm rounded-full py-2.5 pl-4 pr-10 outline-none transition-colors placeholder-gray-500"
                            />
                            <button 
                                onClick={handleSend}
                                disabled={isLoading || !input.trim()}
                                className="absolute right-2 p-1.5 rounded-full bg-aw2-neonBlue/10 hover:bg-aw2-neonBlue/20 text-aw2-neonBlue disabled:opacity-50 transition-colors"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};