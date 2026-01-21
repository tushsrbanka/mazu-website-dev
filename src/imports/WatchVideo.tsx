import svgPaths from "./svg-bxbe7mps8m";
import imgNavigationBar from "figma:asset/2cc9f01a960fd0d26c58fcf68e535325a7498e1f.png";
import imgRectangle from "figma:asset/97f0563d2e331b9a8b1adcb02bd9e81265f202a7.png";
import { imgIphone15 } from "./svg-tz0pc";

function Battery() {
  return (
    <div className="absolute h-[9.924px] right-[25.25px] top-[17.25px] w-[20.787px]" data-name="Battery">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.7866 9.92439">
        <g id="Battery">
          <rect height="9.16098" id="Border" opacity="0.35" rx="2.90098" stroke="var(--stroke-0, black)" strokeWidth="0.763415" width="18.322" x="0.381728" y="0.381708" />
          <path d={svgPaths.p316c0400} fill="var(--fill-0, black)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, black)" height="6.87073" id="Capacity" rx="1.90854" width="16.0317" x="1.37417" y="1.52683" />
        </g>
      </svg>
    </div>
  );
}

function TimeStyle() {
  return (
    <div className="absolute h-[16.795px] left-[32.83px] overflow-clip top-[13.74px] w-[41.224px]" data-name="Time Style">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[16.795px] left-[20.61px] not-italic text-[12.978px] text-black text-center top-[calc(50%-8.8px)] translate-x-[-50%] w-[41.224px]">12:15</p>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="h-[41.224px] relative shrink-0 w-[292.388px]" data-name="Status bar">
      <Battery />
      <div className="absolute h-[9.238px] right-[51.66px] top-[17.71px] w-[13.086px]" data-name="Wifi">
        <div className="absolute inset-[0_0_-0.01%_0]" style={{ "--fill-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.0859 9.23753">
            <path d={svgPaths.p3f2ec700} fill="var(--fill-0, black)" id="Wifi" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[9.161px] right-[70.47px] top-[17.63px] w-[14.657px]" data-name="Cellular Connection">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6572 9.16113">
            <path d={svgPaths.p3cb05500} fill="var(--fill-0, black)" id="Cellular Connection" />
          </svg>
        </div>
      </div>
      <TimeStyle />
    </div>
  );
}

function Icon() {
  return (
    <button className="backdrop-blur-[16.719px] backdrop-filter bg-white content-stretch cursor-pointer flex items-center justify-center p-0 relative rounded-[75.578px] shrink-0 size-[22.902px]" data-name="Icon 1">
      <div aria-hidden="true" className="absolute border-[0.763px] border-[rgba(224,224,224,0.1)] border-solid inset-0 pointer-events-none rounded-[75.578px]" />
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e1e58] text-[9.924px] text-center text-nowrap tracking-[-0.0611px]">
        <p className="leading-[13.741px]">􀆉</p>
      </div>
    </button>
  );
}

function Icons() {
  return (
    <div className="content-stretch flex gap-[9.161px] h-full items-center pl-[12.215px] pr-0 py-0 relative shrink-0" data-name="Icons">
      <Icon />
    </div>
  );
}

function LargeTitle() {
  return (
    <div className="content-stretch flex gap-[9.161px] h-[30.537px] items-center relative shrink-0" data-name="Large title">
      <Icons />
    </div>
  );
}

function Left() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Left">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-0 pr-[12.215px] py-0 relative size-full">
          <LargeTitle />
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Display:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e1e58] text-[21.376px] text-center text-nowrap tracking-[0.2901px]">
        <p className="leading-[25.956px]">Create Bill</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0">
      <Text />
    </div>
  );
}

function LargeTitle1() {
  return (
    <div className="content-stretch flex gap-[9.161px] items-center relative shrink-0" data-name="Large title">
      <Frame />
    </div>
  );
}

function Center() {
  return (
    <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Center">
      <LargeTitle1 />
    </div>
  );
}

function Right() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-[42.751220703125px] relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
        <div className="content-stretch flex gap-[12.215px] items-center justify-end min-w-[inherit] pl-0 pr-[12.215px] py-0 size-full" />
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Content">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Left />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Center />
      </div>
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Right />
      </div>
    </div>
  );
}

