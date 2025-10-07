import { TwitchHeader } from './components/TwitchHeader';
import { TwitchSidebar } from './components/TwitchSidebar';
import { StreamPlayer } from './components/StreamPlayer';
import { BettingChat } from './components/BettingChat';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f0f23] text-white" style={{ fontFamily: 'Instrument Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif' }}>
      {/* Header */}
      <TwitchHeader />
      
      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
        {/* Left Sidebar - Hidden on mobile */}
        <div className="hidden lg:block">
          <TwitchSidebar />
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-2 sm:p-3 md:p-6 bg-[#0f0f23]">
          <StreamPlayer />
        </div>
        
        {/* Right Chat with Betting - Responsive */}
        <div className="lg:w-80 w-full lg:h-full h-96 lg:border-l border-t lg:border-t-0 border-[#1f1f23]">
          <BettingChat />
        </div>
      </div>
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}