import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Send, Settings, DollarSign, TrendingUp, Users, Activity, Flame, Zap, CheckCircle, XCircle, Clock, Wallet, CreditCard, ArrowUpRight, AlertTriangle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Progress } from './ui/progress';
import { toast } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: string;
  isBet?: boolean;
  betAmount?: number;
  betChoice?: 'yes' | 'no';
  userColor?: string;
}

interface OddsHistory {
  timestamp: number;
  yesOdds: number;
  noOdds: number;
}

interface Bet {
  id: string;
  amount: number;
  choice: 'yes' | 'no';
  odds: number;
  timestamp: Date;
  status: 'pending' | 'processing' | 'active' | 'won' | 'lost' | 'cancelled';
  potentialPayout: number;
  actualPayout?: number;
  transactionId?: string;
}

interface PayoutState {
  isProcessing: boolean;
  stage: 'confirmation' | 'payment' | 'validation' | 'completed' | 'failed';
  progress: number;
  message: string;
}

const chatMessages: ChatMessage[] = [
  {
    id: '1',
    username: 'ProGamer99',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
    message: 'EZ headshot incoming!',
    timestamp: '2:34',
    userColor: '#ff6b6b',
    isBet: true,
    betAmount: 50,
    betChoice: 'yes'
  },
  {
    id: '2',
    username: 'BetMaster',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=face',
    message: 'TenZ is insane with the aim',
    timestamp: '2:33',
    userColor: '#4ecdc4'
  },
  {
    id: '3',
    username: 'ClutchKing',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face',
    message: 'Going all in on NO, this angle is tough',
    timestamp: '2:32',
    userColor: '#45b7d1',
    isBet: true,
    betAmount: 120,
    betChoice: 'no'
  },
  {
    id: '4',
    username: 'ValorantFan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    message: 'POGGERS',
    timestamp: '2:31',
    userColor: '#96ceb4'
  }
];

