import svgPaths from "./svg-anokki8p5q";
import imgNavigationBar from "figma:asset/1c9b9a32cc9a815eff47bd1efabc94d4e7fe6c0e.png";
import imgRectangle from "figma:asset/97f0563d2e331b9a8b1adcb02bd9e81265f202a7.png";
import imgNavigationBar1 from "figma:asset/555810ffa68dbe0fddebab274db39d909463c2ec.png";

function CountingStarsPana() {
  return (
    <div className="absolute h-[169px] left-0 top-0 w-[398px]" data-name="Counting stars-pana 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 398 169">
        <g clipPath="url(#clip0_2173_6780)" id="Counting stars-pana 1" opacity="0.2">
          <g id="freepik--background-complete--inject-284">
            <path d={svgPaths.p1a9b2800} fill="var(--fill-0, #FDF3C7)" id="Vector" />
            <path d={svgPaths.p3416dd00} fill="var(--fill-0, #FDF3C7)" id="Vector_2" />
            <path d={svgPaths.p89e0540} fill="var(--fill-0, #FDF3C7)" id="Vector_3" />
            <path d={svgPaths.p17f08400} fill="var(--fill-0, #FDF3C7)" id="Vector_4" />
            <path d={svgPaths.p29990c00} fill="var(--fill-0, #FDF3C7)" id="Vector_5" />
            <path d={svgPaths.p1af52d00} fill="var(--fill-0, #FDF3C7)" id="Vector_6" />
            <path d={svgPaths.p14456100} fill="var(--fill-0, #FDF3C7)" id="Vector_7" />
            <path d={svgPaths.p3641ee00} fill="var(--fill-0, #FDF3C7)" id="Vector_8" />
          </g>
          <g id="freepik--Stars--inject-284">
            <path d={svgPaths.p122a4700} fill="var(--fill-0, #F99FF1)" id="Vector_9" />
            <path d={svgPaths.p2c23f380} fill="var(--fill-0, #F99FF1)" id="Vector_10" />
            <path d={svgPaths.p24d38400} fill="var(--fill-0, #F99FF1)" id="Vector_11" />
          </g>
          <path d={svgPaths.p23d07600} fill="var(--fill-0, #F99FF1)" id="Vector_12" />
          <path d={svgPaths.p174c8a80} fill="var(--fill-0, #F99FF1)" id="Vector_13" />
        </g>
        <defs>
          <clipPath id="clip0_2173_6780">
            <rect fill="white" height="169" width="398" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Battery() {
  return (
    <div className="absolute h-[3.077px] right-[7.35px] top-[5.35px] w-[6.444px]" data-name="Battery">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.44385 3.07656">
        <g id="Battery">
          <rect height="2.8399" id="Border" opacity="0.35" rx="0.899302" stroke="var(--stroke-0, black)" strokeWidth="0.236659" width="5.6798" x="0.118336" y="0.118329" />
          <path d={svgPaths.p3fa25b00} fill="var(--fill-0, black)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, black)" height="2.12993" id="Capacity" rx="0.591646" width="4.96983" x="0.425992" y="0.473317" />
        </g>
      </svg>
    </div>
  );
}

function TimeStyle() {
  return (
    <div className="absolute h-[5.206px] left-[10.18px] overflow-clip top-[4.26px] w-[12.78px]" data-name="Time Style">
      <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[5.206px] left-[6.39px] not-italic text-[4.023px] text-black text-center top-[calc(50%-2.21px)] translate-x-[-50%] w-[12.78px]">12:15</p>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="h-[12.78px] relative shrink-0 w-[90.64px]" data-name="Status bar">
      <Battery />
      <div className="absolute h-[2.864px] right-[15.53px] top-[5.49px] w-[4.057px]" data-name="Wifi">
        <div className="absolute inset-[-0.01%_0_0.01%_0]" style={{ "--fill-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.05664 2.86355">
            <path d={svgPaths.p2f27ab00} fill="var(--fill-0, black)" id="Wifi" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[2.84px] right-[21.37px] top-[5.47px] w-[4.544px]" data-name="Cellular Connection">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(0, 0, 0, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.54395 2.83984">
            <path d={svgPaths.p3f39400} fill="var(--fill-0, black)" id="Cellular Connection" />
          </svg>
        </div>
      </div>
      <TimeStyle />
    </div>
  );
}

function Icon() {
  return (
    <button className="backdrop-blur-[5.183px] backdrop-filter bg-white content-stretch cursor-pointer flex items-center justify-center p-0 relative rounded-[23.429px] shrink-0 size-[7.1px]" data-name="Icon 1">
      <div aria-hidden="true" className="absolute border-[0.237px] border-[rgba(224,224,224,0.1)] border-solid inset-0 pointer-events-none rounded-[23.429px]" />
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e1e58] text-[3.077px] text-center text-nowrap tracking-[-0.0189px]">
        <p className="leading-[4.26px]">􀆉</p>
      </div>
    </button>
  );
}

function Icons() {
  return (
    <div className="content-stretch flex gap-[2.84px] h-full items-center pl-[3.787px] pr-0 py-0 relative shrink-0" data-name="Icons">
      <Icon />
    </div>
  );
}

function LargeTitle() {
  return (
    <div className="content-stretch flex gap-[2.84px] h-[9.466px] items-center relative shrink-0" data-name="Large title">
      <Icons />
    </div>
  );
}

function Left() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Left">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-0 pr-[3.787px] py-0 relative size-full">
          <LargeTitle />
        </div>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Display:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e1e58] text-[6.626px] text-center text-nowrap tracking-[0.0899px]">
        <p className="leading-[8.046px]">Create Bill</p>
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
    <div className="content-stretch flex gap-[2.84px] items-center relative shrink-0" data-name="Large title">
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
    <div className="basis-0 grow h-full min-h-px min-w-[13.252878189086914px] relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
        <div className="content-stretch flex gap-[3.787px] items-center justify-end min-w-[inherit] pl-0 pr-[3.787px] py-0 size-full" />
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
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6651dc] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Scan and Create with AI</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[0.947px] h-[6.626px] items-center justify-center px-[1.893px] py-0 relative rounded-[1.893px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[3.077px] text-center text-nowrap text-white tracking-[-0.0189px]">
        <p className="leading-[4.26px]">Scan</p>
      </div>
    </div>
  );
}

