import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TypewriterText = ({ texts, colors, speed = 100, deleteSpeed = 50, delay = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  // Default colors if none provided
  const defaultColors = [
    '#915EFF', // Purple
    '#00cea8', // Teal
    '#f12711', // Red
    '#f5af19', // Yellow
    '#56ccf2'  // Blue
  ];
  
  const textColors = colors || defaultColors;

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting && !isWaiting) {
        // Typing
        if (currentText.length < texts[currentTextIndex].length) {
          setCurrentText(texts[currentTextIndex].slice(0, currentText.length + 1));
        } else {
          // Finished typing, wait then start deleting
          setIsWaiting(true);
          setTimeout(() => {
            setIsWaiting(false);
            setIsDeleting(true);
          }, delay);
        }
      } else if (isDeleting) {
        // Deleting
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          // Finished deleting, move to next text
          setIsDeleting(false);
          setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, isWaiting, currentTextIndex, texts, speed, deleteSpeed, delay]);

  return (
    <span className="relative" style={{ fontFamily: 'Inter, sans-serif' }}>
      <span style={{ color: textColors[currentTextIndex] }}>
        {currentText}
      </span>
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        style={{ color: textColors[currentTextIndex] }}
        className="font-bold"
      >
        |
      </motion.span>
    </span>
  );
};

export default TypewriterText;
