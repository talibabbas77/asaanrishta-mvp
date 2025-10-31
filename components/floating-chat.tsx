'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Send, Loader2, MessageCircle, X, Minimize2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useRouter } from 'next/navigation';

const DEFAULT_QUESTIONS = [
    "Show me some profiles",
    "Find female users aged 25",
    "How many total users do we have?",
    "Contact support information"
];

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export function FloatingChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const user = localStorage.getItem('asaan_rishta_user');
        if (user) {
            setIsLoggedIn(true);
            // Show initial greeting in English with clickable questions
            setMessages([{
                role: 'assistant',
                content: `Hello! I am your AI assistant for Asaan Rishta, your trusted matrimonial platform.\n\nI can help you with various tasks like searching profiles, finding matches, answering questions, and much more. You can speak with me in English or Urdu (Roman Urdu or Urdu script) - whatever makes you comfortable.\n\n**How can I assist you today?**`,
                timestamp: new Date(),
            }]);
        }
    }, []);

    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || isLoading || !isLoggedIn) return;

        const userMessage: Message = {
            role: 'user',
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        // Get user ID for saving to database
        const userStr = localStorage.getItem('asaan_rishta_user');
        const userId = userStr ? JSON.parse(userStr).id || JSON.parse(userStr).user_id : null;

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input, userId }),
            });

            const data = await response.json();
            const assistantMessage: Message = {
                role: 'assistant',
                content: data.response || 'Sorry, I encountered an error. Please try again.',
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error('Error:', error);
            const errorMessage: Message = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please check your connection and try again.',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleOpen = () => {
        if (!isLoggedIn) {
            router.push('/login');
            return;
        }
        setIsOpen(true);
        setIsMinimized(false);
    };

    const handleClose = () => {
        setIsOpen(false);
        setIsMinimized(true);
    };

    const handleMinimize = () => {
        setIsMinimized(!isMinimized);
    };

    const handleQuickQuestion = async (question: string) => {
        const userMessage: Message = {
            role: 'user',
            content: question,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, userMessage]);
        setIsLoading(true);

        // Get user ID for saving to database
        const userStr = localStorage.getItem('asaan_rishta_user');
        const userId = userStr ? JSON.parse(userStr).id || JSON.parse(userStr).user_id : null;

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: question, userId }),
            });

            const data = await response.json();
            const assistantMessage: Message = {
                role: 'assistant',
                content: data.response || 'Sorry, I encountered an error. Please try again.',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error('Error:', error);
            const errorMessage: Message = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please check your connection and try again.',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isLoggedIn) return null;

    return (
        <>
            {/* Chat Button */}
            {!isOpen && (
                <button
                    onClick={handleOpen}
                    className="fixed bottom-6 right-6 z-50 bg-[#E91E63] text-white p-4 rounded-full shadow-lg hover:bg-[#D81A60] transition-all duration-300 hover:scale-110"
                    aria-label="Open chat"
                >
                    <MessageCircle className="w-6 h-6" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${isMinimized ? 'w-96 h-16' : 'w-[500px] h-[650px]'
                    }`}>
                    <Card className="h-full flex flex-col bg-white shadow-2xl border border-gray-200">
                        {/* Header */}
                        <div className="bg-[#E91E63] text-white px-4 py-3 flex items-center justify-between rounded-t-lg">
                            <div className="flex items-center gap-2">
                                <MessageCircle className="w-5 h-5" />
                                <h3 className="font-semibold">AI Assistant</h3>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleMinimize}
                                    className="hover:bg-[#D81A60] p-1 rounded transition-colors"
                                    aria-label="Minimize"
                                >
                                    <Minimize2 className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={handleClose}
                                    className="hover:bg-[#D81A60] p-1 rounded transition-colors"
                                    aria-label="Close"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                                    {messages.map((message, index) => (
                                        <div key={index}>
                                            <div
                                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                            >
                                                <Card
                                                    className={`max-w-[85%] ${message.role === 'user'
                                                        ? 'bg-[#E91E63] text-white'
                                                        : 'bg-white border-gray-200'
                                                        }`}
                                                >
                                                    <CardContent className="p-3">
                                                        <div className="text-sm prose prose-sm max-w-none">
                                                            <ReactMarkdown
                                                                remarkPlugins={[remarkGfm]}
                                                                components={{
                                                                    p: ({ node, ...props }) => <p className="mb-1 last:mb-0 text-sm" {...props} />,
                                                                    ul: ({ node, ...props }) => <ul className="list-disc ml-4 mb-2 text-sm" {...props} />,
                                                                    ol: ({ node, ...props }) => <ol className="list-decimal ml-4 mb-2 text-sm" {...props} />,
                                                                    li: ({ node, ...props }) => <li className="mb-1 text-sm" {...props} />,
                                                                    strong: ({ node, ...props }) => <strong className="font-semibold" {...props} />,
                                                                    h1: ({ node, ...props }) => <h1 className="text-base font-bold mb-2" {...props} />,
                                                                    h2: ({ node, ...props }) => <h2 className="text-sm font-semibold mb-1" {...props} />,
                                                                }}
                                                            >
                                                                {message.content}
                                                            </ReactMarkdown>
                                                        </div>
                                                        <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                                                            {message.timestamp.toLocaleTimeString()}
                                                        </p>
                                                    </CardContent>
                                                </Card>
                                            </div>

                                            {/* Show clickable questions below the first assistant message */}
                                            {message.role === 'assistant' && index === 0 && (
                                                <div className="mt-3 grid grid-cols-2 gap-2">
                                                    {DEFAULT_QUESTIONS.map((q, i) => (
                                                        <button
                                                            key={i}
                                                            onClick={() => handleQuickQuestion(q)}
                                                            className="text-left bg-white border-2 border-[#E91E63] text-[#E91E63] px-3 py-2 rounded-md hover:bg-[#E91E63] hover:text-white transition-colors text-xs font-medium"
                                                        >
                                                            {q}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    {isLoading && (
                                        <div className="flex justify-start">
                                            <Card className="bg-white">
                                                <CardContent className="p-3">
                                                    <Loader2 className="h-5 w-5 animate-spin text-[#E91E63]" />
                                                </CardContent>
                                            </Card>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input */}
                                <div className="p-4 bg-white border-t border-gray-200">
                                    <div className="flex gap-2">
                                        <Input
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                            placeholder="Type your message..."
                                            disabled={isLoading}
                                            className="flex-1 text-sm"
                                        />
                                        <Button
                                            onClick={handleSend}
                                            disabled={!input.trim() || isLoading}
                                            size="icon"
                                            className="bg-[#E91E63] hover:bg-[#D81A60]"
                                        >
                                            {isLoading ? (
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            ) : (
                                                <Send className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            </>
                        )}
                    </Card>
                </div>
            )}
        </>
    );
}