function XlButton() {
  return (
    <div className="bg-[rgba(30,30,88,0.7)] content-stretch flex items-center justify-center relative rounded-[1.893px] shrink-0" data-name="XL Button">
      <Content1 />
    </div>
  );
}

function TextButton() {
  return (
    <div className="content-stretch flex gap-[1.893px] items-center relative shrink-0 w-full" data-name="Text + Button">
      <CompanyDetails />
      <XlButton />
    </div>
  );
}

function Container() {
  return (
    <div className="relative rounded-[2.84px] shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-full" data-name="Container" style={{ backgroundImage: "linear-gradient(165.019deg, rgb(219, 213, 251) 14.652%, rgb(235, 232, 252) 71.87%)" }}>
      <div className="flex flex-col justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[1.893px] items-start justify-end px-[3.787px] py-[2.367px] relative w-full">
          <div className="absolute h-[14.673px] left-[60.58px] top-[0.95px] w-[13.253px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.2529 14.6728">
              <path d={svgPaths.pea66980} fill="var(--fill-0, #D4CCFF)" id="Shape" />
            </svg>
          </div>
          <div className="absolute h-[8.52px] left-[77.62px] top-[8.28px] w-[7.81px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.80973 8.51971">
              <path d={svgPaths.p1edfb380} fill="var(--fill-0, #D4CCFF)" id="Shape" />
            </svg>
          </div>
          <div className="absolute left-[49.22px] size-[2.84px] top-[3.31px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.8399 2.8399">
              <path d={svgPaths.p88f5f80} fill="var(--fill-0, #D4CCFF)" id="Shape" />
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
        <div className="content-stretch flex flex-col items-start px-[3.787px] py-0 relative w-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="content-stretch flex flex-col gap-[1.893px] items-start pb-[3.787px] pt-0 px-0 relative shrink-0 w-full" data-name="Navigation bar">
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
  return <div className="absolute bg-[#b2c7ff] bottom-[-0.19px] left-0 top-0 w-[1.893px]" data-name="Background - Check" />;
}

function Title() {
  return (
    <div className="content-stretch flex items-center pb-[1.893px] pt-0 px-0 relative shrink-0 w-full" data-name="Title">
      <div className="basis-0 flex flex-col font-['SF_Pro_Text:Regular',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[2.84px]">
        <p className="leading-[3.787px]">Bill Details</p>
      </div>
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex gap-[1.893px] items-start relative shrink-0 w-full" data-name="Name">
      <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#242424] text-[4.023px] tracking-[-0.1018px]">
        <p className="leading-[5.206px]">001/24-25</p>
      </div>
    </div>
  );
}

function ViewEdit() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="View/Edit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1d40b0] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">View/Edit</p>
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
    <div className="content-stretch flex flex-col items-start pb-0 pt-[0.947px] px-0 relative shrink-0" data-name="Secondary">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">09 Sep 24</p>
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
        <div className="content-stretch flex items-start pl-0 pr-[3.787px] py-0 relative w-full">
          <Left1 />
        </div>
      </div>
    </div>
  );
}

function InvoiceTile() {
  return (
    <div className="bg-white relative rounded-[1.893px] shadow-[0px_0.473px_0.947px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-full" data-name="Invoice Tile">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-[3.787px] pr-0 py-[1.893px] relative w-full">
          <BackgroundCheck />
          <Title />
          <Details />
        </div>
      </div>
    </div>
  );
}

function BackgroundCheck1() {
  return <div className="content-stretch flex items-center justify-center px-[0.947px] py-0 self-stretch shrink-0 w-[1.893px]" data-name="Background - Check" />;
}

function Text2() {
  return (
    <div className="content-stretch flex flex-col gap-[0.473px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Select</p>
      </div>
    </div>
  );
}

function Title1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.947px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[1.893px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">Account</p>
      </div>
      <Text2 />
    </div>
  );
}

function Default() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[1.893px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[5.206px] not-italic relative text-[#d1d1d1] text-[4.023px] text-nowrap tracking-[-0.1018px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select() {
  return (
    <div className="content-stretch flex gap-[1.893px] h-full items-center relative shrink-0 w-[11.36px]" data-name="Select">
      <Default />
    </div>
  );
}

function Right1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[1.893px] pr-0 py-0 relative w-full">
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
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[1.893px] shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-[83.067px]" data-name="Select Party">
      <BackgroundCheck1 />
      <Right1 />
    </div>
  );
}

function BackgroundCheck2() {
  return <div className="content-stretch flex items-center justify-center px-[0.947px] py-0 self-stretch shrink-0 w-[1.893px]" data-name="Background - Check" />;
}

