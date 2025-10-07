import { Search, Menu, Bell, Settings, Zap } from 'lucide-react';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import puntLogo from 'figma:asset/f365e72216a494a84d38945375795696b244d97c.png';

export function TwitchHeader() {
  const [balance, setBalance] = useState(1247.50);
  const [notifications, setNotifications] = useState(3);

  // Simulate balance changes
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setBalance(prev => prev + (Math.random() * 20 - 10));
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.header 
      className="bg-[#18181b] border-b border-[#1f1f23] px-4 py-2 flex items-center justify-between relative overflow-hidden"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background gradient */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-[#FF1E1E]/5 via-transparent to-[#FF1E1E]/5"
        animate={{ x: [-100, 100, -100] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      {/* Left section - Logo and Navigation */}
      <div className="flex items-center space-x-6 relative z-10">
        {/* Punt Logo */}
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.img 
            src={puntLogo}
            alt="PUNT"
            className="h-12 w-auto"
            animate={{ 
              filter: ['drop-shadow(0 0 0px rgba(255, 30, 30, 0))', 'drop-shadow(0 0 8px rgba(255, 30, 30, 0.4))', 'drop-shadow(0 0 0px rgba(255, 30, 30, 0))']
            }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>
        
        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-white hover:text-[#FF1E1E] transition-colors">Browse</a>
          <a href="#" className="text-[#adadb8] hover:text-white transition-colors">Esports</a>
          <a href="#" className="text-[#adadb8] hover:text-white transition-colors">Music</a>
          <a href="#" className="text-[#adadb8] hover:text-white transition-colors">More</a>
        </nav>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-md mx-3 lg:mx-6 hidden sm:block">
        <div className="relative">
          <Input
            placeholder="Search for games, streamers, or bets..."
            className="bg-[#1f1f23] border-[#1f1f23] text-white placeholder-[#adadb8] focus:border-[#FF1E1E] pr-10"
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#adadb8] w-4 h-4" />
        </div>
      </div>

      {/* Right section - User actions */}
      <div className="flex items-center space-x-2 lg:space-x-4">
        {/* Betting Balance */}
        <motion.div 
          className="hidden lg:flex items-center space-x-2 bg-[#1f1f23] px-3 py-2 rounded-lg border border-[#2a2a2a] relative overflow-hidden"
          key={balance}
          initial={{ scale: 1.05, boxShadow: '0 0 15px rgba(34, 197, 94, 0.4)' }}
          animate={{ scale: 1, boxShadow: '0 0 0 rgba(34, 197, 94, 0)' }}
          transition={{ duration: 0.5 }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: '0 0 20px rgba(255, 30, 30, 0.3)',
            borderColor: 'rgba(255, 30, 30, 0.5)'
          }}
        >
          <motion.div 
            className="w-2 h-2 bg-green-500 rounded-full"
            animate={{ 
              scale: [1, 1.3, 1],
              boxShadow: ['0 0 0 rgba(34, 197, 94, 0)', '0 0 8px rgba(34, 197, 94, 0.6)', '0 0 0 rgba(34, 197, 94, 0)']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-white font-bold">${balance.toFixed(2)}</span>
        </motion.div>

        {/* Search Icon (mobile) */}
        <Button variant="ghost" size="icon" className="sm:hidden text-[#adadb8] hover:text-white">
          <Search className="w-5 h-5" />
        </Button>

        {/* Menu (mobile) */}
        <Button variant="ghost" size="icon" className="lg:hidden text-[#adadb8] hover:text-white">
          <Menu className="w-5 h-5" />
        </Button>

        {/* Notifications */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button variant="ghost" size="icon" className="text-[#adadb8] hover:text-white relative hidden sm:flex">
            <Bell className="w-5 h-5" />
            <motion.div 
              className="absolute -top-1 -right-1 w-3 h-3 bg-[#FF1E1E] rounded-full flex items-center justify-center"
              animate={{ 
                scale: [1, 1.3, 1],
                boxShadow: ['0 0 0 rgba(255, 30, 30, 0)', '0 0 8px rgba(255, 30, 30, 0.6)', '0 0 0 rgba(255, 30, 30, 0)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-white text-[8px] font-bold">{notifications}</span>
            </motion.div>
          </Button>
        </motion.div>

        {/* Settings */}
        <Button variant="ghost" size="icon" className="text-[#adadb8] hover:text-white hidden md:flex">
          <Settings className="w-5 h-5" />
        </Button>

        {/* Profile */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Avatar className="w-8 h-8 cursor-pointer ring-2 ring-transparent hover:ring-[#FF1E1E] transition-all duration-200">
            <AvatarImage src="https://images.unsplash.com/photo-1740252117044-2af197eea287?w=100&h=100&fit=crop&crop=face" />
            <AvatarFallback className="bg-[#1f1f23] text-white">U</AvatarFallback>
          </Avatar>
        </motion.div>
      </div>
    </motion.header>
  );
}