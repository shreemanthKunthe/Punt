import { Heart, Users, Gamepad2, TrendingUp } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';

interface Channel {
  id: string;
  username: string;
  game: string;
  viewers: string;
  avatar: string;
  isLive: boolean;
}

const recommendedChannels: Channel[] = [
  {
    id: '1',
    username: 'TenZ',
    game: 'VALORANT',
    viewers: '28.4K',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
    isLive: true
  },
  {
    id: '2',
    username: 'Shroud',
    game: 'CS2',
    viewers: '35.1K',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=face',
    isLive: true
  },
  {
    id: '3',
    username: 'Pokimane',
    game: 'Just Chatting',
    viewers: '18.2K',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b25a4fbb?w=100&h=100&fit=crop&crop=face',
    isLive: true
  },
  {
    id: '4',
    username: 'xQc',
    game: 'Overwatch 2',
    viewers: '42.7K',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    isLive: true
  }
];

const followedChannels: Channel[] = [
  {
    id: '5',
    username: 'sinatraa',
    game: 'VALORANT',
    viewers: '12.3K',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face',
    isLive: true
  },
  {
    id: '6',
    username: 'Subroza',
    game: 'VALORANT',
    viewers: '8.1K',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop&crop=face',
    isLive: true
  }
];

function ChannelCard({ channel }: { channel: Channel }) {
  return (
    <div className="flex items-center space-x-3 p-2 hover:bg-[#1f1f23] rounded-lg cursor-pointer transition-colors group">
      <div className="relative">
        <Avatar className="w-8 h-8">
          <AvatarImage src={channel.avatar} alt={channel.username} />
          <AvatarFallback className="bg-[#1f1f23] text-white text-xs">
            {channel.username.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        {channel.isLive && (
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#FF1E1E] rounded-full border-2 border-[#18181b]"></div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="text-white text-sm font-medium truncate group-hover:text-[#FF1E1E] transition-colors">
          {channel.username}
        </div>
        <div className="text-[#adadb8] text-xs truncate">
          {channel.game}
        </div>
      </div>
      
      {channel.isLive && (
        <div className="text-[#adadb8] text-xs">
          {channel.viewers}
        </div>
      )}
    </div>
  );
}

function SidebarSection({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <div className="flex items-center space-x-2 mb-3 px-2">
        <Icon className="w-4 h-4 text-[#adadb8]" />
        <h3 className="text-[#efeff1] text-sm font-medium uppercase tracking-wide">{title}</h3>
      </div>
      <div className="space-y-1">
        {children}
      </div>
    </div>
  );
}

export function TwitchSidebar() {
  return (
    <div className="w-60 lg:w-60 md:w-48 bg-[#18181b] border-r border-[#1f1f23] h-full p-3 lg:p-4 overflow-y-auto">
      {/* For You Section */}
      <SidebarSection title="For You" icon={Heart}>
        <div className="flex items-center space-x-3 p-2 hover:bg-[#1f1f23] rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 bg-[#FF1E1E] rounded-lg flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-white text-sm font-medium">Live Betting</div>
            <div className="text-[#adadb8] text-xs">Hot predictions</div>
          </div>
          <Badge className="bg-[#FF1E1E] text-white text-xs ml-auto">NEW</Badge>
        </div>
        
        <div className="flex items-center space-x-3 p-2 hover:bg-[#1f1f23] rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 bg-[#FF1E1E] rounded-lg flex items-center justify-center">
            <Gamepad2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-white text-sm font-medium">Browse</div>
            <div className="text-[#adadb8] text-xs">All categories</div>
          </div>
        </div>
      </SidebarSection>

      {/* Followed Channels */}
      <SidebarSection title="Followed Channels" icon={Heart}>
        {followedChannels.map((channel) => (
          <ChannelCard key={channel.id} channel={channel} />
        ))}
        <button className="text-[#FF1E1E] text-sm hover:underline px-2 py-1">
          Show more
        </button>
      </SidebarSection>

      {/* Recommended Channels */}
      <SidebarSection title="Recommended Channels" icon={Users}>
        {recommendedChannels.map((channel) => (
          <ChannelCard key={channel.id} channel={channel} />
        ))}
        <button className="text-[#FF1E1E] text-sm hover:underline px-2 py-1">
          Show more
        </button>
      </SidebarSection>
    </div>
  );
}