function NavTitle() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="Nav title">
      <Content />
    </div>
  );
}

function CompanyDetails() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Company Details">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6651dc] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Scan and Create with AI</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[3.054px] h-[21.376px] items-center justify-center px-[6.107px] py-0 relative rounded-[6.107px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[9.924px] text-center text-nowrap text-white tracking-[-0.0611px]">
        <p className="leading-[13.741px]">Scan</p>
      </div>
    </div>
  );
}

function XlButton() {
  return (
    <div className="bg-[rgba(30,30,88,0.7)] content-stretch flex items-center justify-center relative rounded-[6.107px] shrink-0" data-name="XL Button">
      <Content1 />
    </div>
  );
}

function TextButton() {
  return (
    <div className="content-stretch flex gap-[6.107px] items-center relative shrink-0 w-full" data-name="Text + Button">
      <CompanyDetails />
      <XlButton />
    </div>
  );
}

function Container() {
  return (
    <div className="relative rounded-[9.161px] shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-full" data-name="Container" style={{ backgroundImage: "linear-gradient(165.019deg, rgb(219, 213, 251) 14.652%, rgb(235, 232, 252) 71.87%)" }}>
      <div className="flex flex-col justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[6.107px] items-start justify-end px-[12.215px] py-[7.634px] relative w-full">
          <div className="absolute h-[47.332px] left-[195.43px] top-[3.05px] w-[42.751px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.7512 47.3317">
              <path d={svgPaths.p15029bf0} fill="var(--fill-0, #D4CCFF)" id="Shape" />
            </svg>
          </div>
          <div className="absolute h-[27.483px] left-[250.4px] top-[26.72px] w-[25.193px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.1927 27.4829">
              <path d={svgPaths.p18751b80} fill="var(--fill-0, #D4CCFF)" id="Shape" />
            </svg>
          </div>
          <div className="absolute left-[158.79px] size-[9.161px] top-[10.69px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16098 9.16098">
              <path d={svgPaths.pa0b500} fill="var(--fill-0, #D4CCFF)" id="Shape" />
            </svg>
          </div>
          <TextButton />
        </div>
      </div>
    </div>
  );
}

function ComapnyDetails() {
  return (
    <div className="relative shrink-0 w-full" data-name="Comapny Details">
      <div className="size-full">
        <div className="content-stretch flex flex-col items-start px-[12.215px] py-0 relative w-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="content-stretch flex flex-col gap-[6.107px] items-start pb-[12.215px] pt-0 px-0 relative shrink-0 w-full" data-name="Navigation bar">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgNavigationBar} />
      </div>
      <StatusBar />
      <NavTitle />
      <ComapnyDetails />
    </div>
  );
}

function BackgroundCheck() {
  return <div className="absolute bg-[#b2c7ff] bottom-[0.56px] left-0 top-0 w-[6.107px]" data-name="Background - Check" />;
}

function Title() {
  return (
    <div className="content-stretch flex items-center pb-[6.107px] pt-0 px-0 relative shrink-0 w-full" data-name="Title">
      <div className="basis-0 flex flex-col font-['SF_Pro_Text:Regular',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[9.161px]">
        <p className="leading-[12.215px]">Bill Details</p>
      </div>
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex gap-[6.107px] items-start relative shrink-0 w-full" data-name="Name">
      <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#242424] text-[12.978px] tracking-[-0.3283px]">
        <p className="leading-[16.795px]">001/24-25</p>
      </div>
    </div>
  );
}

function ViewEdit() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="View/Edit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1d40b0] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">View/Edit</p>
      </div>
    </div>
  );
}

function Primary() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Primary">
      <Name />
      <ViewEdit />
    </div>
  );
}

function Secondary() {
  return (
    <div className="content-stretch flex flex-col items-start pb-0 pt-[3.054px] px-0 relative shrink-0" data-name="Secondary">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">09 Sep 24</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Text">
      <Primary />
      <Secondary />
    </div>
  );
}