function Text3() {
  return (
    <div className="content-stretch flex flex-col gap-[0.473px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Select</p>
      </div>
    </div>
  );
}

function Title2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.947px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[1.893px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">Item</p>
      </div>
      <Text3 />
    </div>
  );
}

function Default1() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[1.893px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[5.206px] not-italic relative text-[#d1d1d1] text-[4.023px] text-nowrap tracking-[-0.1018px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select1() {
  return (
    <div className="content-stretch flex gap-[1.893px] h-full items-center relative shrink-0 w-[11.36px]" data-name="Select">
      <Default1 />
    </div>
  );
}

function Right2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[1.893px] pr-0 py-0 relative w-full">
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
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[1.893px] shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-[83.067px]" data-name="Select Item">
      <BackgroundCheck2 />
      <Right2 />
    </div>
  );
}

function BackgroundCheck3() {
  return <div className="content-stretch flex items-center justify-center px-[0.947px] py-0 self-stretch shrink-0 w-[1.893px]" data-name="Background - Check" />;
}

function Text4() {
  return (
    <div className="content-stretch flex flex-col gap-[0.473px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Select</p>
      </div>
    </div>
  );
}

function Title3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.947px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[1.893px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">Bill Sundry</p>
      </div>
      <Text4 />
    </div>
  );
}

function Default2() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[1.893px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[5.206px] not-italic relative text-[#d1d1d1] text-[4.023px] text-nowrap tracking-[-0.1018px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select2() {
  return (
    <div className="content-stretch flex gap-[1.893px] h-full items-center relative shrink-0 w-[11.36px]" data-name="Select">
      <Default2 />
    </div>
  );
}

function Right3() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[1.893px] pr-0 py-0 relative w-full">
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
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[1.893px] shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-[83.067px]" data-name="Add Bill Sundry">
      <BackgroundCheck3 />
      <Right3 />
    </div>
  );
}

function BackgroundCheck4() {
  return <div className="content-stretch flex items-center justify-center px-[0.947px] py-0 self-stretch shrink-0 w-[1.893px]" data-name="Background - Check" />;
}

function Text5() {
  return (
    <div className="content-stretch flex flex-col gap-[0.473px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Select</p>
      </div>
    </div>
  );
}

function Title4() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.947px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[1.893px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">Transporter Details</p>
      </div>
      <Text5 />
    </div>
  );
}

function Default3() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[1.893px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[5.206px] not-italic relative text-[#d1d1d1] text-[4.023px] text-nowrap tracking-[-0.1018px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select3() {
  return (
    <div className="content-stretch flex gap-[1.893px] h-full items-center relative shrink-0 w-[11.36px]" data-name="Select">
      <Default3 />
    </div>
  );
}

function Right4() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[1.893px] pr-0 py-0 relative w-full">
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
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[1.893px] shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-[83.067px]" data-name="Add Transporter">
      <BackgroundCheck4 />
      <Right4 />
    </div>
  );
}

function BackgroundCheck5() {
  return <div className="content-stretch flex items-center justify-center px-[0.947px] py-0 self-stretch shrink-0 w-[1.893px]" data-name="Background - Check" />;
}

function Text6() {
  return (
    <div className="content-stretch flex flex-col gap-[0.473px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Add</p>
      </div>
    </div>
  );
}

function Title5() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.947px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[1.893px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">Settlement</p>
      </div>
      <Text6 />
    </div>
  );
}

function Default4() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[1.893px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[5.206px] not-italic relative text-[#d1d1d1] text-[4.023px] text-nowrap tracking-[-0.1018px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select4() {
  return (
    <div className="content-stretch flex gap-[1.893px] h-full items-center relative shrink-0 w-[11.36px]" data-name="Select">
      <Default4 />
    </div>
  );
}

function Right5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[1.893px] pr-0 py-0 relative w-full">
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
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[1.893px] shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-[83.067px]" data-name="Add Settlement">
      <BackgroundCheck5 />
      <Right5 />
    </div>
  );
}

function BackgroundCheck6() {
  return <div className="content-stretch flex items-center justify-center px-[0.947px] py-0 self-stretch shrink-0 w-[1.893px]" data-name="Background - Check" />;
}

function Text7() {
  return (
    <div className="content-stretch flex flex-col gap-[0.473px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Select</p>
      </div>
    </div>
  );
}

function Title6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.947px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[1.893px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">Additional Information</p>
      </div>
      <Text7 />
    </div>
  );
}

function Default5() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[1.893px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[5.206px] not-italic relative text-[#d1d1d1] text-[4.023px] text-nowrap tracking-[-0.1018px]">􀆉</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select5() {
  return (
    <div className="content-stretch flex gap-[1.893px] h-full items-center relative shrink-0 w-[11.36px]" data-name="Select">
      <Default5 />
    </div>
  );
}

function Right6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[1.893px] pr-0 py-0 relative w-full">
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
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[1.893px] shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-[83.067px]" data-name="Additional Information">
      <BackgroundCheck6 />
      <Right6 />
    </div>
  );
}

function BackgroundCheck7() {
  return <div className="content-stretch flex items-center justify-center px-[0.947px] py-0 self-stretch shrink-0 w-[1.893px]" data-name="Background - Check" />;
}

function Text8() {
  return (
    <div className="content-stretch flex flex-col gap-[0.473px] items-start relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[4.023px] text-nowrap tracking-[-0.1018px]">
        <p className="leading-[5.206px]">Add</p>
      </div>
    </div>
  );
}

