import { motion } from 'framer-motion';
import { Cloud, Sun, CloudRain, CloudSnow, Wind, CloudLightning } from 'lucide-react';

interface WeatherIconProps {
  condition?: string;
  size?: number;
  animated?: boolean;
}

export function WeatherIcon({ condition = 'clear', size = 48, animated = true }: WeatherIconProps) {
  const iconProps = {
    size,
    strokeWidth: 1.5,
    className: 'text-primary',
  };

  const animationProps = animated
    ? {
        animate: { y: [0, -5, 0] },
        transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const },
      }
    : {};

  const getIcon = () => {
    const normalizedCondition = condition.toLowerCase();
    
    if (normalizedCondition.includes('rain')) {
      return <CloudRain {...iconProps} className="text-primary" />;
    }
    if (normalizedCondition.includes('snow')) {
      return <CloudSnow {...iconProps} className="text-sky-400" />;
    }
    if (normalizedCondition.includes('cloud') || normalizedCondition.includes('overcast')) {
      return <Cloud {...iconProps} className="text-muted-foreground" />;
    }
    if (normalizedCondition.includes('storm') || normalizedCondition.includes('thunder')) {
      return <CloudLightning {...iconProps} className="text-accent" />;
    }
    if (normalizedCondition.includes('wind')) {
      return <Wind {...iconProps} className="text-muted-foreground" />;
    }
    return <Sun {...iconProps} className="text-secondary" />;
  };

  return (
    <motion.div {...animationProps}>
      {getIcon()}
    </motion.div>
  );
}
