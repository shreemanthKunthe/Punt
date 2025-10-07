import svgPaths from "../imports/svg-qwkefzb5dl";
import imgFrame from "figma:asset/d77b0d0e591a99da7188d5fa25268aba3dd47a93.png";
import imgFrame1 from "figma:asset/42cd0bf244713ac1d9f95f21c051a8e91265e986.png";
import imgFrame2 from "figma:asset/293eeb17dfd121df7cc605e14767fead840c9460.png";
import imgFrame3 from "figma:asset/b382a39a4adee13b962b31cef361b218102d4786.png";
import imgFrame4 from "figma:asset/8771b320d0331d3417fd3e6dfde57e99f3820820.png";

function AutoLayoutVertical() {
  return (
    <div className="box-border content-stretch flex flex-col h-[22px] items-start pl-0 pr-[166.6px] py-0 relative shrink-0 w-[230px]" data-name="Auto Layout Vertical">
      <div className="flex flex-col font-['Instrument_Sans:SemiBold',_sans-serif] font-semibold h-[21.6px] justify-center leading-[0] max-h-[21.6px] relative shrink-0 text-[#efeff1] text-[16px] w-[63px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[21.6px]">Live Bets</p>
      </div>
    </div>
  );
}

function AutoLayoutVertical1() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-0 pl-[10px] pr-0 pt-[10px] relative shrink-0" data-name="Auto Layout Vertical">
      <AutoLayoutVertical />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[30px] max-w-[30px] relative rounded-[9000px] shrink-0 w-full" data-name="Frame">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9000px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgFrame} />
      </div>
    </div>
  );
}

