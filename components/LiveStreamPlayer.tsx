import { useState } from "react";
import imgImage42 from "figma:asset/caeebd3c4e5df9778fd12b5844d5e9a78cc50489.png";
import imgImage3 from "figma:asset/a848a518978cfd6b56ed9409dabf9421660ee080.png";
import imgImage13 from "figma:asset/e85ccddc8ba71f1a27937fabdeb6b4693f6bebac.png";
import imgImage14 from "figma:asset/238465786ef91964671e2d39c164f8ed8bba75ab.png";
import { Slider } from "./ui/slider";

function StreamVideo() {
  return (
    <div
      className="absolute bottom-[466px] h-[491px] right-[305px] w-[860px]"
      data-name="Image"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
        src={imgImage42}
      />

      {/* Live Prediction Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
        <div className="bg-[#FF1E1E]/90 backdrop-blur-sm rounded-lg p-4 max-w-md flex items-center space-x-3">
          <div
            className="h-[32px] w-[48px]"
            data-name="punt logo"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
              src={imgImage3}
            />
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-white font-bold text-sm">
                LIVE PREDICTION
              </span>
            </div>
            <div className="text-white font-semi-bold text-lg">
              Will he hit this headshot?
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StreamInfo() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] bottom-[208px] h-[108px] right-[2px] w-[859px]"
      data-name="Groups"
    >
      {/* Stream Title and Info */}
      <div
        className="absolute bottom-[48px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold h-[20px] justify-center leading-[0] right-[751px] text-[#b0b3af] text-[14.3px] translate-x-[100%] translate-y-[50%] w-[399px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="leading-[normal]">
          LIVE: HEROIC vs Team Falcons-IEM Dallas 2025-Group B
        </p>
      </div>

      <div
        className="absolute bottom-[82px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold h-[20px] justify-center leading-[0] right-[751px] text-[#bbc0bd] text-[17.3px] translate-x-[100%] translate-y-[50%] w-[57px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="leading-[normal]">ESLCS</p>
      </div>

      {/* Live Badge */}
      <div className="absolute bg-[#ea0302] bottom-px h-[19px] right-px rounded-[3px] w-[39px]">
        <div
          className="absolute bottom-[11px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold h-[14px] justify-center leading-[0] right-[35px] text-[#f8bbb6] text-[12.8px] translate-x-[100%] translate-y-[50%] w-[30px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          <p className="leading-[normal]">LIVE</p>
        </div>
      </div>

      {/* Viewer Count */}
      <div className="absolute bottom-[44px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[18px] justify-center leading-[0] not-italic right-[180px] text-[#bf5552] text-[13.3px] translate-x-[100%] translate-y-[50%] w-[45px]">
        <p className="leading-[normal]">41,438</p>
      </div>

      {/* Stream Duration */}
      <div className="absolute bottom-[45px] flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic right-[127px] text-[#a0a3a4] text-[12.2px] translate-x-[100%] translate-y-[50%] w-[46px]">
        <p className="leading-[normal]">8:27:44</p>
      </div>

      {/* Game Category */}
      <div
        className="absolute bottom-[23px] flex flex-col font-['Instrument_Sans:Regular',_sans-serif] font-normal h-[18px] justify-center leading-[0] right-[752px] text-[#eb0400] text-[14.1px] translate-x-[100%] translate-y-[50%] w-[100px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="leading-[normal]">Counter-Strike</p>
      </div>

      {/* Action Buttons */}
      <BettingButtons />

      {/* Avatar */}
      <div className="absolute bottom-[34px] h-[46px] right-[774px] w-[57px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage13}
        />
      </div>
      <div className="absolute bottom-[35px] right-[799px] size-[27px]">
        <img
          alt=""
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
          src={imgImage14}
        />
      </div>
    </div>
  );
}

