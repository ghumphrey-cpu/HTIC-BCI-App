import { motion } from 'framer-motion';
import { FocusState } from '../types';

interface FocusOrbProps {
  state: FocusState;
  size?: 'small' | 'medium' | 'large';
}

const sizeMap = {
  small: 80,
  medium: 160,
  large: 240,
};

const stateColors = {
  focused: {
    inner: 'rgba(168, 85, 247, 0.8)',
    outer: 'rgba(236, 72, 153, 0.4)',
    glow: 'rgba(168, 85, 247, 0.6)',
  },
  neutral: {
    inner: 'rgba(139, 125, 161, 0.6)',
    outer: 'rgba(139, 125, 161, 0.3)',
    glow: 'rgba(139, 125, 161, 0.4)',
  },
  distracted: {
    inner: 'rgba(159, 90, 120, 0.7)',
    outer: 'rgba(159, 90, 120, 0.3)',
    glow: 'rgba(159, 90, 120, 0.5)',
  },
};

export function FocusOrb({ state, size = 'large' }: FocusOrbProps) {
  const orbSize = sizeMap[size];
  const colors = stateColors[state];

  const idleAnimation = {
    scale: [1, 1.05, 1],
    opacity: [0.8, 1, 0.8],
  };

  const focusAnimation = {
    scale: [1, 1.15, 1],
    opacity: [0.8, 1, 0.8],
  };

  const distractedAnimation = {
    scale: [1, 0.95, 1, 0.97, 1],
    opacity: [0.7, 0.5, 0.8, 0.6, 0.7],
  };

  const getAnimation = () => {
    switch (state) {
      case 'focused':
        return focusAnimation;
      case 'distracted':
        return distractedAnimation;
      default:
        return idleAnimation;
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: orbSize * 1.8,
          height: orbSize * 1.8,
          backgroundColor: colors.glow,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: state === 'focused' ? 3 : state === 'distracted' ? 1.5 : 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute rounded-full blur-xl"
        style={{
          width: orbSize * 1.4,
          height: orbSize * 1.4,
          backgroundColor: colors.outer,
        }}
        animate={getAnimation()}
        transition={{
          duration: state === 'focused' ? 2.5 : state === 'distracted' ? 1 : 3.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="relative rounded-full backdrop-blur-sm"
        style={{
          width: orbSize,
          height: orbSize,
          backgroundColor: colors.inner,
          boxShadow: `0 0 ${orbSize / 2}px ${colors.glow}`,
        }}
        animate={getAnimation()}
        transition={{
          duration: state === 'focused' ? 2 : state === 'distracted' ? 0.8 : 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
      </motion.div>
    </div>
  );
}