function Title7() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.947px] grow items-start min-h-px min-w-px overflow-clip px-0 py-[1.893px] relative shrink-0" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.84px] text-nowrap">
        <p className="leading-[3.787px]">Attach Files(s) | Max 2 (2MB each)</p>
      </div>
      <Text8 />
    </div>
  );
}

function Default6() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Default">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[1.893px] relative size-full">
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg] scale-y-[-100%]">
              <p className="font-['SF_Pro_Text:Regular',sans-serif] leading-[5.206px] not-italic relative text-[#d1d1d1] text-[4.023px] text-nowrap tracking-[-0.1018px]">􀈂</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Select6() {
  return (
    <div className="content-stretch flex gap-[1.893px] h-full items-center relative shrink-0 w-[11.36px]" data-name="Select">
      <Default6 />
    </div>
  );
}

function Right7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[1.893px] pr-0 py-0 relative w-full">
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
    <div className="bg-white content-stretch flex items-start overflow-clip relative rounded-[1.893px] self-stretch shadow-[0px_0.237px_0.473px_0px_rgba(0,0,0,0.14),0px_0px_0.473px_0px_rgba(0,0,0,0.12)] shrink-0 w-[85.434px]" data-name="Attach Files">
      <BackgroundCheck7 />
      <Right7 />
    </div>
  );
}

function AttachFiles1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[83.067px]" data-name="Attach Files">
      <AttachFiles />
    </div>
  );
}

function Body() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-tl-[1.42px] rounded-tr-[1.42px] shrink-0 w-full" data-name="Body">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[1.893px] items-start p-[3.787px] relative size-full">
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
      <div aria-hidden="true" className="absolute border-[#2575fc] border-[0.947px_0px_0px] border-solid inset-0 pointer-events-none rounded-tl-[1.42px] rounded-tr-[1.42px]" />
    </div>
  );
}

function Purchase() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-start overflow-clip rounded-[9.94px]" data-name="Purchase 1">
      <NavigationBar />
      <Body />
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="absolute bottom-0 h-[8.046px] left-0 right-0" data-name="Home indicator">
      <div className="absolute bg-black bottom-[1.94px] h-[1.183px] left-[calc(50%-0.32px)] rounded-[23.666px] translate-x-[-50%] w-[31.712px]" data-name="Home indicator" />
    </div>
  );
}

function Main() {
  return (
    <div className="absolute bg-white h-[196.663px] left-[3.44px] rounded-[9.94px] top-[calc(50%+56.73px)] translate-y-[-50%] w-[90.64px]" data-name="Main">
      <Purchase />
      <HomeIndicator />
    </div>
  );
}