function BettingButtons() {
  return (
    <>
      {/* Follow Button */}
      <div className="absolute bg-[#eb0400] bottom-[3px] h-[30px] right-[3px] rounded-[3.75px] w-[85px]">
        <div
          className="absolute bottom-[19.5px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold justify-center leading-[0] right-[53px] text-[#dec8ff] text-[12.5px] translate-x-[100%] translate-y-[50%] w-[41px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          <p className="leading-[normal]">Follow</p>
        </div>
      </div>

      {/* Gift Sub Button */}
      <div className="absolute bg-[#29292e] bottom-[3px] h-[30px] right-[3px] w-[128px]">
        <div
          className="absolute bottom-[19px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold h-[16px] justify-center leading-[0] right-[98px] text-[#b5b5b8] text-[12.8px] translate-x-[100%] translate-y-[50%] w-[64px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          <p className="leading-[normal]">Gift a Sub</p>
        </div>
      </div>

      {/* Place Bet Button */}
      <div className="absolute bg-[#29292e] bottom-[3px] h-[30px] right-[3px] w-[130px]">
        <div
          className="absolute bottom-[19px] flex flex-col font-['Instrument_Sans:Bold',_sans-serif] font-bold h-[16px] justify-center leading-[0] right-[100px] text-[#b2b2b5] text-[12.5px] translate-x-[100%] translate-y-[50%] w-[69px]"
          style={{ fontVariationSettings: "'wdth' 100" }}
        >
          <p className="leading-[normal]">Place a bet</p>
        </div>
      </div>
    </>
  );
}

function BettingPanel() {
  const [betAmount, setBetAmount] = useState([25]);
  const [selectedOption, setSelectedOption] = useState<
    "yes" | "no" | null
  >(null);

  const yesOdds = 1.8;
  const noOdds = 2.3;

  const handlePlaceBet = () => {
    if (selectedOption && betAmount[0] > 0) {
      alert(
        `Placing ${selectedOption.toUpperCase()} bet for $${betAmount[0]} at ${selectedOption === "yes" ? yesOdds : noOdds}x odds`,
      );
    }
  };

  return (
    <div
      className="absolute bottom-[145px] h-[313px] right-[307px] w-[861px] bg-[#0e0e10]"
      data-name="Betting Panel"
    >
      <div className="p-6">
        <h3 className="text-white font-bold text-xl mb-4">
          Place Your Bet
        </h3>

        {/* Betting Options */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={() => setSelectedOption("yes")}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedOption === "yes"
                ? "border-[#FF1E1E] bg-[#FF1E1E]/10"
                : "border-gray-700 hover:border-gray-600"
            }`}
          >
            <div className="text-center">
              <div className="text-white font-bold text-lg mb-1">
                YES
              </div>
              <div className="text-[#FF1E1E] font-bold text-2xl">
                {yesOdds}x
              </div>
              <div className="text-gray-400 text-sm">
                Win ${(betAmount[0] * yesOdds).toFixed(0)}
              </div>
            </div>
          </button>

          <button
            onClick={() => setSelectedOption("no")}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedOption === "no"
                ? "border-[#FF1E1E] bg-[#FF1E1E]/10"
                : "border-gray-700 hover:border-gray-600"
            }`}
          >
            <div className="text-center">
              <div className="text-white font-bold text-lg mb-1">
                NO
              </div>
              <div className="text-[#FF1E1E] font-bold text-2xl">
                {noOdds}x
              </div>
              <div className="text-gray-400 text-sm">
                Win ${(betAmount[0] * noOdds).toFixed(0)}
              </div>
            </div>
          </button>
        </div>

        {/* Bet Amount Slider */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <label className="text-white font-bold">
              Bet Amount
            </label>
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
              ? "bg-[#FF1E1E] hover:bg-[#FF1E1E]/90 text-white shadow-lg shadow-[#FF1E1E]/30"
              : "bg-gray-700 text-gray-400 cursor-not-allowed"
          }`}
          style={{
            boxShadow: selectedOption
              ? "0 0 20px rgba(255, 30, 30, 0.4)"
              : "none",
          }}
        >
          {selectedOption
            ? `Place ${selectedOption.toUpperCase()} Bet`
            : "Select an Option"}
        </button>
      </div>
    </div>
  );
}

export function LiveStreamPlayer() {
  return (
    <div className="relative w-full h-full">
      <StreamVideo />
      <StreamInfo />
      <BettingPanel />
    </div>
  );
}