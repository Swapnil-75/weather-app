import { motion } from 'framer-motion';
import { CloudSun, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { DevModeToggle } from './DevModeToggle';

interface ChatHeaderProps {
  messageCount: number;
  onClear: () => void;
  isDemoMode: boolean;
  onToggleDemoMode: () => void;
}

export function ChatHeader({ messageCount, onClear, isDemoMode, onToggleDemoMode }: ChatHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong z-10 border-b border-border/50 px-4 py-3"
    >
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl gradient-sky p-2">
            <CloudSun className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-foreground">Weather Agent</h1>
            <p className="text-xs text-muted-foreground">
              {messageCount > 0 ? `${messageCount} messages` : 'Ready to help'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <DevModeToggle isDemoMode={isDemoMode} onToggle={onToggleDemoMode} />
          
          {messageCount > 0 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClear}
                  className="h-9 w-9 rounded-lg text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Clear chat</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </motion.header>
  );
}
