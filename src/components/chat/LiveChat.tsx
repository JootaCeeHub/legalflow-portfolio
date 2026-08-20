
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Bot, Minimize2, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppContext } from '@/contexts/AppContext';

interface Message {
  id: string;
  type: 'user' | 'agent' | 'system';
  content: string;
  timestamp: Date;
  sender: {
    name: string;
    avatar?: string;
    isOnline?: boolean;
  };
  status?: 'sent' | 'delivered' | 'read';
}

interface ChatSession {
  id: string;
  status: 'waiting' | 'active' | 'ended';
  agent?: {
    name: string;
    avatar?: string;
    title: string;
  };
  startTime: Date;
  estimatedWaitTime?: number;
}

const LiveChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [session, setSession] = useState<ChatSession | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const { addNotification } = useAppContext();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate chat session initialization
  useEffect(() => {
    if (isOpen && !session) {
      const newSession: ChatSession = {
        id: `session_${Date.now()}`,
        status: 'waiting',
        startTime: new Date(),
        estimatedWaitTime: 30
      };
      setSession(newSession);

      // Simulate agent assignment after wait time
      setTimeout(() => {
        setSession(prev => prev ? {
          ...prev,
          status: 'active',
          agent: {
            name: 'María González',
            avatar: '/placeholder.svg',
            title: 'Asesora Legal Senior'
          }
        } : null);

        // Welcome message
        const welcomeMessage: Message = {
          id: `msg_${Date.now()}`,
          type: 'agent',
          content: '¡Hola! Soy María, tu asesora legal. ¿En qué puedo ayudarte hoy?',
          timestamp: new Date(),
          sender: {
            name: 'María González',
            avatar: '/placeholder.svg',
            isOnline: true
          }
        };
        setMessages([welcomeMessage]);
      }, 2000);
    }
  }, [isOpen, session]);

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !session) return;

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      sender: {
        name: 'Usuario',
        isOnline: true
      },
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // Simulate agent typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      
      // Simulate agent response
      const responses = [
        'Entiendo tu consulta. Permíteme revisar la información relevante.',
        'Esa es una excelente pregunta. Según la legislación vigente...',
        'Te puedo ayudar con ese trámite. Necesitaremos algunos documentos.',
        'Para tu caso específico, te recomiendo que consideremos...'
      ];

      const response: Message = {
        id: `msg_${Date.now() + 1}`,
        type: 'agent',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        sender: {
          name: 'María González',
          avatar: '/placeholder.svg',
          isOnline: true
        }
      };

      setMessages(prev => [...prev, response]);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0);
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const renderMessage = (message: Message) => {
    const isUser = message.type === 'user';
    
    return (
      <motion.div
        key={message.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
      >
        <div className={`flex ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-2 max-w-[80%]`}>
          {!isUser && (
            <Avatar className="w-8 h-8">
              <AvatarImage src={message.sender.avatar} />
              <AvatarFallback>
                <User className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>
          )}
          
          <div className={`rounded-lg px-4 py-2 ${
            isUser 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-muted text-muted-foreground'
          }`}>
            <p className="text-sm">{message.content}</p>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs opacity-70">
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
              {message.status && isUser && (
                <Badge variant="secondary" className="ml-2 text-xs">
                  {message.status}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      {/* Chat Trigger Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <Button
          onClick={toggleChat}
          className="relative w-14 h-14 rounded-full shadow-lg"
          size="icon"
        >
          <MessageCircle className="w-6 h-6" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0 flex items-center justify-center"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-96 bg-background border rounded-lg shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {session?.agent ? (
                  <>
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={session.agent.avatar} />
                      <AvatarFallback>
                        <User className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-sm">{session.agent.name}</h3>
                      <p className="text-xs opacity-90">{session.agent.title}</p>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Bot className="w-5 h-5" />
                    <span className="font-semibold">Asistencia Legal</span>
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleMinimize}
                  className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleChat}
                  className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Chat Body */}
            <AnimatePresence>
              {!isMinimized && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="h-96 flex flex-col">
                    {session?.status === 'waiting' ? (
                      <div className="flex-1 flex items-center justify-center p-6">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                          <p className="text-sm text-muted-foreground">
                            Conectando con un asesor...
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            Tiempo estimado: {session.estimatedWaitTime} segundos
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <ScrollArea className="flex-1 p-4">
                          {messages.map(renderMessage)}
                          
                          {/* Typing Indicator */}
                          {isTyping && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center space-x-2 mb-4"
                            >
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={session?.agent?.avatar} />
                                <AvatarFallback>
                                  <User className="w-4 h-4" />
                                </AvatarFallback>
                              </Avatar>
                              <div className="bg-muted rounded-lg px-4 py-2">
                                <div className="flex space-x-1">
                                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                          
                          <div ref={messagesEndRef} />
                        </ScrollArea>

                        {/* Input Area */}
                        <div className="border-t p-4">
                          <div className="flex space-x-2">
                            <Input
                              value={inputMessage}
                              onChange={(e) => setInputMessage(e.target.value)}
                              onKeyPress={handleKeyPress}
                              placeholder="Escribe tu mensaje..."
                              className="flex-1"
                            />
                            <Button
                              onClick={handleSendMessage}
                              disabled={!inputMessage.trim()}
                              size="icon"
                            >
                              <Send className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveChat;
