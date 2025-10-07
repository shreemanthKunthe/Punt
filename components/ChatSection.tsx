import imgImage15 from "figma:asset/4bc247da120fbe2f768af2bbfeebff4e656993a6.png";
import imgImage16 from "figma:asset/ab8ec231fda7e6ff7629934f7bc244497e68029e.png";
import imgImage17 from "figma:asset/c27fc45b3ea41cdc1397638a652b5d69c1cefd59.png";
import imgImage18 from "figma:asset/ec45b9dd9a247e61f1885f3f6961971c74646994.png";
import imgImage19 from "figma:asset/55570b40f54784bf98d92c24ad4fe7f05dd09e34.png";
import imgImage20 from "figma:asset/d24a9ead42dd46fcef6487eca320f83804dad4cd.png";
import imgImage21 from "figma:asset/2e83164454f55914119b19a8adc866681aac2933.png";
import imgImage22 from "figma:asset/b91a4179997a421b28796e9a2e14da18b446e329.png";
import imgImage23 from "figma:asset/40eb604a39257e94af864d2affb8f6b3e1041c0b.png";
import imgImage24 from "figma:asset/613d75663ee2c1e4b34790fff8c92de7d2e0149c.png";
import imgImage25 from "figma:asset/7d4eb18404dd76e072475291743a7aa777c4d125.png";

interface BetMessage {
  id: string;
  username: string;
  avatar: string;
  userColor: string;
  message: string;
  timestamp: string;
  betAmount?: number;
  betChoice?: 'yes' | 'no';
}

const betMessages: BetMessage[] = [
  {
    id: '1',
    username: 'ProGamer99',
    avatar: imgImage24,
    userColor: '#b64647',
    message: 'All in on YES! EZ clutch incoming 🔥',
    timestamp: '01:07AM',
    betAmount: 250,
    betChoice: 'yes'
  },
  {
    id: '2',
    username: 'BetMaster',
    avatar: imgImage25,
    userColor: '#bd4546',
    message: 'nah this is risky, going NO',
    timestamp: '01:07AM',
    betAmount: 180,
    betChoice: 'no'
  },
  {
    id: '3',
    username: 'ClutchKing',
    avatar: imgImage24,
    userColor: '#79a02c',
    message: 'YES $100 let\'s gooo!',
    timestamp: '01:07AM',
    betAmount: 100,
    betChoice: 'yes'
  },
  {
    id: '4',
    username: 'RiskTaker',
    avatar: imgImage25,
    userColor: '#7052be',
    message: 'betting the house on this one',
    timestamp: '01:07AM',
    betAmount: 500,
    betChoice: 'yes'
  }
];

function ChatHeader() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] bottom-[915.67px] h-[41.329px] right-[-2.37px] w-[306.374px]" data-name="Groups">
      <div className="absolute bottom-[14.38px] right-[14.38px] size-[14.375px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage15} />
      </div>
      <div className="absolute bottom-[21.11px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[15.274px] justify-center leading-[0] not-italic right-[194.97px] text-[#a2a5ae] text-[11.5px] translate-x-[100%] translate-y-[50%] w-[86.252px]">
        <p className="leading-[normal]">LIVE BETS</p>
      </div>
      <div className="absolute bottom-[14.38px] h-[10.781px] right-[275.83px] w-[14.375px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage16} />
      </div>
    </div>
  );
}

function ChatControls() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] bottom-0 h-[44.643px] right-[0.89px] w-[298.214px]" data-name="Groups">
      {/* Chat Button */}
      <div className="absolute bg-[#9147ff] bottom-[2.68px] h-[26.786px] right-[2.68px] rounded-[2.232px] w-[44.643px]">
        <div className="absolute bottom-[17.41px] flex flex-col font-['Inter:Bold',_sans-serif] font-bold h-[13.393px] justify-center leading-[0] not-italic right-[39.29px] text-[#e2d1ff] text-[11.786px] translate-x-[100%] translate-y-[50%] w-[28.571px]">
          <p className="leading-[normal]">Chat</p>
        </div>
      </div>
      
      {/* Betting Stats */}
      <div className="absolute bottom-[14.29px] right-[62.5px] size-[14.286px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage17} />
      </div>
      <div className="absolute bottom-[14.29px] h-[14.286px] right-[87.5px] w-[17.857px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage18} />
      </div>
      
      {/* Bet Counts */}
      <div className="absolute bottom-[23.21px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[14.286px] justify-center leading-[0] not-italic right-[222.77px] text-[#878790] text-[10.893px] text-center translate-x-[50%] translate-y-[50%] w-[9.821px]">
        <p className="leading-[normal]">62</p>
      </div>
      <div className="absolute bottom-[12.5px] right-[231.25px] size-[17.857px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage19} />
      </div>
      <div className="absolute bottom-[22.32px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[14.286px] justify-center leading-[0] not-italic right-[257.59px] text-[#86868f] text-[10.893px] text-center translate-x-[50%] translate-y-[50%] w-[9.821px]">
        <p className="leading-[normal]">38</p>
      </div>
      <div className="absolute bottom-[14.29px] h-[14.286px] right-[268.75px] w-[12.5px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage20} />
      </div>
    </div>
  );
}