function Left1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Left">
      <Text1 />
    </div>
  );
}

function Details() {
  return (
    <div className="relative shrink-0 w-full" data-name="Details">
      <div className="size-full">
        <div className="content-stretch flex items-start pl-0 pr-[12.215px] py-0 relative w-full">
          <Left1 />
        </div>
      </div>
    </div>
  );
}

function InvoiceTile() {
  return (
    <div className="bg-white relative rounded-[6.107px] shadow-[0px_1.527px_3.054px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-full" data-name="Invoice Tile">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-[12.215px] pr-0 py-[6.107px] relative w-full">
          <BackgroundCheck />
          <Title />
          <Details />
        </div>
      </div>
    </div>
  );
}

function BackgroundCheck1() {
  return <div className="content-stretch flex items-center justify-center px-[3.054px] py-0 self-stretch shrink-0 w-[6.107px]" data-name="Background - Check" />;
}

function Text2() {
  return (
    <div className="content-stretch flex flex-col gap-[1.527px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Select</p>
      </div>
    </div>
  );
}

function Title1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[3.054px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[6.107px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">Account</p>
      </div>
      <Text2 />
    </div>
  );
}

function Default() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[6.107px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[16.795px] not-italic relative text-[#d1d1d1] text-[12.978px] text-nowrap tracking-[-0.3283px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select() {
  return (
    <div className="content-stretch flex gap-[6.107px] h-full items-center relative shrink-0 w-[36.644px]" data-name="Select">
      <Default />
    </div>
  );
}

function Right1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[6.107px] pr-0 py-0 relative w-full">
          <Title1 />
          <div className="flex flex-row items-center self-stretch">
            <Select />
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectParty() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[6.107px] shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-[267.959px]" data-name="Select Party">
      <BackgroundCheck1 />
      <Right1 />
    </div>
  );
}

function BackgroundCheck2() {
  return <div className="content-stretch flex items-center justify-center px-[3.054px] py-0 self-stretch shrink-0 w-[6.107px]" data-name="Background - Check" />;
}

function Text3() {
  return (
    <div className="content-stretch flex flex-col gap-[1.527px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Select</p>
      </div>
    </div>
  );
}

function Title2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[3.054px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[6.107px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">Item</p>
      </div>
      <Text3 />
    </div>
  );
}

function Default1() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[6.107px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[16.795px] not-italic relative text-[#d1d1d1] text-[12.978px] text-nowrap tracking-[-0.3283px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select1() {
  return (
    <div className="content-stretch flex gap-[6.107px] h-full items-center relative shrink-0 w-[36.644px]" data-name="Select">
      <Default1 />
    </div>
  );
}

function Right2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[6.107px] pr-0 py-0 relative w-full">
          <Title2 />
          <div className="flex flex-row items-center self-stretch">
            <Select1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectItem() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[6.107px] shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-[267.959px]" data-name="Select Item">
      <BackgroundCheck2 />
      <Right2 />
    </div>
  );
}

function BackgroundCheck3() {
  return <div className="content-stretch flex items-center justify-center px-[3.054px] py-0 self-stretch shrink-0 w-[6.107px]" data-name="Background - Check" />;
}

function Text4() {
  return (
    <div className="content-stretch flex flex-col gap-[1.527px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Select</p>
      </div>
    </div>
  );
}

function Title3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[3.054px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[6.107px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">Bill Sundry</p>
      </div>
      <Text4 />
    </div>
  );
}

function Default2() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[6.107px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[16.795px] not-italic relative text-[#d1d1d1] text-[12.978px] text-nowrap tracking-[-0.3283px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select2() {
  return (
    <div className="content-stretch flex gap-[6.107px] h-full items-center relative shrink-0 w-[36.644px]" data-name="Select">
      <Default2 />
    </div>
  );
}

function Right3() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[6.107px] pr-0 py-0 relative w-full">
          <Title3 />
          <div className="flex flex-row items-center self-stretch">
            <Select2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function AddBillSundry() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[6.107px] shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-[267.959px]" data-name="Add Bill Sundry">
      <BackgroundCheck3 />
      <Right3 />
    </div>
  );
}

