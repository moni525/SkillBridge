import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import './Chatbot.css';
import { API_BASE_URL } from '../services/api';

export default function Chatbot() {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "SkillBridge assistant ready. Ask about campus events, labs, mentors, or library availability.", isBot: true }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    if (location.pathname === '/') {
        return null;
    }

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userText = input.trim();
        setMessages(prev => [...prev, { text: userText, isBot: false }]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userText })
            });
            const data = await response.json();

            setMessages(prev => [...prev, { text: data.reply, isBot: true }]);
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, { text: 'Unable to reach the server right now.', isBot: true }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="chatbot-container">
            <button
                className={`chat-toggle-btn ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle campus assistant"
            >
                {isOpen ? <X size={18} strokeWidth={1.5} /> : <MessageSquare size={18} strokeWidth={1.5} />}
            </button>

            {isOpen && (
                <div className="chat-window animate-fade-in">
                    <div className="chat-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ width: 28, height: 28, borderRadius: '6px', background: 'var(--bg-raised)', border: '1px solid var(--border-color)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                                <Bot size={16} strokeWidth={1.5} />
                            </span>
                            <div>
                                <h3 style={{ fontSize: '14px', fontWeight: 500, margin: 0 }}>Campus assistant</h3>
                                <span className="status-inline" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                    <span className="status-dot status-dot--ok" />
                                    <span>Ready</span>
                                </span>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="btn-icon" aria-label="Close assistant">
                            <X size={16} strokeWidth={1.5} />
                        </button>
                    </div>

                    <div className="chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message-wrapper ${msg.isBot ? 'bot' : 'user'}`}>
                                <div className={`message-bubble ${msg.isBot ? 'bot' : 'user'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="message-wrapper bot">
                                <div className="message-bubble bot" style={{ display: 'flex', gap: '4px', alignItems: 'center', height: '36px' }}>
                                    <div className="typing-dot" />
                                    <div className="typing-dot" style={{ animationDelay: '0.2s' }} />
                                    <div className="typing-dot" style={{ animationDelay: '0.4s' }} />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSend} className="chat-input-area">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about events, labs, or mentors"
                            className="chat-input"
                        />
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '36px', height: '36px', padding: 0 }}
                            disabled={!input.trim() || isLoading}
                            aria-label="Send message"
                        >
                            <Send size={16} strokeWidth={1.5} />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
