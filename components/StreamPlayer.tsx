import { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, Heart, Share2, TrendingUp, Users, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { DynamicGameplayVideo } from './DynamicGameplayVideo';

export function StreamPlayer() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [viewerCount, setViewerCount] = useState(41438);
  const [streamDuration, setStreamDuration] = useState('2h 34m');

  // Simulate dynamic viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 20) - 10);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Live prediction data
  const [predictionData, setPredictionData] = useState({
    question: "Will TenZ get an ACE this round?",
    yesPercentage: 67,
    noPercentage: 33,
    totalBets: 1247,
    timeLeft: 28
  });

  // Update prediction timer
  useEffect(() => {
    const timer = setInterval(() => {
      setPredictionData(prev => ({
        ...prev,
        timeLeft: prev.timeLeft > 0 ? prev.timeLeft - 1 : 30,
        yesPercentage: Math.max(20, Math.min(80, prev.yesPercentage + (Math.random() - 0.5) * 4)),
        noPercentage: 100 - prev.yesPercentage
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#0e0e10] rounded-lg overflow-hidden">
      {/* Video Player */}
      <div className="relative aspect-video bg-black group cursor-pointer overflow-hidden">
        {/* Dynamic Gameplay Video */}
        <DynamicGameplayVideo className="w-full h-full" />
        
        {/* Additional Game UI Overlays */}
        <motion.div 
          className="absolute top-6 left-6 bg-black/70 backdrop-blur-sm px-3 py-2 rounded-lg border border-purple-500/30"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-2">
            <motion.div 
              className="w-2 h-2 bg-green-400 rounded-full"
              animate={{ 
                scale: [1, 1.3, 1],
                boxShadow: ['0 0 0 rgba(34, 197, 94, 0)', '0 0 8px rgba(34, 197, 94, 0.8)', '0 0 0 rgba(34, 197, 94, 0)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-white text-sm font-medium">Round 12 - 6:5</span>
          </div>
        </motion.div>

        {/* Health/Armor UI Simulation */}
        <motion.div 
          className="absolute bottom-6 left-6 flex space-x-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.div 
            className="bg-green-600/80 backdrop-blur-sm px-2 py-1 rounded text-white text-sm font-bold border border-green-500/30"
            whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(34, 197, 94, 0.4)' }}
          >
            HP: 100
          </motion.div>
          <motion.div 
            className="bg-blue-600/80 backdrop-blur-sm px-2 py-1 rounded text-white text-sm font-bold border border-blue-500/30"
            whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)' }}
          >
            ARMOR: 100
          </motion.div>
          <motion.div 
            className="bg-yellow-600/80 backdrop-blur-sm px-2 py-1 rounded text-white text-sm font-bold border border-yellow-500/30"
            whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(234, 179, 8, 0.4)' }}
          >
            $8,700
          </motion.div>
        </motion.div>
        
        {/* Animated Live Badge */}
        <motion.div 
          className="absolute top-4 left-4 bg-[#FF1E1E] px-3 py-1 rounded-full text-white text-sm font-bold flex items-center space-x-2 shadow-lg"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            boxShadow: '0 0 20px rgba(255, 30, 30, 0.6), 0 0 40px rgba(255, 30, 30, 0.3)'
          }}
        >
          <motion.div 
            className="w-2 h-2 bg-white rounded-full"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span>LIVE</span>
        </motion.div>

        {/* Animated Viewer Count */}
        <motion.div 
          className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm flex items-center space-x-2"
          key={viewerCount}
          initial={{ scale: 1.1, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Users className="w-4 h-4" />
          <span>{viewerCount.toLocaleString()} viewers</span>
        </motion.div>

        {/* Dynamic Prediction Overlay */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div 
            className="bg-gradient-to-r from-[#FF1E1E]/90 to-[#FF1E1E]/70 backdrop-blur-md rounded-xl p-4 max-w-lg border border-[#FF1E1E]/30 relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            style={{
              boxShadow: '0 0 30px rgba(255, 30, 30, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            }}
          >
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: [-100, 300] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <motion.div 
                    className="w-2 h-2 bg-white rounded-full"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <span className="text-white font-medium text-sm">LIVE PREDICTION</span>
                </div>
                <div className="flex items-center space-x-2 text-white/80 text-xs">
                  <Clock className="w-3 h-3" />
                  <motion.span 
                    key={predictionData.timeLeft}
                    initial={{ scale: 1.2, color: '#ffffff' }}
                    animate={{ scale: 1, color: predictionData.timeLeft <= 10 ? '#ff4444' : '#ffffff' }}
                    transition={{ duration: 0.2 }}
                  >
                    {predictionData.timeLeft}s
                  </motion.span>
                </div>
              </div>
              
              <div className="text-white font-medium text-base mb-3">
                {predictionData.question}
              </div>

              {/* Prediction Percentages */}
              <div className="flex items-center space-x-4 mb-2">
                <motion.div 
                  className="flex items-center space-x-2"
                  animate={{ scale: predictionData.yesPercentage > 50 ? 1.05 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-green-400 font-bold text-lg">YES</div>
                  <div className="text-white font-bold text-xl">{predictionData.yesPercentage.toFixed(1)}%</div>
                </motion.div>
                
                <motion.div 
                  className="flex items-center space-x-2"
                  animate={{ scale: predictionData.noPercentage > 50 ? 1.05 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-red-400 font-bold text-lg">NO</div>
                  <div className="text-white font-bold text-xl">{predictionData.noPercentage.toFixed(1)}%</div>
                </motion.div>
                
                <div className="ml-auto flex items-center space-x-1 text-white/70 text-xs">
                  <TrendingUp className="w-3 h-3" />
                  <span>{predictionData.totalBets} bets</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-black/30 rounded-full h-2 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                  initial={{ width: '50%' }}
                  animate={{ width: `${predictionData.yesPercentage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Video Controls Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="ghost"
              size="icon"
              className="w-16 h-16 bg-black/60 backdrop-blur-sm hover:bg-black/80 text-white"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
            </Button>
          </motion.div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center space-x-2">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </Button>
            </motion.div>
          </div>
          
          <div className="flex items-center space-x-2">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Settings className="w-5 h-5" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Maximize className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stream Info Bar */}
      <motion.div 
        className="p-3 md:p-4 bg-[#18181b]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 lg:space-y-0">
          <div className="flex items-center space-x-3 lg:space-x-4">
            {/* Streamer Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <Avatar className="w-10 h-10 lg:w-12 lg:h-12 ring-2 ring-[#FF1E1E] ring-offset-2 ring-offset-[#18181b]">
                <AvatarImage src="https://images.unsplash.com/photo-1740252117044-2af197eea287?w=100&h=100&fit=crop&crop=face" />
                <AvatarFallback className="bg-[#1f1f23] text-white">TZ</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#18181b]" />
            </motion.div>

            {/* Stream Details */}
            <div className="flex-1 min-w-0">
              <h2 className="text-white font-medium text-sm lg:text-base leading-tight">
                INSANE VALORANT RANKED GRIND - Road to Radiant! 🔥
              </h2>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <motion.span 
                  className="text-[#FF1E1E] font-medium text-sm"
                  whileHover={{ scale: 1.05 }}
                >
                  TenZ_Official
                </motion.span>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge variant="secondary" className="bg-[#FF1E1E]/10 text-[#FF1E1E] border border-[#FF1E1E]/30 text-xs">
                    VALORANT
                  </Badge>
                </motion.div>
                <span className="text-[#adadb8] text-xs">English</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 lg:gap-4 mt-2 text-xs text-[#adadb8]">
                <span>Radiant • 8 wins streak</span>
                <span className="hidden sm:inline">•</span>
                <span>{streamDuration}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 lg:space-x-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={isFollowing ? "secondary" : "outline"}
                onClick={() => setIsFollowing(!isFollowing)}
                size="sm"
                className={`${
                  isFollowing 
                    ? "bg-[#2a2a2a] text-white border-[#2a2a2a] hover:bg-[#1f1f23]" 
                    : "border-[#FF1E1E] text-[#FF1E1E] hover:bg-[#FF1E1E] hover:text-white"
                } transition-all duration-200`}
                style={{
                  boxShadow: !isFollowing ? '0 0 15px rgba(255, 30, 30, 0.3)' : 'none'
                }}
              >
                <motion.div
                  animate={isFollowing ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Heart className={`w-4 h-4 lg:mr-2 ${isFollowing ? 'fill-current text-[#FF1E1E]' : ''}`} />
                </motion.div>
                <span className="hidden lg:inline">{isFollowing ? 'Following' : 'Follow'}</span>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" size="sm" className="border-[#2a2a2a] text-white hover:bg-[#2a2a2a] hidden sm:flex">
                Subscribe
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="ghost" size="icon" className="text-[#adadb8] hover:text-white">
                <Share2 className="w-4 h-4 lg:w-5 lg:h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}