function Camera() {
  return (
    <div className="absolute contents inset-[39.34%_15.38%_39.35%_78.31%]" data-name="Camera">
      <div className="absolute inset-[39.34%_15.38%_39.35%_78.31%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.82712 1.82712">
          <path d={svgPaths.p968a700} fill="url(#paint0_linear_2187_11230)" id="Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2187_11230" x1="1.55969" x2="0.266366" y1="1.56022" y2="0.266901">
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
      <div className="absolute inset-[39.34%_15.38%_39.35%_78.31%] mix-blend-multiply" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.82712 1.82712">
          <path d={svgPaths.p968a700} fill="url(#paint0_radial_2187_11084)" id="Vector" style={{ mixBlendMode: "multiply" }} />
          <defs>
            <radialGradient cx="0" cy="0" gradientTransform="translate(0.913561 0.913561) scale(0.913561)" gradientUnits="userSpaceOnUse" id="paint0_radial_2187_11084" r="1">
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
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.65424 3.65424">
          <path d={svgPaths.p13a45180} fill="url(#paint0_linear_2187_11228)" id="Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2187_11228" x1="1.82712" x2="1.82712" y1="3.54192" y2="-0.0583011">
              <stop stopColor="#666666" />
              <stop offset="1" stopColor="#010104" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[28.65%_12.21%_28.71%_75.17%]" data-name="Rectangle">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle} />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.4)] inset-0" />
        </div>
      </div>
      <div className="absolute inset-[37.82%_14.93%_37.83%_77.86%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.08814 2.08814">
          <path d={svgPaths.pfebc200} fill="url(#paint0_linear_2187_11208)" id="Vector" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2187_11208" x1="1.04407" x2="1.04407" y1="0.0647195" y2="2.12184">
              <stop stopColor="#0B131C" />
              <stop offset="1" stopColor="#354039" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <Camera />
      <div className="absolute inset-[51.75%_15.67%_40.64%_82.07%] mix-blend-screen" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.652544 0.652543">
          <path d={svgPaths.p38ae580} fill="url(#paint0_radial_2187_11090)" id="Vector" style={{ mixBlendMode: "screen" }} />
          <defs>
            <radialGradient cx="0" cy="0" gradientTransform="translate(0.326272 0.326272) scale(0.326272)" gradientUnits="userSpaceOnUse" id="paint0_radial_2187_11090" r="1">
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

function Frame9() {
  return (
    <div className="absolute h-[8.574px] left-[34.13px] top-[5.61px] w-[28.968px]">
      <div className="absolute h-[8.574px] left-0 top-0 w-[28.968px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.9677 8.57445">
          <path d={svgPaths.p14185080} fill="var(--fill-0, black)" id="Rectangle 1" />
        </svg>
      </div>
      <Group />
    </div>
  );
}

function PurpleBg() {
  return (
    <div className="absolute content-stretch flex isolate items-center left-[37.81px] pl-0 pr-[45.191px] py-0 right-[13.21px] top-0" data-name="Purple BG">
      <div className="h-[64.098px] mr-[-45.191px] relative shrink-0 w-[66.403px] z-[3]">
        <div className="absolute inset-[-31.65%_-30.56%]" style={{ "--fill-0": "rgba(221, 215, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106.983 104.678">
            <g filter="url(#filter0_f_2187_11114)" id="Ellipse 14">
              <path d={svgPaths.p18352000} fill="var(--fill-0, #DDD7FF)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="104.678" id="filter0_f_2187_11114" width="106.983" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2187_11114" stdDeviation="10.145" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="h-[64.098px] mr-[-45.191px] relative shrink-0 w-[66.403px] z-[2]">
        <div className="absolute inset-[-71.94%_-69.44%]" style={{ "--fill-0": "rgba(221, 215, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 158.63 156.325">
            <g filter="url(#filter0_f_2187_11078)" id="Ellipse 15">
              <path d={svgPaths.p32cde00} fill="var(--fill-0, #DDD7FF)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="156.325" id="filter0_f_2187_11078" width="158.63" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2187_11078" stdDeviation="23.0567" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="h-[64.098px] mr-[-45.191px] relative shrink-0 w-[102.372px] z-[1]">
        <div className="absolute inset-[-71.94%_-45.05%]" style={{ "--fill-0": "rgba(221, 215, 255, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 194.599 156.325">
            <g filter="url(#filter0_f_2187_11129)" id="Ellipse 16">
              <path d={svgPaths.p2bbe9a40} fill="var(--fill-0, #DDD7FF)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="156.325" id="filter0_f_2187_11129" width="194.599" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2187_11129" stdDeviation="23.0567" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Bg() {
  return (
    <div className="absolute h-[64.098px] left-[-58.56px] right-[-35.66px] top-[-12.91px]" data-name="BG">
      <PurpleBg />
    </div>
  );
}

function Handle() {
  return (
    <div className="content-stretch flex flex-col items-center justify-end pb-0 pt-[1.383px] px-0 relative shrink-0 w-[89.921px]" data-name="Handle">
      <div className="bg-white h-[4px] rounded-[2px] shrink-0 w-[36px]" data-name="Handle" />
    </div>
  );
}

function Icon1() {
  return (
    <button className="backdrop-blur-[5.049px] backdrop-filter bg-white content-stretch cursor-pointer flex items-center justify-center p-0 relative rounded-[22.826px] shrink-0 size-[6.917px]" data-name="Icon 1">
      <div aria-hidden="true" className="absolute border-[0.231px] border-[rgba(224,224,224,0.1)] border-solid inset-0 pointer-events-none rounded-[22.826px]" />
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e1e58] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">􀆉</p>
      </div>
    </button>
  );
}

function Icons1() {
  return (
    <div className="content-stretch flex gap-[2.767px] h-full items-center relative shrink-0" data-name="Icons">
      <Icon1 />
    </div>
  );
}

function Text9() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['SF_Pro_Display:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e1e58] text-[5.072px] text-center text-nowrap tracking-[-0.0599px]">
        <p className="leading-[6.456px]">Review Items</p>
      </div>
    </div>
  );
}

function LargeTitle2() {
  return (
    <div className="content-stretch flex gap-[2.767px] h-[9.223px] items-center relative shrink-0" data-name="Large title">
      <Icons1 />
      <Text9 />
    </div>
  );
}

function Left2() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Left">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[3.689px] py-0 relative size-full">
          <LargeTitle2 />
        </div>
      </div>
    </div>
  );
}

function Right8() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-[12.911775588989258px] relative shrink-0" data-name="Right">
      <div className="flex flex-row items-center justify-end min-w-[inherit] size-full">
        <div className="content-stretch flex gap-[3.689px] items-center justify-end min-w-[inherit] pl-0 pr-[3.689px] py-0 relative size-full">
          <p className="font-['SF_Pro_Text:Semibold',sans-serif] leading-[4.15px] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap text-right tracking-[-0.0184px]">8 Items extracted</p>
        </div>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Content">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Left2 />
      </div>
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Right8 />
      </div>
    </div>
  );
}

function NavTitle1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-0 py-[1.845px] relative shrink-0 w-full" data-name="Nav title">
      <Content2 />
    </div>
  );
}

function NavigationBar1() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-tl-[2.767px] rounded-tr-[2.767px] shrink-0 w-[90.613px]" data-name="Navigation bar">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-tl-[2.767px] rounded-tr-[2.767px]">
        <div className="absolute bg-white inset-0 rounded-tl-[2.767px] rounded-tr-[2.767px]" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-tl-[2.767px] rounded-tr-[2.767px] size-full" src={imgNavigationBar1} />
      </div>
      <Bg />
      <Handle />
      <NavTitle1 />
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Banana Imported Variety</p>
      </div>
    </div>
  );
}

function Unit() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">pcs.</p>
      </div>
    </div>
  );
}

function SpUnit() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹568</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit />
      </div>
    </div>
  );
}

function Primary1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item />
      <SpUnit />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 5% | Discount ₹80</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary1() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame11 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">400</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary1 />
      <Secondary1 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹1,100.00</p>
      </div>
    </div>
  );
}

function Right9() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame10 />
    </div>
  );
}

