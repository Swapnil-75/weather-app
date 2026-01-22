import { motion } from 'framer-motion';
import { Bug, Zap } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface DevModeToggleProps {
  isDemoMode: boolean;
  onToggle: () => void;
}

export function DevModeToggle({ isDemoMode, onToggle }: DevModeToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-1.5"
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-2">
            <Bug className={`h-4 w-4 transition-colors ${isDemoMode ? 'text-secondary' : 'text-muted-foreground'}`} />
            <span className="text-xs font-medium text-muted-foreground">
              {isDemoMode ? 'Demo' : 'Live'}
            </span>
            <Switch
              checked={!isDemoMode}
              onCheckedChange={onToggle}
              className="scale-75"
            />
            <Zap className={`h-4 w-4 transition-colors ${!isDemoMode ? 'text-primary' : 'text-muted-foreground'}`} />
          </div>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-xs">
          <p className="font-medium">{isDemoMode ? 'Demo Mode' : 'Live API Mode'}</p>
          <p className="text-xs text-muted-foreground">
            {isDemoMode 
              ? 'Using static responses for testing. Switch to Live for real API calls.'
              : 'Connected to live weather API. Switch to Demo for offline testing.'}
          </p>
        </TooltipContent>
      </Tooltip>
    </motion.div>
  );
}
