import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface BettorData {
  id: string;
  username: string;
  avatar: string;
  amount: number;
  choice: 'yes' | 'no';
  profit: number;
}

const mockBettors: BettorData[] = [
  {
    id: '1',
    username: 'ProGamer99',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
    amount: 250,
    choice: 'yes',
    profit: 1450
  },
  {
    id: '2',
    username: 'BetMaster',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=face',
    amount: 180,
    choice: 'no',
    profit: 892
  },
  {
    id: '3',
    username: 'ClutchKing',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face',
    amount: 150,
    choice: 'yes',
    profit: 645
  },
  {
    id: '4',
    username: 'RiskTaker',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop&crop=face',
    amount: 120,
    choice: 'no',
    profit: 523
  },
  {
    id: '5',
    username: 'LuckyShot',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b25a4fbb?w=100&h=100&fit=crop&crop=face',
    amount: 95,
    choice: 'yes',
    profit: 301
  },
  {
    id: '6',
    username: 'SafeBet',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    amount: 75,
    choice: 'no',
    profit: 287
  }
];

export function Leaderboard() {
  return (
    <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-4 h-fit">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold text-lg">Top Bettors</h3>
        <div className="text-[#FF1E1E] text-sm font-bold">LIVE</div>
      </div>

      <div className="space-y-3">
        {mockBettors.map((bettor, index) => (
          <div key={bettor.id} className="flex items-center space-x-3 p-2 hover:bg-gray-900/50 rounded-lg transition-colors">
            <div className="flex items-center justify-center w-6 h-6 text-xs font-bold text-gray-400">
              #{index + 1}
            </div>
            
            <Avatar className="w-8 h-8">
              <AvatarImage src={bettor.avatar} alt={bettor.username} />
              <AvatarFallback className="bg-gray-700 text-white text-xs">
                {bettor.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">
                {bettor.username}
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <span 
                  className={`px-2 py-0.5 rounded text-white font-bold ${
                    bettor.choice === 'yes' ? 'bg-green-600' : 'bg-red-600'
                  }`}
                >
                  {bettor.choice.toUpperCase()}
                </span>
                <span className="text-gray-400">${bettor.amount}</span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[#FF1E1E] font-bold text-sm">
                +${bettor.profit}
              </div>
              <div className="text-gray-400 text-xs">
                profit
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-800">
        <div className="text-center">
          <div className="text-gray-400 text-sm mb-2">Total Pool</div>
          <div className="text-white font-bold text-xl">$12,847</div>
          <div className="flex justify-center space-x-4 mt-2 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <span className="text-gray-400">YES: 62%</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-600 rounded-full"></div>
              <span className="text-gray-400">NO: 38%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}