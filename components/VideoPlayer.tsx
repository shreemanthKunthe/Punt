import { unsplash_tool } from '../tools';

interface VideoPlayerProps {
  streamTitle: string;
  streamerName: string;
  viewers: string;
}

export function VideoPlayer({ streamTitle, streamerName, viewers }: VideoPlayerProps) {
  return (
    <div className="relative w-full h-[500px] bg-[#0a0a0a] rounded-lg overflow-hidden">
      {/* Video mockup background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=500&fit=crop')] bg-cover bg-center opacity-70" />
      </div>
      
      {/* Stream overlay info */}
      <div className="absolute top-4 left-4 flex items-center space-x-3">
        <div className="bg-[#FF1E1E] px-2 py-1 rounded text-white text-sm font-bold">
          LIVE
        </div>
        <div className="text-white text-sm">
          {viewers} viewers
        </div>
      </div>

      {/* Stream controls overlay */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
        <div className="text-white">
          <div className="font-bold text-lg">{streamerName}</div>
          <div className="text-gray-300 text-sm">{streamTitle}</div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          </button>
          <button className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2h8a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 3a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13zm-9 3a1 1 0 000 2h.01a1 1 0 100-2H4zm3 0a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      {/* Prediction banner overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
        <div className="bg-[#FF1E1E]/90 backdrop-blur-sm rounded-lg p-4 max-w-md">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-white font-bold text-sm">LIVE PREDICTION</span>
          </div>
          <div className="text-white font-bold text-lg">
            Will I clutch this round?
          </div>
        </div>
      </div>
    </div>
  );
}