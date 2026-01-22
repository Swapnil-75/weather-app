import { motion } from 'framer-motion';
import { MapPin, Thermometer } from 'lucide-react';
import { WeatherIcon } from './WeatherIcon';
import { Skeleton } from '@/components/ui/skeleton';

interface LocationCardProps {
  city: string;
  country: string;
  temperature: number;
  condition: string;
  timezone: string;
  isLoading: boolean;
}

export function LocationCard({ city, country, temperature, condition, timezone, isLoading }: LocationCardProps) {
  if (isLoading) {
    return (
      <div className="glass rounded-2xl p-6 shadow-soft">
        <div className="flex items-center gap-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 shadow-soft"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-muted/50 p-3">
            <WeatherIcon condition={condition} size={32} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold text-foreground">
                {city}{country && `, ${country}`}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {condition} • {timezone}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-2xl font-bold text-foreground">
          <Thermometer className="h-5 w-5 text-secondary" />
          {temperature}°C
        </div>
      </div>
    </motion.div>
  );
}
