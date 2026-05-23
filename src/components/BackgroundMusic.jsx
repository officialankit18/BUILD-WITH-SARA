import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MUSIC_SRC = '/background-music.mp3';
const INITIAL_VOLUME = 0.2025;

const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const audioRef = useRef(null);
  const manuallyPausedRef = useRef(false);

  useEffect(() => {
    const playAudio = async () => {
      if (audioRef.current && !isPlaying && !manuallyPausedRef.current) {
        try {
          audioRef.current.volume = INITIAL_VOLUME;
          await audioRef.current.play();
          setIsPlaying(true);
          setShowPrompt(false);
        } catch (err) {
          // Autoplay blocked
          setIsPlaying(false);
        }
      }
    };

    playAudio();

    // Aggressive interaction listeners for mobile browsers
    const handleInteraction = () => {
      if (!isPlaying && !manuallyPausedRef.current) {
        playAudio();
      }
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('scroll', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('keydown', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);
    document.addEventListener('scroll', handleInteraction);

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('scroll', handleInteraction);
    };
  }, [isPlaying]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        manuallyPausedRef.current = true;
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        manuallyPausedRef.current = false;
        audioRef.current.volume = INITIAL_VOLUME;
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setShowPrompt(false);
        }).catch(() => {
          setIsPlaying(false);
        });
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        autoPlay
        playsInline
        preload="auto"
        style={{ display: 'none' }}
        src={MUSIC_SRC}
        onCanPlay={() => {
          if (audioRef.current) {
            audioRef.current.volume = INITIAL_VOLUME;
          }
        }}
      />

      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        <AnimatePresence>
          {!isPlaying && showPrompt && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 flex items-center gap-2"
            >
              <Music size={14} className="text-primary animate-pulse" />
              <span className="text-xs font-semibold text-gray-700">Tap to play music</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={toggleMusic}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all ${
            isPlaying 
              ? 'bg-gradient-to-br from-primary to-secondary text-white' 
              : 'bg-white text-gray-400 border-2 border-gray-200'
          }`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={isPlaying ? 'playing' : 'muted'}
          >
            {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
          </motion.div>
        </motion.button>
      </div>
    </>
  );
};

export default BackgroundMusic;