function BorderBottom() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content3 />
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content4 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button />
      <Button1 />
    </div>
  );
}

function Item2() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 2">
      <Top />
      <div className="flex flex-row items-center self-stretch">
        <Right9 />
      </div>
      <BorderBottom />
      <Frame1 />
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Leather Gloves</p>
      </div>
    </div>
  );
}

function Unit1() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">kg</p>
      </div>
    </div>
  );
}

function SpUnit1() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹450</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit1 />
      </div>
    </div>
  );
}

function Primary2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item1 />
      <SpUnit1 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 3% | Discount ₹50</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary2() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame12 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">300</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary2 />
      <Secondary2 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹1,200.00</p>
      </div>
    </div>
  );
}

function Right10() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame13 />
    </div>
  );
}

function BorderBottom1() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content5 />
    </div>
  );
}

function Content6() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content6 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button2 />
      <Button3 />
    </div>
  );
}

function Item4() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 4">
      <Top1 />
      <div className="flex flex-row items-center self-stretch">
        <Right10 />
      </div>
      <BorderBottom1 />
      <Frame2 />
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Mango Alphonso</p>
      </div>
    </div>
  );
}

function Unit2() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">dozen</p>
      </div>
    </div>
  );
}

function SpUnit2() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹900</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit2 />
      </div>
    </div>
  );
}

function Primary3() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item3 />
      <SpUnit2 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 5% | Discount ₹100</p>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary3() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame14 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">150</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary3 />
      <Secondary3 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹1,350.00</p>
      </div>
    </div>
  );
}

function Right11() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame15 />
    </div>
  );
}

function BorderBottom2() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content7 />
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content8 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button4 />
      <Button5 />
    </div>
  );
}

function Item5() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 5">
      <Top2 />
      <div className="flex flex-row items-center self-stretch">
        <Right11 />
      </div>
      <BorderBottom2 />
      <Frame3 />
    </div>
  );
}

function Item11() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Grapes Seedless</p>
      </div>
    </div>
  );
}

function Unit3() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">kg</p>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[2.767px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.76681 2.76681">
        <g clipPath="url(#clip0_2187_10992)" id="Icon">
          <path d={svgPaths.p3a338e80} fill="var(--fill-0, #BC4B09)" id="Shape" />
        </g>
        <defs>
          <clipPath id="clip0_2187_10992">
            <rect fill="white" height="2.76681" width="2.76681" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex h-full items-center pb-0 pt-[0.461px] px-0 relative shrink-0">
      <Icon2 />
    </div>
  );
}

function UnitMismatch() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-[4.15px] items-center px-[0.461px] py-0 relative rounded-[0.922px] shrink-0" data-name="Unit mismatch" style={{ backgroundImage: "linear-gradient(261.391deg, rgb(250, 211, 189) 45.855%, rgb(255, 249, 245) 56.832%)" }}>
      <Frame16 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#bc4b09] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">pcs.</p>
      </div>
    </div>
  );
}

function SpUnit3() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹300</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit3 />
      </div>
      <UnitMismatch />
    </div>
  );
}

function Primary4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item11 />
      <SpUnit3 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 2% | Discount ₹30</p>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary4() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame17 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">100</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary4 />
      <Secondary4 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹570.00</p>
      </div>
    </div>
  );
}

function Right12() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame18 />
    </div>
  );
}

function BorderBottom3() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content9 />
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content10 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button6 />
      <Button7 />
    </div>
  );
}

function Item6() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 6">
      <Top3 />
      <div className="flex flex-row items-center self-stretch">
        <Right12 />
      </div>
      <BorderBottom3 />
      <Frame4 />
    </div>
  );
}

function Item12() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Orange Navel</p>
      </div>
    </div>
  );
}

function Unit4() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">kg</p>
      </div>
    </div>
  );
}

function SpUnit4() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹500</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit4 />
      </div>
    </div>
  );
}

function Primary5() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item12 />
      <SpUnit4 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 4% | Discount ₹20</p>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary5() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame19 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">250</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top4() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary5 />
      <Secondary5 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹1,200.00</p>
      </div>
    </div>
  );
}

function Right13() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame20 />
    </div>
  );
}

function BorderBottom4() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content11 />
    </div>
  );
}

function Content12() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content12 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button8 />
      <Button9 />
    </div>
  );
}

function Item7() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 7">
      <Top4 />
      <div className="flex flex-row items-center self-stretch">
        <Right13 />
      </div>
      <BorderBottom4 />
      <Frame5 />
    </div>
  );
}

function Item13() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Pineapple Fresh</p>
      </div>
    </div>
  );
}

function Unit5() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">pcs.</p>
      </div>
    </div>
  );
}

function SpUnit5() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹400</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit5 />
      </div>
    </div>
  );
}

function Primary6() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item13 />
      <SpUnit5 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 6% | Discount ₹40</p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary6() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame21 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">200</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top5() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary6 />
      <Secondary6 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹800.00</p>
      </div>
    </div>
  );
}

function Right14() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame22 />
    </div>
  );
}

function BorderBottom5() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content13 />
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content14 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button10 />
      <Button11 />
    </div>
  );
}

function Item8() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 8">
      <Top5 />
      <div className="flex flex-row items-center self-stretch">
        <Right14 />
      </div>
      <BorderBottom5 />
      <Frame6 />
    </div>
  );
}

function Item14() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Strawberry Frozen</p>
      </div>
    </div>
  );
}