function BackgroundCheck4() {
  return <div className="content-stretch flex items-center justify-center px-[3.054px] py-0 self-stretch shrink-0 w-[6.107px]" data-name="Background - Check" />;
}

function Text5() {
  return (
    <div className="content-stretch flex flex-col gap-[1.527px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Select</p>
      </div>
    </div>
  );
}

function Title4() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[3.054px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[6.107px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">Transporter Details</p>
      </div>
      <Text5 />
    </div>
  );
}

function Default3() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[6.107px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[16.795px] not-italic relative text-[#d1d1d1] text-[12.978px] text-nowrap tracking-[-0.3283px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select3() {
  return (
    <div className="content-stretch flex gap-[6.107px] h-full items-center relative shrink-0 w-[36.644px]" data-name="Select">
      <Default3 />
    </div>
  );
}

function Right4() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[6.107px] pr-0 py-0 relative w-full">
          <Title4 />
          <div className="flex flex-row items-center self-stretch">
            <Select3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function AddTransporter() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[6.107px] shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-[267.959px]" data-name="Add Transporter">
      <BackgroundCheck4 />
      <Right4 />
    </div>
  );
}

function BackgroundCheck5() {
  return <div className="content-stretch flex items-center justify-center px-[3.054px] py-0 self-stretch shrink-0 w-[6.107px]" data-name="Background - Check" />;
}

function Text6() {
  return (
    <div className="content-stretch flex flex-col gap-[1.527px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Add</p>
      </div>
    </div>
  );
}

function Title5() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[3.054px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[6.107px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">Settlement</p>
      </div>
      <Text6 />
    </div>
  );
}

function Default4() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[6.107px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[16.795px] not-italic relative text-[#d1d1d1] text-[12.978px] text-nowrap tracking-[-0.3283px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select4() {
  return (
    <div className="content-stretch flex gap-[6.107px] h-full items-center relative shrink-0 w-[36.644px]" data-name="Select">
      <Default4 />
    </div>
  );
}

function Right5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[6.107px] pr-0 py-0 relative w-full">
          <Title5 />
          <div className="flex flex-row items-center self-stretch">
            <Select4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function AddSettlement() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[6.107px] shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-[267.959px]" data-name="Add Settlement">
      <BackgroundCheck5 />
      <Right5 />
    </div>
  );
}

function BackgroundCheck6() {
  return <div className="content-stretch flex items-center justify-center px-[3.054px] py-0 self-stretch shrink-0 w-[6.107px]" data-name="Background - Check" />;
}

function Text7() {
  return (
    <div className="content-stretch flex flex-col gap-[1.527px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Select</p>
      </div>
    </div>
  );
}

function Title6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[3.054px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[6.107px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">Additional Information</p>
      </div>
      <Text7 />
    </div>
  );
}

function Default5() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[6.107px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[16.795px] not-italic relative text-[#d1d1d1] text-[12.978px] text-nowrap tracking-[-0.3283px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select5() {
  return (
    <div className="content-stretch flex gap-[6.107px] h-full items-center relative shrink-0 w-[36.644px]" data-name="Select">
      <Default5 />
    </div>
  );
}

function Right6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[6.107px] pr-0 py-0 relative w-full">
          <Title6 />
          <div className="flex flex-row items-center self-stretch">
            <Select5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function AdditionalInformation() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[6.107px] shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-[267.959px]" data-name="Additional Information">
      <BackgroundCheck6 />
      <Right6 />
    </div>
  );
}

function BackgroundCheck7() {
  return <div className="content-stretch flex items-center justify-center px-[3.054px] py-0 self-stretch shrink-0 w-[6.107px]" data-name="Background - Check" />;
}

function Text8() {
  return (
    <div className="content-stretch flex flex-col gap-[1.527px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[12.978px] text-nowrap tracking-[-0.3283px]">
        <p className="leading-[16.795px]">Add</p>
      </div>
    </div>
  );
}

function Title7() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[3.054px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[6.107px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[9.161px] text-nowrap">
        <p className="leading-[12.215px]">Attach Files(s) | Max 2 (2MB each)</p>
      </div>
      <Text8 />
    </div>
  );
}

