import { Search, Bell, User } from 'lucide-react';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function Header() {
  return (
    <header className="bg-[#0a0a0a] border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#FF1E1E] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-white font-bold text-xl">PUNT</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-white hover:text-[#FF1E1E] transition-colors font-medium">
              Live Streams
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Sports
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Casino
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              Leaderboard
            </a>
          </nav>
        </div>

        {/* Search */}
        <div className="hidden md:block flex-1 max-w-md mx-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search streams, games, bets..."
              className="pl-10 bg-gray-900 border-gray-700 text-white placeholder-gray-400 focus:border-[#FF1E1E]"
            />
          </div>
        </div>

        {/* User actions */}
        <div className="flex items-center space-x-4">
          {/* Balance */}
          <div className="hidden sm:flex items-center space-x-2 bg-gray-900 px-3 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-white font-bold">$1,247.50</span>
          </div>

          {/* Notifications */}
          <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#FF1E1E] rounded-full"></div>
          </button>

          {/* Profile */}
          <Avatar className="w-8 h-8 cursor-pointer">
            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" />
            <AvatarFallback className="bg-gray-700 text-white">
              <User className="w-4 h-4" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}