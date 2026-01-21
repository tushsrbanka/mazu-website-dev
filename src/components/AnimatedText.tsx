import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const words = [
  { text: 'Fast', color: '#2A6FF9' },
  { text: 'Free', color: '#6A11CB' },
  { text: 'Easy', color: '#EE609C' }
];

export function AnimatedText() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span className="inline-block relative overflow-visible md:overflow-hidden w-" style={{ verticalAlign: 'bottom' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          style={{
            color: words[currentIndex].color,
            display: 'inline-block'
          }}
        >
          {words[currentIndex].text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}