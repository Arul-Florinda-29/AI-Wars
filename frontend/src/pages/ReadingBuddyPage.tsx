import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, Bot } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'buddy';
  timestamp: Date;
}

const buddyResponses: Record<string, string[]> = {
  greeting: [
    "Hello! I'm your reading buddy. Ready to read together?",
    "Hi there! Let's make reading fun today!",
    "Hey! I'm excited to help you with your reading journey!",
  ],
  comprehension: [
    "That's a great observation! What do you think happens next?",
    "Interesting! Can you tell me more about what you understood?",
    "Good thinking! How does that make you feel?",
  ],
  encouragement: [
    "You're doing great! Keep going!",
    "Excellent work! I'm proud of your progress!",
    "That's wonderful! You're really improving!",
  ],
  question: [
    "What was the main idea of what you just read?",
    "Can you describe the main character?",
    "What do you think will happen next in the story?",
    "How did the story make you feel?",
    "What was your favorite part?",
  ],
  default: [
    "That's interesting! Tell me more.",
    "I see. What else did you notice?",
    "Great! Keep sharing your thoughts.",
  ],
};

export default function ReadingBuddyPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('readingBuddyMessages');
    if (saved) {
      const parsed = JSON.parse(saved);
      setMessages(parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })));
    } else {
      addBuddyMessage(getRandomResponse('greeting'));
    }
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const newHeight = Math.min(textareaRef.current.scrollHeight, 120); // Max 120px
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [inputText]);

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };

  const saveMessages = (newMessages: Message[]) => {
    setMessages(newMessages);
    localStorage.setItem('readingBuddyMessages', JSON.stringify(newMessages));
  };

  const getRandomResponse = (category: string): string => {
    const responses = buddyResponses[category] || buddyResponses.default;
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const addBuddyMessage = (text: string) => {
    const newMessage: Message = {
      id: `${Date.now()}-buddy`,
      text,
      sender: 'buddy',
      timestamp: new Date(),
    };
    setMessages((prev) => {
      const updated = [...prev, newMessage];
      localStorage.setItem('readingBuddyMessages', JSON.stringify(updated));
      return updated;
    });
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      text: inputText.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    const newMessages = [...messages, userMessage];
    saveMessages(newMessages);
    setInputText('');

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    // Simulate buddy response
    setTimeout(() => {
      let responseCategory = 'default';
      const lowerText = inputText.toLowerCase();

      if (lowerText.includes('hello') || lowerText.includes('hi')) {
        responseCategory = 'greeting';
      } else if (lowerText.includes('?')) {
        responseCategory = 'comprehension';
      } else if (lowerText.includes('done') || lowerText.includes('finished')) {
        responseCategory = 'encouragement';
      } else if (Math.random() > 0.5) {
        responseCategory = 'question';
      }

      addBuddyMessage(getRandomResponse(responseCategory));
    }, 1000);
  };

  const clearChat = () => {
    if (confirm('Clear all messages?')) {
      saveMessages([]);
      addBuddyMessage(getRandomResponse('greeting'));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Virtual Reading Buddy
        </h1>
        <p className="text-muted-foreground text-lg">
          Chat with your AI reading companion for encouragement and comprehension questions
        </p>
      </div>

      <Card className="h-[600px] flex flex-col">
        <CardHeader className="border-b bg-card/50 backdrop-blur-sm flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary">
                <AvatarImage src="/assets/generated/reading-buddy-avatar.dim_400x400.svg" />
                <AvatarFallback className="bg-primary/20">
                  <Bot className="h-6 w-6 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>Reading Buddy</CardTitle>
                <CardDescription>Your AI reading companion</CardDescription>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={clearChat}>
              Clear Chat
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden min-h-0">
          <ScrollArea className="flex-1 px-4 py-6" ref={scrollAreaRef}>
            <div className="space-y-6 pb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 items-start ${
                    message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                  }`}
                >
                  <Avatar className="h-9 w-9 flex-shrink-0 ring-2 ring-background">
                    {message.sender === 'buddy' ? (
                      <>
                        <AvatarImage src="/assets/generated/reading-buddy-avatar.dim_400x400.svg" />
                        <AvatarFallback className="bg-primary/20">
                          <Bot className="h-5 w-5 text-primary" />
                        </AvatarFallback>
                      </>
                    ) : (
                      <AvatarFallback className="bg-accent/30 text-accent-foreground font-semibold">
                        You
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div
                    className={`flex flex-col gap-1.5 max-w-[75%] ${
                      message.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`inline-block px-4 py-3 rounded-2xl shadow-sm ${
                        message.sender === 'user'
                          ? 'bg-primary text-primary-foreground rounded-tr-sm'
                          : 'bg-muted/80 text-foreground border border-border/50 rounded-tl-sm'
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                        {message.text}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground px-1">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-card/50 backdrop-blur-sm flex-shrink-0">
            <div className="flex gap-2 items-end">
              <Textarea
                ref={textareaRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Share your thoughts about what you're reading..."
                className="flex-1 min-h-[44px] max-h-[120px] resize-none"
                onKeyDown={handleKeyDown}
                rows={1}
              />
              <Button 
                onClick={handleSend} 
                size="icon" 
                className="h-[44px] w-[44px] flex-shrink-0"
                disabled={!inputText.trim()}
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 px-1">
              Press Enter to send, Shift+Enter for new line
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Tips for Using Reading Buddy</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Share what you're reading and your thoughts about it</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Answer the buddy's comprehension questions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Ask for encouragement when you need motivation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Discuss characters, plot, and your predictions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Use Shift+Enter to add line breaks in your messages</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
