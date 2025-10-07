import svgPaths from "../imports/svg-qwkefzb5dl";
import imgImage3 from "figma:asset/a848a518978cfd6b56ed9409dabf9421660ee080.png";
import imgUserAvatar from "figma:asset/8e6a15639d1c84cae322cabc594d6f4824a1bba1.png";
import { Search, Bell, User } from 'lucide-react';

function Group() {
  return (
    <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-[20.83%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 13">
        <g id="Group">
          <path d={svgPaths.p2dde4580} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Hamburger() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="hamburger">
      <Group />
    </div>
  );
}

function NavigationsYtButtonIcon() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-start left-0 overflow-clip p-[8px] top-[8px]" data-name="Navigations/yt-button/icon">
      <Hamburger />
    </div>
  );
}

function PuntLogo() {
  return (
    <div className="absolute h-[71px] left-[49px] top-[-8px] w-[106px] flex items-center justify-center" data-name="punt logo">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-[#FF1E1E] rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">P</span>
        </div>
        <span className="text-white font-bold text-xl">PUNT</span>
      </div>
    </div>
  );
}

function NavigationsYtButton() {
  return (
    <div className="h-[56px] relative shrink-0 w-[169px]" data-name="Navigations/Punt-Button">
      <NavigationsYtButtonIcon />
      <PuntLogo />
    </div>
  );
}

function NavigationsSearchBoxPlaceholder() {
  return (
    <div className="absolute bottom-[5px] box-border content-stretch flex gap-[10px] items-start left-[6px] px-[2px] py-[6px] top-[4px] w-[54px]" data-name="Navigations/SearchBox/Placeholder">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[normal] relative shrink-0 text-[#aaaaaa] text-[16px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Search
      </p>
    </div>
  );
}

function NavigationsSearchBox() {
  return (
    <div className="absolute bg-[#121212] h-[40px] left-0 overflow-clip right-[64px] rounded-bl-[2px] rounded-tl-[2px] top-0" data-name="Navigations/SearchBox">
      <div className="absolute bg-[#303030] h-px left-0 right-0 top-[39px]" data-name="border-bottom" />
      <div className="absolute bg-[#303030] bottom-0 left-0 top-0 w-px" data-name="border-left" />
      <div className="absolute bg-[#303030] h-px left-0 right-0 top-0" data-name="border-top" />
      <NavigationsSearchBoxPlaceholder />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[12.5%_13.04%_13%_12.5%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Group">
          <path d={svgPaths.p1e747c00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SearchIcon() {
  return (
    <div className="absolute left-[13px] overflow-clip size-[24px] top-[6px]" data-name="search">
      <Group1 />
    </div>
  );
}

function NavigationsSearchBoxButtonIcon() {
  return (
    <div className="bg-[#303030] h-[36px] overflow-clip relative shrink-0 w-[50px]" data-name="Navigations/SearchBox-Button/icon">
      <SearchIcon />
    </div>
  );
}

function NavigationsSearchBoxButton() {
  return (
    <div className="absolute bg-[#303030] h-[40px] right-0 rounded-br-[2px] rounded-tr-[2px] top-0 w-[64px]" data-name="Navigations/SearchBox-Button">
      <div className="box-border content-stretch flex flex-col gap-[10px] h-[40px] items-start overflow-clip px-[7px] py-[2px] relative w-[64px]">
        <NavigationsSearchBoxButtonIcon />
      </div>
      <div aria-hidden="true" className="absolute border border-[#303030] border-solid inset-0 pointer-events-none rounded-br-[2px] rounded-tr-[2px]" />
    </div>
  );
}

function NavigationsSearchBoxArea() {
  return (
    <div className="absolute h-[40px] left-0 right-[44px] top-0" data-name="Navigations/SearchBoxArea">
      <NavigationsSearchBox />
      <NavigationsSearchBoxButton />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[12.5%_22.92%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 18">
        <g id="Group">
          <path d={svgPaths.p27139300} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Mic() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="mic">
      <Group2 />
    </div>
  );
}

function NavigationsIcon() {
  return (
    <div className="absolute bg-[#161722] box-border content-stretch flex gap-[10px] items-start overflow-clip p-[8px] right-0 rounded-[40px] top-0" data-name="Navigations/Icon">
      <Mic />
    </div>
  );
}

function NavigationsSearchBox1() {
  return (
    <div className="h-[40px] relative shrink-0 w-[470px]" data-name="Navigations/SearchBox">
      <NavigationsSearchBoxArea />
      <NavigationsIcon />
    </div>
  );
}

function ProfilePic() {
  return (
    <div className="overflow-clip relative rounded-[32px] shrink-0 size-[32px]" data-name="Profile-pic">
      <div className="absolute left-1/2 size-[32px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="User-Avatar">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgUserAvatar} />
      </div>
    </div>
  );
}

function NavigationsProfile() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-start overflow-clip px-[14px] py-[4px] right-0 top-0" data-name="Navigations/Profile">
      <ProfilePic />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[8.17%_16.67%_8.33%_16.67%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 21">
        <g id="Group">
          <path d={svgPaths.p31e0f300} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Notifications() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="notifications">
      <Group3 />
    </div>
  );
}

function NavigationsNotifications() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-start overflow-clip p-[8px] right-[68px] top-0" data-name="Navigations/Notifications">
      <Notifications />
    </div>
  );
}

function BalanceDisplay() {
  return (
    <div className="absolute flex items-center space-x-2 bg-gray-900 px-3 py-2 rounded-lg right-[120px] top-0">
      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
      <span className="text-white font-bold">$1,247.50</span>
    </div>
  );
}

function NavigationsProfile1() {
  return (
    <div className="h-[40px] relative shrink-0 w-[280px]" data-name="Navigations/Profile">
      <NavigationsProfile />
      <NavigationsNotifications />
      <BalanceDisplay />
    </div>
  );
}

export function PuntNavigation() {
  return (
    <div className="absolute bg-[#0a090f] box-border content-stretch flex gap-[283px] items-center justify-center left-0 px-[16px] py-0 right-[-1px] top-0" data-name="Navigations">
      <NavigationsYtButton />
      <NavigationsSearchBox1 />
      <NavigationsProfile1 />
    </div>
  );
}