function Unit6() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">kg</p>
      </div>
    </div>
  );
}

function SpUnit6() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹700</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit6 />
      </div>
    </div>
  );
}

function Primary7() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item14 />
      <SpUnit6 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 5% | Discount ₹50</p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary7() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame23 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">120</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary7 />
      <Secondary7 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹840.00</p>
      </div>
    </div>
  );
}

function Right15() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame24 />
    </div>
  );
}

function BorderBottom6() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content15() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content15 />
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content16 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button12 />
      <Button13 />
    </div>
  );
}

function Item9() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 9">
      <Top6 />
      <div className="flex flex-row items-center self-stretch">
        <Right15 />
      </div>
      <BorderBottom6 />
      <Frame7 />
    </div>
  );
}

function Item15() {
  return (
    <div className="content-stretch flex gap-[1.383px] items-center relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] max-w-[46.11348342895508px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px] overflow-ellipsis overflow-hidden">Papaya Local</p>
      </div>
    </div>
  );
}

function Unit7() {
  return (
    <div className="content-stretch flex gap-[0.461px] h-full items-center relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">pcs.</p>
      </div>
    </div>
  );
}

function SpUnit7() {
  return (
    <div className="content-stretch flex gap-[0.922px] items-center justify-center relative shrink-0" data-name="SP & unit">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">₹350</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[2.997px] text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">|</p>
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Unit7 />
      </div>
    </div>
  );
}

function Primary8() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Primary">
      <Item15 />
      <SpUnit7 />
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.767px] text-nowrap">
        <p className="leading-[3.689px]">Tax: 3% | Discount ₹25</p>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#808080] text-[2.306px] text-nowrap">
        <p className="leading-[2.767px]">Qty.</p>
      </div>
    </div>
  );
}

function Secondary8() {
  return (
    <div className="bg-[#f5f5f5] max-w-[29.512630462646484px] relative rounded-[0.922px] shrink-0 w-full" data-name="Secondary">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[1.383px] py-[0.461px] relative w-full">
          <Frame25 />
          <div className="basis-0 flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#808080] text-[3.459px] text-center tracking-[-0.053px]">
            <p className="leading-[4.611px]">180</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Top7() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[0.922px] grow items-start min-h-px min-w-[33.20170974731445px] relative shrink-0" data-name="Top">
      <Primary8 />
      <Secondary8 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center min-h-px min-w-px pb-0 pt-[2.306px] px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#616161] text-[3.459px] text-nowrap tracking-[-0.053px]">
        <p className="leading-[4.611px]">₹630.00</p>
      </div>
    </div>
  );
}

function Right16() {
  return (
    <div className="content-stretch flex flex-col gap-[1.845px] h-full items-center relative shrink-0 w-[16.831px]" data-name="Right">
      <Frame26 />
    </div>
  );
}

function BorderBottom7() {
  return (
    <div className="absolute bottom-[0.15px] h-[0.231px] left-[calc(50%-0.58px)] translate-x-[-50%] w-[86.924px]" data-name="Border bottom">
      <div className="absolute bg-[#e0e0e0] bottom-[-0.77px] h-[0.5px] left-0 right-[-290.08px]" data-name="Color" />
    </div>
  );
}

function Content17() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Change Item</p>
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#1e5cdf] border-[0.231px] border-solid inset-0 pointer-events-none rounded-[1.845px]" />
      <Content17 />
    </div>
  );
}

function Content18() {
  return (
    <div className="content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b10e1c] text-[2.997px] text-center text-nowrap tracking-[-0.0184px]">
        <p className="leading-[4.15px]">Remove</p>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[1.845px] shrink-0" data-name="Button">
      <Content18 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute bottom-[0.15px] content-stretch flex gap-[1.845px] items-start justify-end p-[1.845px] right-[-0.08px]">
      <Button14 />
      <Button15 />
    </div>
  );
}

function Item10() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pb-[1.383px] pt-[0.922px] px-[1.845px] relative rounded-[0.922px] shrink-0 w-[86.924px]" data-name="Item 10">
      <Top7 />
      <div className="flex flex-row items-center self-stretch">
        <Right16 />
      </div>
      <BorderBottom7 />
      <Frame8 />
    </div>
  );
}

function List() {
  return (
    <div className="basis-0 bg-white content-stretch flex flex-col grow items-center min-h-px min-w-px overflow-x-clip overflow-y-auto relative rounded-[2.767px] shrink-0 w-full" data-name="List">
      <Item2 />
      <Item4 />
      <Item5 />
      <Item6 />
      <Item7 />
      <Item8 />
      <Item9 />
      <Item10 />
    </div>
  );
}

function Body1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Body">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[1.845px] py-0 relative size-full">
          <List />
        </div>
      </div>
    </div>
  );
}

function InvoiceAddItem() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center" data-name="Invoice - Add Item">
      <NavigationBar1 />
      <Body1 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[5.764px] relative shrink-0 w-[40.708px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['SF_Pro_Display:Semibold',sans-serif] leading-[5.764px] left-0 not-italic text-[#242424] text-[4.611px] text-nowrap top-[-0.08px] tracking-[-0.1038px]">Total</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[7.839px] relative shrink-0 w-[40.708px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="basis-0 font-['SF_Pro_Display:Bold',sans-serif] grow leading-[7.839px] min-h-px min-w-px not-italic relative shrink-0 text-[#242424] text-[6.456px] tracking-[0.0876px]">₹ 7,690</p>
      </div>
    </div>
  );
}