function BettorRow({ 
  avatar, 
  name, 
  game, 
  amount, 
  isOnline = true 
}: { 
  avatar: string; 
  name: string; 
  game: string; 
  amount: string;
  isOnline?: boolean;
}) {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Auto Layout Horizontal">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex h-[42px] items-center px-[10px] py-[4.8px] relative w-full">
          <div className="content-stretch flex flex-col items-start relative shrink-0">
            <div className="content-stretch flex flex-col items-start max-h-[30px] relative shrink-0 size-[30px]">
              <div className="h-[30px] max-w-[30px] relative rounded-[9000px] shrink-0 w-full">
                <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[9000px]">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={avatar} />
                </div>
              </div>
            </div>
          </div>
          
          <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0">
            <div className="box-border content-stretch flex flex-col items-start pl-[10px] pr-0 py-0 relative shrink-0">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0">
                <div className="content-stretch flex items-center relative shrink-0 w-full">
                  <div className="box-border content-stretch flex flex-col h-[17px] items-start overflow-clip pl-0 pr-[78.55px] py-0 relative shrink-0 w-[134px]">
                    <div className="flex flex-col font-['Instrument_Sans:SemiBold',_sans-serif] font-semibold h-[16px] justify-center leading-[0] max-h-[16.8px] relative shrink-0 text-[#dedee3] text-[14px] w-[62px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[16.8px]">{name}</p>
                    </div>
                  </div>
                </div>
                <div className="h-[16px] relative shrink-0 w-full">
                  <div className="overflow-clip relative size-full">
                    <div className="box-border content-stretch flex flex-col h-[16px] items-start pl-0 pr-[59.55px] py-0 relative w-full">
                      <div className="flex flex-col font-['Instrument_Sans:Regular',_sans-serif] font-normal h-[15px] justify-center leading-[0] max-h-[15.6px] relative shrink-0 text-[#adadb8] text-[13px] w-[78px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[15.6px]">{game}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="box-border content-stretch flex flex-col items-start min-w-[45px] pl-[5px] pr-0 py-0 relative shrink-0">
              <div className="box-border content-stretch flex flex-col h-[33px] items-start min-w-[40px] pb-[12.9px] pt-0 px-0 relative shrink-0">
                {isOnline ? (
                  <div className="content-stretch flex isolate items-center relative shrink-0 w-full">
                    <div className="bg-[#eb0400] rounded-[9000px] shrink-0 size-[8px] z-[2]" />
                    <div className="h-[20px] relative shrink-0 w-[33px] z-[1]">
                      <div className="absolute flex flex-col font-['Poppins:Regular',_sans-serif] justify-center leading-[0] left-[4.75px] not-italic text-[#dedee3] text-[13px] top-[10.5px] translate-y-[-50%] w-[31px]">
                        <p className="leading-[19.5px]">{amount}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-[20px] min-w-[45px] relative shrink-0 w-[50px]">
                    <div className="absolute flex flex-col font-['Poppins:Regular',_sans-serif] justify-center leading-[0] left-[8.3px] not-italic text-[#dedee3] text-[13px] top-[10px] translate-y-[-50%] w-[47px]">
                      <p className="leading-[19.5px]">Offline</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const activeBettors = [
  { avatar: imgFrame, name: "sinatraa", game: "VALORANT", amount: "3.9K" },
  { avatar: imgFrame1, name: "Subroza", game: "VALORANT", amount: "2.4K" },
  { avatar: imgFrame2, name: "ESLCS", game: "Counter-Strike", amount: "1.2K" },
  { avatar: imgFrame3, name: "schrodingerLee", game: "VRChat", amount: "1K" },
  { avatar: imgFrame4, name: "Caedrel", game: "League", amount: "Offline", isOnline: false },
];

function AutoLayoutVertical2() {
  return (
    <div className="content-stretch flex flex-col h-[16px] items-start relative shrink-0 w-full" data-name="Auto Layout Vertical">
      <div className="flex flex-col font-['Instrument_Sans:SemiBold',_sans-serif] font-semibold h-[15.6px] justify-center leading-[0] max-h-[15.6px] relative shrink-0 text-[#efeff1] text-[13px] uppercase w-[167px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[15.6px]">Top Streamers</p>
      </div>
    </div>
  );
}

function AutoLayoutVertical3() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Auto Layout Vertical">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col h-[20px] items-start pl-0 pr-[11.21px] py-0 relative w-full">
          <div className="flex flex-col font-['Instrument_Sans:Regular',_sans-serif] font-normal h-[19.5px] justify-center leading-[0] max-h-[19.5px] relative shrink-0 text-[#adadb8] text-[13px] w-[154px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-[19.5px]">By Total Bets (High to Low)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutoLayoutVertical4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Auto Layout Vertical">
      <AutoLayoutVertical2 />
      <AutoLayoutVertical3 />
    </div>
  );
}

function ShowMoreButton() {
  return (
    <div className="absolute box-border content-stretch flex items-start justify-between left-0 overflow-clip pl-[10px] pr-[165.6px] py-[5px] right-0 top-[275px]">
      <div className="box-border content-stretch flex flex-col h-[22px] items-start pb-[0.9px] pt-[0.2px] px-0 relative shrink-0">
        <div className="flex flex-col font-['Inter:Regular',_sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#bf94ff] text-[12px] text-nowrap">
          <p className="leading-[20.4px] whitespace-pre">Show More</p>
        </div>
      </div>
    </div>
  );
}

export function StreamSidebar() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex flex-col items-start left-0 min-w-[240px] overflow-clip pl-0 pr-[14px] py-0 top-0" data-name="Auto Layout Vertical">
      <div className="content-stretch flex flex-col h-[760.4px] items-start min-h-[760.4px] overflow-clip relative shrink-0 w-full" data-name="Auto Layout Vertical">
        <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Auto Layout Vertical">
          <AutoLayoutVertical1 />
          
          {/* Top Streamers Section */}
          <div className="h-[307px] relative shrink-0 w-full">
            <div className="absolute box-border content-stretch flex flex-col items-start left-0 px-0 py-[5px] top-0">
              <div className="content-stretch flex items-start relative shrink-0">
                <div className="box-border content-stretch flex flex-col items-start pl-0 pr-[37.39px] py-0 relative self-stretch shrink-0 w-[239px]">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
                    <div className="box-border content-stretch flex flex-col items-start pl-[10px] pr-[9.21px] py-[10px] relative shrink-0 w-[167px]">
                      <AutoLayoutVertical4 />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <ShowMoreButton />
            
            <div className="absolute content-stretch flex flex-col items-start left-[-3.3px] right-[-3.3px] top-[65px]">
              {activeBettors.map((bettor, index) => (
                <BettorRow 
                  key={index}
                  avatar={bettor.avatar}
                  name={bettor.name}
                  game={bettor.game}
                  amount={bettor.amount}
                  isOnline={bettor.isOnline}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}