function Default6() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[6.107px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[16.795px] not-italic relative text-[#d1d1d1] text-[12.978px] text-nowrap tracking-[-0.3283px]">􀈂</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select6() {
  return (
    <div className="content-stretch flex gap-[6.107px] h-full items-center relative shrink-0 w-[36.644px]" data-name="Select">
      <Default6 />
    </div>
  );
}

function Right7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[6.107px] pr-0 py-0 relative w-full">
          <Title7 />
          <div className="flex flex-row items-center self-stretch">
            <Select6 />
          </div>
        </div>
      </div>
    </div>
  );
}

function AttachFiles() {
  return (
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[6.107px] self-stretch shadow-[0px_0.763px_1.527px_0px_rgba(0,0,0,0.14),0px_0px_1.527px_0px_rgba(0,0,0,0.12)] shrink-0 w-[275.593px]" data-name="Attach Files">
      <BackgroundCheck7 />
      <Right7 />
    </div>
  );
}

function AttachFiles1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[267.959px]" data-name="Attach Files">
      <AttachFiles />
    </div>
  );
}

function Body() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-tl-[4.58px] rounded-tr-[4.58px] shrink-0 w-full" data-name="Body">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[6.107px] items-start p-[12.215px] relative size-full">
          <InvoiceTile />
          <SelectParty />
          <SelectItem />
          <AddBillSundry />
          <AddTransporter />
          <AddSettlement />
          <AdditionalInformation />
          <AttachFiles1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#2575fc] border-[3.054px_0px_0px] border-solid inset-0 pointer-events-none rounded-tl-[4.58px] rounded-tr-[4.58px]" />
    </div>
  );
}

function Purchase() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip rounded-[32.063px]" data-name="Purchase 1">
      <NavigationBar />
      <Body />
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="absolute bottom-0 h-[25.956px] left-0 right-0" data-name="Home indicator">
      <div className="absolute bg-black bottom-[6.06px] h-[3.817px] left-[calc(50%-0.19px)] rounded-[76.341px] translate-x-[-50%] w-[102.298px]" data-name="Home indicator" />
    </div>
  );
}

function Main() {
  return (
    <div className="absolute bg-white h-[634.398px] left-[11.09px] rounded-[32.063px] top-[calc(50%+182.99px)] translate-y-[-50%] w-[292.388px]" data-name="Main">
      <Purchase />
      <HomeIndicator />
    </div>
  );
}

