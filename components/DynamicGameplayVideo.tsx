import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface GameplayVideoProps {
  className?: string;
}

export function DynamicGameplayVideo({ className = '' }: GameplayVideoProps) {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isAction, setIsAction] = useState(false);
  const [killFeed, setKillFeed] = useState<string[]>([]);

  // Simulate different gameplay screenshots/frames
  const gameplayFrames = [
    "https://images.unsplash.com/photo-1757774636742-0a5dc7e5c07a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWxvcmFudCUyMGdhbWVwbGF5JTIwc2NyZWVufGVufDF8fHx8MTc1ODk4MDg0MHww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1597049176495-60ca7846c7ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMHNjcmVlbiUyMHZhbG9yYW50fGVufDF8fHx8MTc1ODk4MTA3MXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1579894097903-bf6a37819b79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcHMlMjBnYW1pbmclMjBtb25pdG9yJTIwc2NyZWVufGVufDF8fHx8MTc1ODk4MTA3Nnww&ixlib=rb-4.1.0&q=80&w=1080"
  ];

  const actionMoments = [
    "TenZ eliminated Phoenix with Vandal",
    "SicK eliminated Jett with Phantom", 
    "dapr eliminated Reyna with Operator",
    "zombs eliminated Sage with Sheriff"
  ];

  // Simulate frame changes to create "video" effect
  useEffect(() => {
    const frameInterval = setInterval(() => {
      setCurrentFrame(prev => (prev + 1) % gameplayFrames.length);
    }, 8000); // Change frame every 8 seconds

    return () => clearInterval(frameInterval);
  }, [gameplayFrames.length]);

  // Simulate action moments
  useEffect(() => {
    const actionInterval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance of action
        setIsAction(true);
        const randomAction = actionMoments[Math.floor(Math.random() * actionMoments.length)];
        setKillFeed(prev => [randomAction, ...prev.slice(0, 2)]);
        
        setTimeout(() => setIsAction(false), 1500);
      }
    }, 4000);

    return () => clearInterval(actionInterval);
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Main Gameplay Background */}
      <AnimatePresence mode="wait">
        <motion.img
          key={currentFrame}
          src={gameplayFrames[currentFrame]}
          alt="VALORANT Gameplay"
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </AnimatePresence>

      {/* Screen flash effect during action */}
      <AnimatePresence>
        {isAction && (
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* Crosshair simulation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          className="w-4 h-4 relative"
          animate={isAction ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/70 transform -translate-y-1/2" />
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/70 transform -translate-x-1/2" />
        </motion.div>
      </div>

      {/* Kill Feed */}
      <div className="absolute top-4 right-4 space-y-1">
        <AnimatePresence>
          {killFeed.map((kill, index) => (
            <motion.div
              key={`${kill}-${index}`}
              className="bg-black/70 backdrop-blur-sm px-3 py-1 rounded text-white text-xs font-medium border-l-2 border-red-500"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              💀 {kill}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Ammo Counter (bottom right) */}
      <motion.div 
        className="absolute bottom-6 right-6 bg-black/70 backdrop-blur-sm px-3 py-2 rounded-lg border border-purple-500/30"
        animate={isAction ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <div className="text-white font-bold text-lg">
          <motion.span
            animate={isAction ? { color: ['#ffffff', '#ff4444', '#ffffff'] } : {}}
            transition={{ duration: 0.5 }}
          >
            24
          </motion.span>
          <span className="text-white/60 text-sm"> / 120</span>
        </div>
      </motion.div>

      {/* Minimap Simulation (top left) */}
      <div className="absolute top-6 left-6 w-24 h-24 bg-black/70 backdrop-blur-sm rounded border border-blue-500/30 p-2">
        <div className="w-full h-full bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded relative">
          {/* Player dots */}
          <motion.div 
            className="absolute w-2 h-2 bg-blue-400 rounded-full"
            style={{ top: '60%', left: '40%' }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="absolute w-1 h-1 bg-green-400 rounded-full" style={{ top: '30%', left: '70%' }} />
          <div className="absolute w-1 h-1 bg-green-400 rounded-full" style={{ top: '80%', left: '20%' }} />
          <div className="absolute w-1 h-1 bg-red-400 rounded-full" style={{ top: '40%', left: '80%' }} />
        </div>
      </div>

      {/* Subtle scan lines for CRT effect */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent pointer-events-none"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}