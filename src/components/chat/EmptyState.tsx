import { motion } from 'framer-motion';
import { CloudSun, MapPin, Compass, Umbrella, ThermometerSun, Wind } from 'lucide-react';
import { SuggestionChip } from './SuggestionChip';
import { LocationCard } from './LocationCard';
import { useGeolocation } from '@/hooks/useGeolocation';
import { Badge } from '@/components/ui/badge';

interface EmptyStateProps {
  onSuggestionClick: (text: string) => void;
  isDemoMode?: boolean;
}

const suggestions = [
  { text: "What's the weather today?", icon: CloudSun },
  { text: "Will it rain this week?", icon: Umbrella },
  { text: "Current temperature", icon: ThermometerSun },
  { text: "Weekend forecast", icon: Compass },
  { text: "Is it windy outside?", icon: Wind },
  { text: "Weather in Tokyo", icon: MapPin },
];

export function EmptyState({ onSuggestionClick, isDemoMode = true }: EmptyStateProps) {
  const location = useGeolocation();

  return (
    <div className="flex h-full flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center"
      >
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6 inline-block"
        >
          <div className="rounded-3xl gradient-sky p-6 shadow-glow">
            <CloudSun className="h-16 w-16 text-white" />
          </div>
        </motion.div>
        <h1 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
          Weather <span className="text-gradient">Assistant</span>
        </h1>
        <p className="mx-auto max-w-md text-muted-foreground">
          Ask me anything about the weather. Get real-time forecasts, 
          temperature updates, and weather insights for any location.
        </p>
        
        {isDemoMode && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4"
          >
            <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
              🎭 Demo Mode - Using simulated responses
            </Badge>
          </motion.div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8 w-full max-w-md"
      >
        <LocationCard {...location} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="w-full max-w-2xl"
      >
        <p className="mb-4 text-center text-sm font-medium text-muted-foreground">
          Try asking
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {suggestions.map((suggestion, index) => (
            <SuggestionChip
              key={suggestion.text}
              text={suggestion.text}
              icon={suggestion.icon}
              onClick={() => onSuggestionClick(suggestion.text)}
              delay={0.5 + index * 0.1}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
