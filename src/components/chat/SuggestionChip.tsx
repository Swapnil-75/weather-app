import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SuggestionChipProps {
  text: string;
  icon: LucideIcon;
  onClick: () => void;
  delay?: number;
}

export function SuggestionChip({ text, icon: Icon, onClick, delay = 0 }: SuggestionChipProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="flex items-center gap-2 rounded-xl bg-card px-4 py-3 text-sm font-medium text-foreground shadow-soft transition-all hover:bg-primary hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
    >
      <Icon className="h-4 w-4" />
      <span>{text}</span>
    </motion.button>
  );
}
