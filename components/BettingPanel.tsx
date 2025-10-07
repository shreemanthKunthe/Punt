import { useState } from 'react';
import { Slider } from './ui/slider';

export function BettingPanel() {
  const [betAmount, setBetAmount] = useState([25]);
  const [selectedOption, setSelectedOption] = useState<'yes' | 'no' | null>(null);

  const yesOdds = 1.8;
  const noOdds = 2.3;

  const handlePlaceBet = () => {
    if (selectedOption && betAmount[0] > 0) {
      alert(`Placing ${selectedOption.toUpperCase()} bet for $${betAmount[0]} at ${selectedOption === 'yes' ? yesOdds : noOdds}x odds`);
    }
  };

  return (
    <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-6 mt-6">
      <div className="mb-6">
        <h3 className="text-white font-bold text-xl mb-4">Place Your Bet</h3>
        
        {/* Betting Options */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => setSelectedOption('yes')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedOption === 'yes'
                ? 'border-[#FF1E1E] bg-[#FF1E1E]/10'
                : 'border-gray-700 hover:border-gray-600'
            }`}
          >
            <div className="text-center">
              <div className="text-white font-bold text-lg mb-1">YES</div>
              <div className="text-[#FF1E1E] font-bold text-2xl">{yesOdds}x</div>
              <div className="text-gray-400 text-sm">Win ${(betAmount[0] * yesOdds).toFixed(0)}</div>
            </div>
          </button>
          
          <button
            onClick={() => setSelectedOption('no')}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedOption === 'no'
                ? 'border-[#FF1E1E] bg-[#FF1E1E]/10'
                : 'border-gray-700 hover:border-gray-600'
            }`}
          >
            <div className="text-center">
              <div className="text-white font-bold text-lg mb-1">NO</div>
              <div className="text-[#FF1E1E] font-bold text-2xl">{noOdds}x</div>
              <div className="text-gray-400 text-sm">Win ${(betAmount[0] * noOdds).toFixed(0)}</div>
            </div>
          </button>
        </div>

        {/* Bet Amount Slider */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <label className="text-white font-bold">Bet Amount</label>
            <div className="text-[#FF1E1E] font-bold text-xl">
              ${betAmount[0]}
            </div>
          </div>
          <div className="px-2">
            <Slider
              value={betAmount}
              onValueChange={setBetAmount}
              max={500}
              min={5}
              step={5}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-gray-400 text-sm mt-2">
            <span>$5</span>
            <span>$500</span>
          </div>
        </div>

        {/* Place Bet Button */}
        <button
          onClick={handlePlaceBet}
          disabled={!selectedOption}
          className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
            selectedOption
              ? 'bg-[#FF1E1E] hover:bg-[#FF1E1E]/90 text-white shadow-lg shadow-[#FF1E1E]/30'
              : 'bg-gray-700 text-gray-400 cursor-not-allowed'
          }`}
          style={{
            boxShadow: selectedOption ? '0 0 20px rgba(255, 30, 30, 0.4)' : 'none'
          }}
        >
          {selectedOption ? `Place ${selectedOption.toUpperCase()} Bet` : 'Select an Option'}
        </button>
      </div>

      {/* Quick bet amounts */}
      <div className="border-t border-gray-800 pt-4">
        <div className="text-gray-400 text-sm mb-2">Quick amounts:</div>
        <div className="flex space-x-2">
          {[10, 25, 50, 100].map((amount) => (
            <button
              key={amount}
              onClick={() => setBetAmount([amount])}
              className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-white text-sm rounded transition-colors"
            >
              ${amount}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}