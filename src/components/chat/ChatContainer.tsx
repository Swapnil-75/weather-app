import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import { ChatHeader } from './ChatHeader';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { EmptyState } from './EmptyState';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function ChatContainer() {
  const { messages, isLoading, error, sendMessage, clearChat, isDemoMode, toggleDemoMode } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSuggestionClick = (text: string) => {
    sendMessage(text);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Decorative background elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-60 w-60 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <ChatHeader 
        messageCount={messages.length} 
        onClear={clearChat}
        isDemoMode={isDemoMode}
        onToggleDemoMode={toggleDemoMode}
      />

      <main className="relative flex-1 overflow-hidden">
        {messages.length === 0 ? (
          <div className="h-full overflow-y-auto scrollbar-thin">
            <EmptyState onSuggestionClick={handleSuggestionClick} isDemoMode={isDemoMode} />
          </div>
        ) : (
          <div
            ref={messagesContainerRef}
            className="h-full overflow-y-auto px-4 py-6 scrollbar-thin"
          >
            <div className="mx-auto max-w-3xl space-y-6">
              <AnimatePresence>
                {messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}
      </main>

      <footer className="relative border-t border-border/50 bg-background/80 px-4 py-4 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl">
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mb-3"
              >
                <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              </motion.div>
            )}
          </AnimatePresence>
          <ChatInput onSend={sendMessage} isLoading={isLoading} />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Press <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono">Enter</kbd> to send • <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono">Shift + Enter</kbd> for new line
          </p>
        </div>
      </footer>
    </div>
  );
}
