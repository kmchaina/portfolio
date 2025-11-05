import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const FlippingLetter = ({ targetLetter, color }) => {
  const [displayLetter, setDisplayLetter] = useState(targetLetter);
  const [isStopped, setIsStopped] = useState(false);

  useEffect(() => {
    // Stop after 5 seconds
    const stopTimer = setTimeout(() => {
      setIsStopped(true);
      setDisplayLetter(targetLetter);
    }, 5000);

    if (isStopped) {
      return () => clearTimeout(stopTimer);
    }

    const interval = setInterval(() => {
      if (!isStopped) {
        // Pick a random letter from A-Z
        const randomIndex = Math.floor(Math.random() * ALPHABET.length);
        setDisplayLetter(ALPHABET[randomIndex]);
      }
    }, 80); // Change letter every 80ms (much faster)

    return () => {
      clearInterval(interval);
      clearTimeout(stopTimer);
    };
  }, [isStopped, targetLetter]);

  return (
    <span
      style={{
        display: "inline-block",
        overflow: "hidden",
        height: "1em",
        lineHeight: "1em",
        verticalAlign: "top",
        color: color,
        fontFamily: "Space Grotesk, sans-serif",
      }}
    >
      {isStopped ? (
        <span style={{ display: "block" }}>{displayLetter}</span>
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={displayLetter}
            style={{
              display: "block",
            }}
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{
              duration: 0.1,
              ease: "easeInOut",
            }}
          >
            {displayLetter}
          </motion.span>
        </AnimatePresence>
      )}
    </span>
  );
};

const AnimatedName = ({ firstName, lastName, firstNameColor, lastNameColor }) => {
  const firstNameUpper = firstName.toUpperCase();
  const lastNameUpper = lastName.toUpperCase();

  return (
    <span className="inline-block">
      <span style={{ fontFamily: "Space Grotesk, sans-serif" }}>
        {firstNameUpper.split("").map((letter, index) => {
          if (letter === " ") {
            return <span key={`first-space-${index}`}> </span>;
          }
          return <FlippingLetter key={`first-${index}`} targetLetter={letter} color={firstNameColor} />;
        })}
      </span>
      <span className="mx-1"> </span>
      <span style={{ fontFamily: "Space Grotesk, sans-serif" }}>
        {lastNameUpper.split("").map((letter, index) => {
          if (letter === " ") {
            return <span key={`last-space-${index}`}> </span>;
          }
          return <FlippingLetter key={`last-${index}`} targetLetter={letter} color={lastNameColor} />;
        })}
      </span>
    </span>
  );
};

export default AnimatedName;