function Camera() {
  return (
    <div className="absolute contents inset-[39.35%_15.38%_39.35%_78.31%]" data-name="Camera">
      <div className="absolute inset-[39.35%_15.38%_39.35%_78.31%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.89394 5.89394">
          <path d={svgPaths.p1f311080} fill="url(#paint0_linear_2156_6106)" id="Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2156_6106" x1="5.03124" x2="0.859246" y1="5.03297" y2="0.86097">
              <stop stopColor="#231F20" />
              <stop offset="0.08" stopColor="#212226" />
              <stop offset="0.2" stopColor="#1F2C37" />
              <stop offset="0.33" stopColor="#1A3C53" />
              <stop offset="0.47" stopColor="#13537B" />
              <stop offset="0.62" stopColor="#0A70AE" />
              <stop offset="0.78" stopColor="#0095EE" />
              <stop offset="0.8" stopColor="#0387D6" />
              <stop offset="0.84" stopColor="#0D689F" />
              <stop offset="0.88" stopColor="#154D71" />
              <stop offset="0.91" stopColor="#1B394E" />
              <stop offset="0.95" stopColor="#1F2A34" />
              <stop offset="0.98" stopColor="#222225" />
              <stop offset="1" stopColor="#231F20" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[39.35%_15.38%_39.35%_78.31%] mix-blend-multiply" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.89394 5.89394">
          <path d={svgPaths.p1f311080} fill="url(#paint0_radial_2156_6078)" id="Vector" style={{ mixBlendMode: "multiply" }} />
          <defs>
            <radialGradient cx="0" cy="0" gradientTransform="translate(2.94697 2.94697) scale(2.94697)" gradientUnits="userSpaceOnUse" id="paint0_radial_2156_6078" r="1">
              <stop stopColor="#231F20" />
              <stop offset="0.2" stopColor="#165068" />
              <stop offset="0.38" stopColor="#0C78A1" />
              <stop offset="0.54" stopColor="#0594CB" />
              <stop offset="0.66" stopColor="#01A6E4" />
              <stop offset="0.73" stopColor="#00ADEE" />
              <stop offset="0.76" stopColor="#01A5E3" />
              <stop offset="0.81" stopColor="#0693C8" />
              <stop offset="0.87" stopColor="#0D749B" />
              <stop offset="0.94" stopColor="#184A5E" />
              <stop offset="1" stopColor="#231F20" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[28.65%_12.21%_28.7%_75.16%]" data-name="Group">
      <div className="absolute inset-[28.68%_12.22%_28.7%_75.16%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7879 11.7879">
          <path d={svgPaths.p3fe49a00} fill="url(#paint0_linear_2156_6110)" id="Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2156_6110" x1="5.89394" x2="5.89394" y1="11.4255" y2="-0.188068">
              <stop stopColor="#666666" />
              <stop offset="1" stopColor="#010104" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[28.65%_12.21%_28.7%_75.17%]" data-name="Rectangle">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle} />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.4)] inset-0" />
        </div>
      </div>
      <div className="absolute inset-[37.82%_14.93%_37.83%_77.86%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.73593 6.73593">
          <path d={svgPaths.p3ac3e280} fill="url(#paint0_linear_2156_6108)" id="Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2156_6108" x1="3.36797" x2="3.36797" y1="0.208772" y2="6.84463">
              <stop stopColor="#0B131C" />
              <stop offset="1" stopColor="#354039" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <Camera />
      <div className="absolute inset-[51.75%_15.67%_40.64%_82.07%] mix-blend-screen" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.10498 2.10498">
          <path d={svgPaths.p3a23bf80} fill="url(#paint0_radial_2156_6080)" id="Vector" style={{ mixBlendMode: "screen" }} />
          <defs>
            <radialGradient cx="0" cy="0" gradientTransform="translate(1.05249 1.05249) scale(1.05249 1.05249)" gradientUnits="userSpaceOnUse" id="paint0_radial_2156_6080" r="1">
              <stop stopColor="#CCCCCC" />
              <stop offset="0.02" stopColor="#C4C4C4" />
              <stop offset="0.22" stopColor="#898989" />
              <stop offset="0.41" stopColor="#585858" />
              <stop offset="0.59" stopColor="#313131" />
              <stop offset="0.75" stopColor="#161616" />
              <stop offset="0.89" stopColor="#050505" />
              <stop offset="1" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[27.66px] left-[110.1px] top-[18.11px] w-[93.444px]">
      <div className="absolute h-[27.66px] left-0 top-0 w-[93.444px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 93.4443 27.6595">
          <path d={svgPaths.pbd418c0} fill="var(--fill-0, black)" id="Rectangle 1" />
        </svg>
      </div>
      <Group />
    </div>
  );
}

function Iphone() {
  return (
    <div className="absolute h-[280px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_228px] mask-size-[313px_58px] overflow-clip top-0 w-[313px]" data-name="iphone 15" style={{ maskImage: `url('${imgIphone15}')` }}>
      <Main />
      <div className="absolute h-[650.429px] left-[0.4px] top-[-0.32px] w-[312.843px]" data-name="Flattened">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 312.843 650.429">
          <path clipRule="evenodd" d={svgPaths.p9a5ee80} fill="var(--fill-0, black)" fillRule="evenodd" id="Flattened" />
        </svg>
      </div>
      <Frame1 />
    </div>
  );
}

function Video() {
  return (
    <div className="h-[280px] relative shrink-0 w-[313px]" data-name="Video">
      <Iphone />
    </div>
  );
}

export default function WatchVideo() {
  return (
    <div className="content-stretch flex flex-col items-center relative size-full" data-name="Watch Video">
      <Video />
    </div>
  );
}