export function BettingChat() {
  const [isBettingExpanded, setIsBettingExpanded] = useState(false);
  const [betAmount, setBetAmount] = useState([25]);
  const [selectedBet, setSelectedBet] = useState<'yes' | 'no' | null>(null);
  const [chatInput, setChatInput] = useState('');
  
  // Real-time odds state
  const [yesOdds, setYesOdds] = useState(1.85);
  const [noOdds, setNoOdds] = useState(2.15);
  const [oddsHistory, setOddsHistory] = useState<OddsHistory[]>([]);
  const [oddsAnimation, setOddsAnimation] = useState({ yes: false, no: false });
  
  // Crowd stats
  const [totalPool, setTotalPool] = useState(8247);
  const [totalBettors, setTotalBettors] = useState(423);
  const [yesPercentage, setYesPercentage] = useState(58.3);
  const [recentBets, setRecentBets] = useState<number[]>([]);

  // User account and betting state
  const [userBalance, setUserBalance] = useState(1250.50);
  const [activeBets, setActiveBets] = useState<Bet[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [payoutState, setPayoutState] = useState<PayoutState>({
    isProcessing: false,
    stage: 'confirmation',
    progress: 0,
    message: ''
  });

  // Prediction resolution simulation
  const [predictionResolved, setPredictionResolved] = useState(false);
  const [predictionResult, setPredictionResult] = useState<'yes' | 'no' | null>(null);

  // Simulate real-time odds changes
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate realistic odds movement
      const yesChange = (Math.random() - 0.5) * 0.05;
      const noChange = (Math.random() - 0.5) * 0.05;
      
      const newYesOdds = Math.max(1.2, Math.min(3.0, yesOdds + yesChange));
      const newNoOdds = Math.max(1.2, Math.min(3.0, noOdds + noChange));
      
      setYesOdds(prev => {
        const updated = Math.max(1.2, Math.min(3.0, prev + yesChange));
        if (Math.abs(updated - prev) > 0.02) {
          setOddsAnimation(prev => ({ ...prev, yes: true }));
          setTimeout(() => setOddsAnimation(prev => ({ ...prev, yes: false })), 300);
        }
        return updated;
      });
      
      setNoOdds(prev => {
        const updated = Math.max(1.2, Math.min(3.0, prev + noChange));
        if (Math.abs(updated - prev) > 0.02) {
          setOddsAnimation(prev => ({ ...prev, no: true }));
          setTimeout(() => setOddsAnimation(prev => ({ ...prev, no: false })), 300);
        }
        return updated;
      });
      
      // Update odds history for mini chart
      setOddsHistory(prev => {
        const newHistory = [...prev, { 
          timestamp: Date.now(), 
          yesOdds: newYesOdds, 
          noOdds: newNoOdds 
        }];
        return newHistory.slice(-15); // Keep last 15 data points
      });
      
      // Simulate crowd stats changes (less frequent)
      if (Math.random() > 0.8) {
        setTotalPool(prev => prev + Math.floor(Math.random() * 150) + 25);
        setTotalBettors(prev => prev + Math.floor(Math.random() * 2) + 1);
        setYesPercentage(prev => Math.max(20, Math.min(80, prev + (Math.random() - 0.5) * 2)));
        
        // Add recent bet animation (less frequent)
        if (Math.random() > 0.7) {
          const newBet = Math.floor(Math.random() * 300) + 25;
          setRecentBets(prev => [newBet, ...prev.slice(0, 1)]);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [yesOdds, noOdds]);

  // Simulate prediction resolution after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const result = Math.random() > 0.5 ? 'yes' : 'no';
      setPredictionResult(result);
      setPredictionResolved(true);
      
      // Process payouts for winning bets
      processPayouts(result);
      
      toast.success(`Prediction resolved: ${result.toUpperCase()}! Processing payouts...`);
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const processPayouts = async (result: 'yes' | 'no') => {
    const winningBets = activeBets.filter(bet => bet.choice === result && bet.status === 'active');
    
    for (const bet of winningBets) {
      const payout = bet.amount * bet.odds;
      
      // Update bet status
      setActiveBets(prev => prev.map(b => 
        b.id === bet.id 
          ? { ...b, status: 'won', actualPayout: payout }
          : b.choice !== result 
            ? { ...b, status: 'lost' }
            : b
      ));

      // Add to user balance with animation
      setTimeout(() => {
        setUserBalance(prev => prev + payout);
        toast.success(`🎉 Payout received: $${payout.toFixed(2)}!`, {
          duration: 4000,
          action: {
            label: 'View',
            onClick: () => console.log('View transaction')
          }
        });
      }, 1000);
    }

    // Mark losing bets
    setActiveBets(prev => prev.map(bet => 
      bet.choice !== result && bet.status === 'active'
        ? { ...bet, status: 'lost' }
        : bet
    ));
  };

  const handlePlaceBet = () => {
    if (selectedBet && betAmount[0] <= userBalance) {
      setShowConfirmation(true);
    } else if (betAmount[0] > userBalance) {
      toast.error('Insufficient balance!', {
        description: `You need $${(betAmount[0] - userBalance).toFixed(2)} more to place this bet.`
      });
    }
  };

  const confirmBet = async () => {
    if (!selectedBet) return;

    setPayoutState({
      isProcessing: true,
      stage: 'payment',
      progress: 0,
      message: 'Processing payment...'
    });

    // Simulate payment processing
    const stages = [
      { stage: 'payment' as const, progress: 25, message: 'Validating payment method...', delay: 1000 },
      { stage: 'validation' as const, progress: 50, message: 'Securing transaction...', delay: 1500 },
      { stage: 'validation' as const, progress: 75, message: 'Placing bet...', delay: 1000 },
      { stage: 'completed' as const, progress: 100, message: 'Bet placed successfully!', delay: 800 }
    ];

    for (const { stage, progress, message, delay } of stages) {
      await new Promise(resolve => setTimeout(resolve, delay));
      setPayoutState(prev => ({ ...prev, stage, progress, message }));
    }

    // Create new bet
    const currentOdds = selectedBet === 'yes' ? yesOdds : noOdds;
    const newBet: Bet = {
      id: `bet_${Date.now()}`,
      amount: betAmount[0],
      choice: selectedBet,
      odds: currentOdds,
      timestamp: new Date(),
      status: 'active',
      potentialPayout: betAmount[0] * currentOdds,
      transactionId: `tx_${Math.random().toString(36).substr(2, 9)}`
    };

    // Deduct from balance and add bet
    setUserBalance(prev => prev - betAmount[0]);
    setActiveBets(prev => [...prev, newBet]);

    // Show success toast
    toast.success('Bet placed successfully!', {
      description: `$${betAmount[0]} on ${selectedBet.toUpperCase()} at ${currentOdds.toFixed(2)}x odds`,
      action: {
        label: 'View Bet',
        onClick: () => console.log('View bet details', newBet)
      }
    });

    // Reset states
    setTimeout(() => {
      setShowConfirmation(false);
      setPayoutState({
        isProcessing: false,
        stage: 'confirmation',
        progress: 0,
        message: ''
      });
      setSelectedBet(null);
      setBetAmount([25]);
      setIsBettingExpanded(false);
    }, 2000);
  };

  const getCurrentOdds = () => selectedBet === 'yes' ? yesOdds : noOdds;
  const getPotentialPayout = () => betAmount[0] * getCurrentOdds();

  // Mini odds chart component
  const OddsChart = () => {
    if (oddsHistory.length < 2) return null;
    
    const maxOdds = Math.max(...oddsHistory.map(h => Math.max(h.yesOdds, h.noOdds)));
    const minOdds = Math.min(...oddsHistory.map(h => Math.min(h.yesOdds, h.noOdds)));
    const range = maxOdds - minOdds || 1;
    
    return (
      <div className="h-6 flex items-end space-x-[1px] overflow-hidden bg-[#1f1f23]/30 rounded px-1">
        {oddsHistory.slice(-12).map((point, index) => {
          const yesHeight = ((point.yesOdds - minOdds) / range) * 100;
          const noHeight = ((point.noOdds - minOdds) / range) * 100;
          return (
            <div key={index} className="flex flex-col justify-end h-full space-y-[1px] min-w-[2px]">
              <div 
                className="bg-green-500/70 rounded-[1px]" 
                style={{ height: `${Math.max(yesHeight, 10)}%` }}
              />
              <div 
                className="bg-red-500/70 rounded-[1px]" 
                style={{ height: `${Math.max(noHeight, 10)}%` }}
              />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full lg:w-80 bg-[#18181b] border-l border-[#1f1f23] h-full flex flex-col">
      {/* User Balance Header */}
      <motion.div 
        className="p-3 bg-[#0e0e10] border-b border-[#1f1f23] flex items-center justify-between"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center space-x-2">
          <Wallet className="w-4 h-4 text-[#FF1E1E]" />
          <span className="text-[#adadb8] text-sm">Balance:</span>
          <motion.span 
            className="text-white font-bold"
            key={userBalance}
            initial={{ scale: 1.1, color: '#FF1E1E' }}
            animate={{ scale: 1, color: '#ffffff' }}
            transition={{ duration: 0.3 }}
          >
            ${userBalance.toFixed(2)}
          </motion.span>
        </div>
        {activeBets.length > 0 && (
          <Badge variant="outline" className="text-xs">
            {activeBets.filter(bet => bet.status === 'active').length} Active
          </Badge>
        )}
      </motion.div>

      {/* Professional Betting Prediction Panel */}
      <motion.div 
        className="bg-[#0e0e10] border-b border-[#1f1f23]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Prediction Header */}
        <motion.div 
          className="p-4 bg-gradient-to-r from-[#FF1E1E]/8 to-transparent border-l-4 border-[#FF1E1E] relative overflow-hidden"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          {/* Animated background glow */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-[#FF1E1E]/5 to-transparent"
            animate={{ x: [-100, 300] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <div className="flex items-center justify-between mb-3 relative z-10">
            <div className="flex items-center space-x-2">
              <motion.div 
                className="w-2 h-2 bg-[#FF1E1E] rounded-full"
                animate={{ 
                  scale: [1, 1.3, 1],
                  boxShadow: ['0 0 0 rgba(255, 30, 30, 0)', '0 0 10px rgba(255, 30, 30, 0.8)', '0 0 0 rgba(255, 30, 30, 0)']
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-[#FF1E1E] font-medium text-xs uppercase tracking-wide">
                {predictionResolved ? 'Resolved' : 'Live Prediction'}
              </span>
              {!predictionResolved && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Flame className="w-3 h-3 text-[#FF1E1E]" />
                </motion.div>
              )}
              {predictionResolved && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="w-3 h-3 text-green-400" />
                </motion.div>
              )}
            </div>
            <div className="flex items-center space-x-3 text-xs">
              <motion.div 
                className="flex items-center space-x-1"
                key={totalBettors}
                initial={{ scale: 1.1, color: '#FF1E1E' }}
                animate={{ scale: 1, color: '#ffffff' }}
                transition={{ duration: 0.3 }}
              >
                <Users className="w-3 h-3 text-[#adadb8]" />
                <span className="text-white font-medium">{totalBettors.toLocaleString()}</span>
              </motion.div>
              <OddsChart />
            </div>
          </div>
          
          <h3 className="text-white font-medium text-base mb-3">
            Will he hit this headshot?
            {predictionResolved && (
              <motion.span 
                className={`ml-2 font-bold ${predictionResult === 'yes' ? 'text-green-400' : 'text-red-400'}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                - {predictionResult?.toUpperCase()}!
              </motion.span>
            )}
          </h3>

          {/* Professional Stats Display */}
          <div className="mb-4 p-3 bg-[#1f1f23]/40 rounded-lg border border-[#2a2a2a]">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[#adadb8] text-xs font-medium">Market Distribution</span>
              <div className="flex items-center space-x-1">
                <Activity className="w-3 h-3 text-[#FF1E1E]" />
                <span className={`text-xs font-medium ${predictionResolved ? 'text-green-400' : 'text-[#FF1E1E]'}`}>
                  {predictionResolved ? 'Resolved' : 'Active'}
                </span>
              </div>
            </div>
            
            <div className="w-full bg-[#0a0a0a] rounded-full h-2 overflow-hidden border border-[#1f1f23]">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-green-400 transition-all duration-1000"
                style={{ width: `${yesPercentage}%` }}
              />
            </div>
            
            <div className="flex justify-between mt-2 text-xs">
              <span className="text-green-400 font-medium">{yesPercentage.toFixed(1)}% YES</span>
              <span className="text-red-400 font-medium">{(100 - yesPercentage).toFixed(1)}% NO</span>
            </div>
          </div>

          {/* Professional Betting Options */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <motion.button
              onClick={() => !predictionResolved && setSelectedBet('yes')}
              disabled={predictionResolved}
              className={`p-3 rounded-lg border transition-all duration-200 group relative overflow-hidden ${
                predictionResolved
                  ? 'border-[#2a2a2a] opacity-50 cursor-not-allowed'
                  : selectedBet === 'yes'
                    ? 'border-[#FF1E1E] bg-[#FF1E1E]/5 shadow-md'
                    : 'border-[#2a2a2a] hover:border-[#FF1E1E]/30 hover:bg-[#FF1E1E]/3'
              }`}
              whileHover={!predictionResolved ? { scale: 1.02, y: -2 } : {}}
              whileTap={!predictionResolved ? { scale: 0.98 } : {}}
              animate={oddsAnimation.yes ? { 
                scale: [1, 1.05, 1],
                boxShadow: ['0 0 0 rgba(34, 197, 94, 0)', '0 0 20px rgba(34, 197, 94, 0.6)', '0 0 0 rgba(34, 197, 94, 0)']
              } : {}}
              transition={{ duration: 0.3 }}
              style={selectedBet === 'yes' ? {
                boxShadow: '0 0 20px rgba(255, 30, 30, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              } : {}}
            >
              {selectedBet === 'yes' && !predictionResolved && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF1E1E]/20 to-transparent"
                  animate={{ x: [-100, 200] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              )}
              <div className="text-center relative z-10">
                <div className="text-white font-medium text-sm mb-1 flex items-center justify-center space-x-1">
                  <span>YES</span>
                  {selectedBet === 'yes' && !predictionResolved && <Zap className="w-3 h-3 text-green-400" />}
                  {predictionResolved && predictionResult === 'yes' && <CheckCircle className="w-3 h-3 text-green-400" />}
                </div>
                <motion.div 
                  className={`text-[#FF1E1E] font-bold text-lg transition-all duration-200 ${
                    oddsAnimation.yes ? 'text-green-400' : ''
                  }`}
                  animate={oddsAnimation.yes ? { scale: [1, 1.2, 1] } : {}}
                >
                  {yesOdds.toFixed(2)}x
                </motion.div>
              </div>
            </motion.button>
            
            <motion.button
              onClick={() => !predictionResolved && setSelectedBet('no')}
              disabled={predictionResolved}
              className={`p-3 rounded-lg border transition-all duration-200 group relative overflow-hidden ${
                predictionResolved
                  ? 'border-[#2a2a2a] opacity-50 cursor-not-allowed'
                  : selectedBet === 'no'
                    ? 'border-[#FF1E1E] bg-[#FF1E1E]/5 shadow-md'
                    : 'border-[#2a2a2a] hover:border-[#FF1E1E]/30 hover:bg-[#FF1E1E]/3'
              }`}
              whileHover={!predictionResolved ? { scale: 1.02, y: -2 } : {}}
              whileTap={!predictionResolved ? { scale: 0.98 } : {}}
              animate={oddsAnimation.no ? { 
                scale: [1, 1.05, 1],
                boxShadow: ['0 0 0 rgba(239, 68, 68, 0)', '0 0 20px rgba(239, 68, 68, 0.6)', '0 0 0 rgba(239, 68, 68, 0)']
              } : {}}
              transition={{ duration: 0.3 }}
              style={selectedBet === 'no' ? {
                boxShadow: '0 0 20px rgba(255, 30, 30, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              } : {}}
            >
              {selectedBet === 'no' && !predictionResolved && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF1E1E]/20 to-transparent"
                  animate={{ x: [-100, 200] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
              )}
              <div className="text-center relative z-10">
                <div className="text-white font-medium text-sm mb-1 flex items-center justify-center space-x-1">
                  <span>NO</span>
                  {selectedBet === 'no' && !predictionResolved && <Zap className="w-3 h-3 text-red-400" />}
                  {predictionResolved && predictionResult === 'no' && <CheckCircle className="w-3 h-3 text-green-400" />}
                </div>
                <motion.div 
                  className={`text-[#FF1E1E] font-bold text-lg transition-all duration-200 ${
                    oddsAnimation.no ? 'text-red-400' : ''
                  }`}
                  animate={oddsAnimation.no ? { scale: [1, 1.2, 1] } : {}}
                >
                  {noOdds.toFixed(2)}x
                </motion.div>
              </div>
            </motion.button>
          </div>

          {/* Recent Activity - More subtle */}
          <AnimatePresence>
            {recentBets.length > 0 && (
              <motion.div 
                className="mb-3 flex justify-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex space-x-2">
                  {recentBets.map((bet, index) => (
                    <motion.div 
                      key={index}
                      className="text-xs px-2 py-1 rounded-full bg-[#FF1E1E]/10 text-[#FF1E1E] font-medium border border-[#FF1E1E]/20 relative overflow-hidden"
                      initial={{ scale: 0, y: 20, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={{ scale: 0, y: -20, opacity: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      style={{
                        boxShadow: '0 0 10px rgba(255, 30, 30, 0.3)'
                      }}
                    >
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF1E1E]/30 to-transparent"
                        animate={{ x: [-50, 100] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      />
                      <span className="relative z-10">+${bet}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Expand Betting Controls */}
          {!predictionResolved && (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="ghost"
                onClick={() => setIsBettingExpanded(!isBettingExpanded)}
                className="w-full text-[#adadb8] hover:text-white hover:bg-[#1f1f23] text-sm border border-[#2a2a2a] hover:border-[#FF1E1E]/30 transition-all duration-200 flex items-center justify-center"
                style={selectedBet ? {
                  boxShadow: '0 0 15px rgba(255, 30, 30, 0.3)',
                  borderColor: 'rgba(255, 30, 30, 0.5)'
                } : {}}
              >
                <motion.div
                  animate={{ rotate: isBettingExpanded ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="mr-2"
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
                <span>
                  {isBettingExpanded ? 'Hide Betting Options' : 'Place Bet'}
                </span>
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Expanded Betting Controls */}
        <AnimatePresence>
          {isBettingExpanded && !predictionResolved && (
            <motion.div 
              className="p-4 bg-[#1f1f23] border-t border-[#2a2a2a]"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {/* Bet Amount Slider */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-white font-medium text-sm">Bet Amount</label>
                  <div className="text-[#FF1E1E] font-bold">
                    ${betAmount[0]}
                  </div>
                </div>
                <div className="px-1">
                  <Slider
                    value={betAmount}
                    onValueChange={setBetAmount}
                    max={Math.min(500, userBalance)}
                    min={5}
                    step={5}
                    className="w-full"
                  />
                </div>
                <div className="flex justify-between text-[#adadb8] text-xs mt-2">
                  <span>$5</span>
                  <span>${Math.min(500, userBalance)}</span>
                </div>
              </div>

              {/* Potential Payout Display */}
              {selectedBet && (
                <motion.div 
                  className="mb-4 p-3 bg-[#FF1E1E]/5 border border-[#FF1E1E]/20 rounded-lg"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[#adadb8] text-sm">Potential Payout:</span>
                    <span className="text-[#FF1E1E] font-bold text-lg">
                      ${getPotentialPayout().toFixed(2)}
                    </span>
                  </div>
                  <div className="text-xs text-[#adadb8] mt-1">
                    {selectedBet.toUpperCase()} @ {getCurrentOdds().toFixed(2)}x odds
                  </div>
                </motion.div>
              )}

              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[10, 25, 50, 100].filter(amount => amount <= userBalance).map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setBetAmount([amount])}
                    className={`px-2 py-2 text-white text-xs rounded border transition-all ${
                      betAmount[0] === amount 
                        ? 'bg-[#FF1E1E]/20 border-[#FF1E1E] text-[#FF1E1E]' 
                        : 'bg-[#18181b] border-[#2a2a2a] hover:border-[#FF1E1E]/50'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              {/* Place Bet Button */}
              <motion.div
                whileHover={selectedBet ? { scale: 1.02, y: -2 } : {}}
                whileTap={selectedBet ? { scale: 0.98 } : {}}
              >
                <Button
                  onClick={handlePlaceBet}
                  disabled={!selectedBet || betAmount[0] > userBalance}
                  className={`w-full font-medium transition-all duration-200 relative overflow-hidden ${
                    selectedBet && betAmount[0] <= userBalance
                      ? 'bg-[#FF1E1E] hover:bg-[#FF1E1E]/90 text-white shadow-lg border border-[#FF1E1E]'
                      : 'bg-[#2a2a2a] text-[#adadb8] cursor-not-allowed border border-[#2a2a2a]'
                  }`}
                  style={selectedBet && betAmount[0] <= userBalance ? {
                    boxShadow: '0 0 30px rgba(255, 30, 30, 0.6), 0 5px 15px rgba(255, 30, 30, 0.4)'
                  } : {}}
                >
                  {selectedBet && betAmount[0] <= userBalance && (
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: [-100, 300] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  <span className="relative z-10" style={{ transform: 'none' }}>
                    {!selectedBet ? (
                      <>Select YES or NO</>
                    ) : betAmount[0] > userBalance ? (
                      <>Insufficient Balance</>
                    ) : (
                      <>Place {selectedBet === 'yes' ? 'YES' : 'NO'} Bet - ${betAmount[0]}</>
                    )}
                  </span>
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Professional Stats Footer */}
        <div className="px-4 py-3 bg-[#18181b] border-t border-[#1f1f23]">
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="text-center">
              <div className="text-[#adadb8] font-medium">Total Pool</div>
              <div className="text-[#FF1E1E] font-bold">
                ${totalPool.toLocaleString()}
              </div>
            </div>
            <div className="text-center">
              <div className="text-[#adadb8] font-medium">Participants</div>
              <div className="text-white font-bold flex items-center justify-center space-x-1">
                <Users className="w-3 h-3" />
                <span>{totalBettors}</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-[#adadb8] font-medium">Status</div>
              <div className={`font-bold flex items-center justify-center space-x-1 ${
                predictionResolved ? 'text-green-400' : 'text-green-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  predictionResolved ? 'bg-green-400' : 'bg-green-400 animate-pulse'
                }`} />
                <span>{predictionResolved ? 'DONE' : 'LIVE'}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Active Bets Display */}
      {activeBets.length > 0 && (
        <motion.div 
          className="p-3 bg-[#0e0e10] border-b border-[#1f1f23]"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <h4 className="text-white font-medium text-sm mb-2 flex items-center">
            <Activity className="w-4 h-4 mr-2 text-[#FF1E1E]" />
            Your Bets
          </h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {activeBets.slice(-3).map((bet) => (
              <motion.div 
                key={bet.id}
                className={`p-2 rounded border text-xs flex items-center justify-between ${
                  bet.status === 'won' 
                    ? 'bg-green-500/10 border-green-500/30' 
                    : bet.status === 'lost'
                      ? 'bg-red-500/10 border-red-500/30'
                      : 'bg-[#1f1f23]/40 border-[#2a2a2a]'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center space-x-2">
                  <Badge 
                    className={`text-xs ${
                      bet.choice === 'yes' 
                        ? 'bg-green-600/20 text-green-400' 
                        : 'bg-red-600/20 text-red-400'
                    }`}
                  >
                    {bet.choice.toUpperCase()}
                  </Badge>
                  <span className="text-white">${bet.amount}</span>
                  <span className="text-[#adadb8]">@{bet.odds.toFixed(2)}x</span>
                </div>
                <div className="flex items-center space-x-2">
                  {bet.status === 'won' && (
                    <>
                      <CheckCircle className="w-3 h-3 text-green-400" />
                      <span className="text-green-400 font-medium">+${bet.actualPayout?.toFixed(2)}</span>
                    </>
                  )}
                  {bet.status === 'lost' && (
                    <>
                      <XCircle className="w-3 h-3 text-red-400" />
                      <span className="text-red-400">Lost</span>
                    </>
                  )}
                  {bet.status === 'active' && (
                    <>
                      <Clock className="w-3 h-3 text-yellow-400 animate-pulse" />
                      <span className="text-yellow-400">${bet.potentialPayout.toFixed(2)}</span>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Chat Header */}
      <div className="p-3 bg-[#18181b] border-b border-[#1f1f23] flex items-center justify-between">
        <h3 className="text-white font-medium text-sm">Stream Chat</h3>
        <Button variant="ghost" size="icon" className="text-[#adadb8] hover:text-white">
          <Settings className="w-4 h-4" />
        </Button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {chatMessages.map((msg, index) => (
          <motion.div 
            key={msg.id} 
            className="flex items-start space-x-2 group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
          >
            <Avatar className="w-6 h-6 flex-shrink-0">
              <AvatarImage src={msg.avatar} alt={msg.username} />
              <AvatarFallback className="bg-[#1f1f23] text-white text-xs">
                {msg.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span
                  className="font-medium text-sm"
                  style={{ color: msg.userColor || '#adadb8' }}
                >
                  {msg.username}
                </span>
                {msg.isBet && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <Badge 
                      className={`text-xs font-medium relative overflow-hidden ${
                        msg.betChoice === 'yes' 
                          ? 'bg-green-600/20 text-green-400 border border-green-600/30' 
                          : 'bg-red-600/20 text-red-400 border border-red-600/30'
                      }`}
                      style={{
                        boxShadow: msg.betChoice === 'yes' 
                          ? '0 0 8px rgba(34, 197, 94, 0.3)' 
                          : '0 0 8px rgba(239, 68, 68, 0.3)'
                      }}
                    >
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                        animate={{ x: [-50, 100] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      />
                      <span className="relative z-10 flex items-center space-x-1">
                        <span>{msg.betChoice?.toUpperCase()}</span>
                        <DollarSign className="w-3 h-3" />
                        <span>{msg.betAmount}</span>
                      </span>
                    </Badge>
                  </motion.div>
                )}
                <span className="text-[#adadb8] text-xs">{msg.timestamp}</span>
              </div>
              <motion.p 
                className="text-white text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                {msg.message}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chat Input */}
      <div className="p-3 bg-[#18181b] border-t border-[#1f1f23]">
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <Input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Type a message..."
              className="bg-[#1f1f23] border-[#2a2a2a] text-white placeholder-[#adadb8] focus:border-[#FF1E1E] pr-8"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && chatInput.trim()) {
                  setChatInput('');
                }
              }}
            />
            <DollarSign className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#adadb8] w-4 h-4" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-[#adadb8] hover:text-white hover:bg-[#1f1f23] border border-[#2a2a2a] hover:border-[#FF1E1E]/30"
            onClick={() => {
              if (chatInput.trim()) {
                setChatInput('');
              }
            }}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Bet Confirmation Modal */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="bg-[#18181b] border-[#1f1f23] text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-[#FF1E1E]" />
              <span>Confirm Your Bet</span>
            </DialogTitle>
            <DialogDescription className="text-[#adadb8]">
              Review your bet details before confirming
            </DialogDescription>
          </DialogHeader>
          
          {payoutState.isProcessing ? (
            <motion.div 
              className="py-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-center mb-4">
                <h4 className="text-lg font-medium mb-4">{payoutState.message}</h4>
                <Progress 
                  value={payoutState.progress} 
                  className="w-full bg-[#1f1f23] [&>div]:bg-[#FF1E1E]" 
                />
                <p className="text-sm text-[#adadb8] mt-2">
                  {payoutState.progress}% Complete
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <div className="bg-[#1f1f23] p-4 rounded-lg border border-[#2a2a2a]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#adadb8] text-sm">Prediction</label>
                    <p className="text-white font-medium">
                      {selectedBet?.toUpperCase()} @ {getCurrentOdds().toFixed(2)}x
                    </p>
                  </div>
                  <div>
                    <label className="text-[#adadb8] text-sm">Bet Amount</label>
                    <p className="text-white font-medium">${betAmount[0]}</p>
                  </div>
                  <div>
                    <label className="text-[#adadb8] text-sm">Potential Payout</label>
                    <p className="text-[#FF1E1E] font-bold text-lg">
                      ${getPotentialPayout().toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <label className="text-[#adadb8] text-sm">Your Balance</label>
                    <p className="text-white font-medium">${userBalance.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#FF1E1E]/5 border border-[#FF1E1E]/20 p-3 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-[#FF1E1E] mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-[#adadb8]">
                    <p>This bet cannot be cancelled once placed. Make sure you understand the risks involved.</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1 border border-[#2a2a2a] hover:border-[#FF1E1E]/30"
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmBet}
                  className="flex-1 bg-[#FF1E1E] hover:bg-[#FF1E1E]/90 text-white"
                  style={{
                    boxShadow: '0 0 20px rgba(255, 30, 30, 0.4)'
                  }}
                >
                  <ArrowUpRight className="w-4 h-4 mr-2" />
                  Confirm Bet
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}