function ChatInput() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] bottom-[-0.89px] h-[36.607px] right-[-3.57px] w-[293.75px]" data-name="Groups">
      <div className="absolute bg-[#17171a] bottom-0 h-[34.821px] right-0 w-[285.714px]" data-name="Background">
        <div aria-hidden="true" className="absolute border-[#656569] border-[0.893px] border-solid inset-0 pointer-events-none" />
      </div>
      <div className="absolute bottom-[18.75px] flex flex-col font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[17.857px] justify-center leading-[0] not-italic right-[17.86px] text-[#c9c9cb] text-[19.375px] text-center translate-x-[50%] translate-y-[50%] w-[19.643px]">
        <p className="leading-[normal]">$</p>
      </div>
      <div className="absolute bottom-[10.71px] right-[37.5px] size-[14.286px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage21} />
      </div>
      <div className="absolute bottom-[17.41px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold h-[15.179px] justify-center leading-[0] right-[250.89px] text-[#828283] text-[11.25px] translate-x-[100%] translate-y-[50%] w-[92.857px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Place your bet...</p>
      </div>
      <div className="absolute bottom-[8.04px] right-[258.93px] rounded-[1.562px] size-[17.857px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[1.562px] size-full" src={imgImage22} />
      </div>
    </div>
  );
}

function BetMessage({ message }: { message: BetMessage }) {
  return (
    <div className="flex items-start space-x-2 mb-3 p-2 hover:bg-gray-900/30 rounded">
      <img 
        src={message.avatar} 
        alt={message.username}
        className="w-4 h-4 rounded-full"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 text-xs">
          <span 
            className="font-bold"
            style={{ color: message.userColor }}
          >
            {message.username}
          </span>
          {message.betAmount && (
            <span className={`px-1.5 py-0.5 rounded text-white text-xs font-bold ${
              message.betChoice === 'yes' ? 'bg-green-600' : 'bg-red-600'
            }`}>
              {message.betChoice?.toUpperCase()} ${message.betAmount}
            </span>
          )}
          <span className="text-gray-500 text-xs">{message.timestamp}</span>
        </div>
        <p className="text-gray-300 text-xs mt-1">{message.message}</p>
      </div>
    </div>
  );
}

function BettingModeToggle() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] bottom-[35.71px] h-[28.571px] right-[-1.79px] w-[292.857px]" data-name="Groups">
      <div className="absolute bottom-[14.73px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold h-[15.179px] justify-center leading-[0] right-[254.46px] text-[#81818a] text-[11.518px] translate-x-[100%] translate-y-[50%] w-[161.607px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">Betting Mode Active</p>
      </div>
      <div className="absolute bottom-[8.04px] right-[264.29px] size-[12.5px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage23} />
      </div>
    </div>
  );
}

export function ChatSection() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] bottom-[224.68px] h-[672.321px] right-[-0.57px] w-[303.571px]" data-name="Groups">
      <ChatHeader />
      <ChatControls />
      <ChatInput />
      <BettingModeToggle />
      
      {/* Chat Messages Container */}
      <div className="absolute bottom-[70px] top-[50px] left-[10px] right-[10px] overflow-y-auto">
        <div className="space-y-2">
          {betMessages.map((message) => (
            <BetMessage key={message.id} message={message} />
          ))}
          
          {/* Live betting activity indicator */}
          <div className="text-center py-3">
            <div className="inline-flex items-center space-x-2 bg-[#FF1E1E]/20 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-[#FF1E1E] rounded-full animate-pulse" />
              <span className="text-[#FF1E1E] text-xs font-bold">
                Live betting in progress...
              </span>
            </div>
          </div>
          
          {/* Total pool info */}
          <div className="text-center py-2 border-t border-gray-700">
            <div className="text-gray-400 text-xs mb-1">Total Pool</div>
            <div className="text-white font-bold">$12,847</div>
            <div className="flex justify-center space-x-3 mt-1 text-xs">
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
    </div>
  );
}