function Total() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[0.461px] h-[14.063px] items-start justify-center left-[3.69px] top-0 w-[40.708px]" data-name="Total">
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

function Content19() {
  return (
    <div className="content-stretch flex gap-[1.845px] h-[11.99px] items-center justify-center px-[4.611px] py-0 relative rounded-[2.767px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Display:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[6.456px] text-center text-nowrap text-white tracking-[0.0876px]">
        <p className="leading-[7.839px]">Continue</p>
      </div>
    </div>
  );
}

function XlButton1() {
  return (
    <div className="bg-[#1e5cdf] content-stretch flex items-center justify-center relative rounded-[2.767px] shrink-0 w-[40.695px]" data-name="XL Button">
      <Content19 />
    </div>
  );
}

function Right17() {
  return (
    <div className="absolute content-stretch flex gap-[1.845px] items-center left-[46.24px] top-[1.04px] w-[40.695px]" data-name="Right">
      <XlButton1 />
    </div>
  );
}

function Search() {
  return (
    <div className="absolute h-[14.063px] left-0 top-[1.84px] w-[90.638px]" data-name="Search">
      <Total />
      <Right17 />
    </div>
  );
}

function HomeIndicator1() {
  return <div className="absolute bg-black h-[1.153px] left-[29.99px] rounded-[23.057px] top-[19.6px] w-[30.896px]" data-name="HomeIndicator2" />;
}

function BottomPanel() {
  return (
    <div className="absolute bg-white bottom-0 h-[22.594px] left-0 overflow-clip right-0 rounded-tl-[2.767px] rounded-tr-[2.767px] shadow-[0px_3.228px_6.64px_0px_rgba(0,0,0,0.24),0px_0px_1.845px_0px_rgba(0,0,0,0.2)]" data-name="BottomPanel">
      <Search />
      <HomeIndicator1 />
    </div>
  );
}

function ReviewItem() {
  return (
    <div className="absolute bg-[#fafafa] h-[177.767px] left-[3.21px] overflow-clip rounded-tl-[2.767px] rounded-tr-[2.767px] shadow-[0px_3.228px_6.64px_0px_rgba(0,0,0,0.24),0px_0px_1.845px_0px_rgba(0,0,0,0.2)] top-[35.47px] w-[90.613px]" data-name="Review Item">
      <InvoiceAddItem />
      <BottomPanel />
    </div>
  );
}

function Iphone() {
  return (
    <div className="absolute h-[86.8px] left-[186px] overflow-clip top-[9px] w-[97.03px]" data-name="iphone 16">
      <Main />
      <div className="absolute bg-[#494848] h-[86.8px] left-1/2 opacity-50 rounded-[13.02px] top-[calc(50%+1.86px)] translate-x-[-50%] translate-y-[-50%] w-[90.83px]" />
      <div className="absolute h-[201.633px] left-[0.12px] top-[-0.1px] w-[96.981px]" data-name="Flattened">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96.9814 201.633">
          <path clipRule="evenodd" d={svgPaths.p228c9280} fill="var(--fill-0, black)" fillRule="evenodd" id="Flattened" />
        </svg>
      </div>
      <Frame9 />
      <ReviewItem />
    </div>
  );
}

function Title8() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center leading-[0] not-italic relative shrink-0 tracking-[0.38px] w-[164px]" data-name="Title">
      <div className="flex flex-col font-['SF_Pro_Display:Semibold',sans-serif] justify-center min-w-full relative shrink-0 text-[#1b3b6f] text-[16px] w-[min-content]">
        <p className="leading-[normal]">Create Bills with AI</p>
      </div>
      <div className="flex flex-col font-['SF_Pro_Display:Regular',sans-serif] justify-center min-w-full relative shrink-0 text-[#46536c] text-[12px] w-[min-content]">
        <p className="leading-[normal]">AI that auto-fills details and cuts manual work.</p>
      </div>
    </div>
  );
}

function AiScanBanner() {
  return (
    <div className="bg-[#fafbff] h-[85px] relative rounded-[16px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.14),0px_0px_2px_0px_rgba(0,0,0,0.12)] shrink-0 w-full" data-name="AI Scan Banner">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative size-full">
          <CountingStarsPana />
          <div className="absolute flex h-[241.674px] items-center justify-center left-[-125.41px] top-[-141.7px] w-[268.373px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
            <div className="flex-none rotate-[330.998deg] skew-x-[0.727deg]">
              <div className="h-[156.537px] relative w-[218.094px]" data-name="Vector">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 218.094 156.537">
                  <path d={svgPaths.p1334d900} fill="var(--fill-0, #F0F5FE)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute flex h-[220.923px] items-center justify-center left-[259.94px] top-[8.75px] w-[248.748px]" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
            <div className="flex-none rotate-[151.843deg] skew-x-[0.727deg]">
              <div className="h-[142.264px] relative w-[204.192px]" data-name="Vector">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 204.192 142.264">
                  <path d={svgPaths.p1bd34f90} fill="var(--fill-0, #E7EEFE)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
          <Iphone />
          <Title8 />
        </div>
      </div>
    </div>
  );
}

export default function Ai() {
  return (
    <div className="relative size-full" data-name="AI">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pb-[16px] pt-[0px] px-[12px] relative size-full pr-[12px] pl-[12px]">
          <AiScanBanner />
        </div>
      </div>
    </div>
  );
}