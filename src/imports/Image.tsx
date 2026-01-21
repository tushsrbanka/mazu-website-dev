import svgPaths from "./svg-uy2cqb9zio";
import imgDisplayPasteYourImg from "figma:asset/3ce029c321266ca76ea1ed7c1dccdb5a72655347.png";
import imgBusyAndIndiaMart21 from "figma:asset/d6ea918ffbd33f61b297da85218a68b543fd11e2.png";
import imgRectangle3287 from "figma:asset/55054b248762848cc1cf9c3c7a0d7dc0f0869838.png";

function ScreenBody() {
  return (
    <div className="absolute inset-[1.28%_5.02%_-5.65%_5.02%]" data-name="Screen body">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3818 2610">
        <g id="Screen body">
          <path d={svgPaths.p26e87b00} fill="var(--fill-0, black)" id="Body" />
          <path clipRule="evenodd" d={svgPaths.p187c1e80} fill="var(--fill-0, #201F24)" fillRule="evenodd" id="Inner border" />
          <path d={svgPaths.p25496900} fill="url(#paint0_linear_76_975)" id="Rectangle" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_76_975" x1="1905.67" x2="1905.67" y1="2509.69" y2="2597.82">
            <stop stopColor="#222222" />
            <stop offset="0.0852114" stopColor="#242424" />
            <stop offset="0.830431" stopColor="#242424" />
            <stop offset="1" stopColor="#201F24" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function DisplayPasteYourImg() {
  return (
    <div className="absolute inset-[3.73%_6.37%_0.02%_6.33%]" data-name="Display > Paste your img">
      <img alt="" className="block max-w-none size-full" height="2406.239" src={imgDisplayPasteYourImg} width="3704.038" />
    </div>
  );
}

function Camera() {
  return (
    <div className="absolute inset-[4.07%_49.67%_94.73%_49.63%]" data-name="Camera">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Camera">
          <path d={svgPaths.p2acaae00} fill="var(--fill-0, #0F0F0F)" id="Ellipse 1" stroke="var(--stroke-0, #151515)" strokeWidth="2.05537" />
          <ellipse cx="13.4775" cy="18.4696" fill="var(--fill-0, #16181E)" id="Ellipse 4" rx="3.49403" ry="3.49508" />
          <ellipse cx="13.4775" cy="13.4799" fill="var(--fill-0, #0A0B0D)" id="Ellipse 3" rx="3.49403" ry="3.49508" />
          <ellipse cx="14.9749" cy="14.9778" fill="var(--fill-0, #1F2531)" id="Ellipse 2" opacity="0.6" rx="4.99142" ry="4.99297" />
        </g>
      </svg>
    </div>
  );
}

function Screen() {
  return (
    <div className="absolute contents inset-[1.28%_5.02%_-5.65%_5.02%]" data-name="Screen">
      <ScreenBody />
      <DisplayPasteYourImg />
      <div className="absolute inset-[3.73%_44.29%_93.2%_44.24%]" data-name="Сhelka">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 487 77">
          <path d={svgPaths.p2b1ac400} fill="var(--fill-0, black)" id="Ð¡helka" />
        </svg>
      </div>
      <Camera />
    </div>
  );
}

function MacBookContents() {
  return (
    <div className="absolute contents inset-[1.28%_5.02%_-5.65%_5.02%]" data-name="MacBook contents">
      <Screen />
    </div>
  );
}

function Component() {
  return (
    <div className="relative shrink-0 w-full" data-name="1">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[11.527px] items-center justify-center px-[46.108px] py-0 relative w-full">
          <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            Original Copy
          </p>
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex flex-col gap-[11.527px] items-start justify-center relative shrink-0" data-name="Logo">
      <div className="h-[110.836px] relative shrink-0 w-[288.174px]" data-name="BUSY and India Mart (2) 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgBusyAndIndiaMart21} />
      </div>
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold leading-[63.398px] relative shrink-0 text-[#242424] text-[46.108px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Busy Infotech Pvt. Ltd.
      </p>
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        GSTIN - 07AJJPR9832R1Z3
      </p>
    </div>
  );
}

function CompanyDet() {
  return <div className="absolute h-[237.633px] left-[515.84px] top-0 w-[239.185px]" data-name="Company Det" />;
}

function Company() {
  return (
    <div className="box-border content-stretch flex gap-[23.054px] items-center justify-center px-[23.054px] py-0 relative shrink-0" data-name="Company">
      <Logo />
      <CompanyDet />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col font-['Roboto:Regular',_sans-serif] font-normal items-start justify-center leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap text-right whitespace-pre">
      <p className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        +91 9876543210
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        admin@busy.in
      </p>
    </div>
  );
}

function Address() {
  return (
    <div className="content-stretch flex flex-col gap-[11.527px] items-end justify-center relative self-stretch shrink-0" data-name="Address">
      <div className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-right w-[512.951px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="mb-0">{`Address- E-3, Rani Jhansi Road, `}</p>
        <p className="mb-0">Block E 4, Jhandewalan,</p>
        <p>New Delhi, 110055.</p>
      </div>
      <Frame6 />
    </div>
  );
}

function Company1() {
  return (
    <div className="box-border content-stretch flex items-start justify-between px-0 py-[23.054px] relative shrink-0 w-[1394.76px]" data-name="Company">
      <Company />
      <Address />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
      <Component />
      <Company1 />
    </div>
  );
}

function TaxInvoice() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tax Invoice">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center px-[23.054px] py-[11.527px] relative w-full">
          <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            Tax Invoice
          </p>
        </div>
      </div>
    </div>
  );
}

function BillTo() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5.763px] items-start justify-center px-[46.108px] py-[23.054px] relative rounded-[17.29px] shrink-0 w-[488.456px]" data-name="Bill to">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[2.882px] border-solid inset-0 pointer-events-none rounded-[17.29px]" />
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Bill To:
      </p>
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Rakesh Kumar
      </p>
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        07AJJPR9832R1Z3
      </p>
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>{`9876543210 & admin@busy.in`}</p>
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] w-[389.036px] whitespace-pre-wrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`E-3, Rani Jhansi Road,  Block E 4, Jhandewalan, New Delhi, 110055.`}</p>
    </div>
  );
}

function ShipTo() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[17.29px] shrink-0" data-name="Ship to">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[2.882px] border-solid inset-0 pointer-events-none rounded-[17.29px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[5.763px] items-start justify-center leading-[40.344px] px-[46.108px] py-[23.054px] relative text-[28.817px] w-full">
          <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold not-italic relative shrink-0 text-[#424242] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            Ship To:
          </p>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#616161] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            Rakesh Kumar
          </p>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#424242] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            07AJJPR9832R1Z3
          </p>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#616161] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>{`9876543210 & admin@busy.in`}</p>
          <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#616161] w-[389.036px] whitespace-pre-wrap" style={{ fontVariationSettings: "'wdth' 100" }}>{`E-3, Rani Jhansi Road,  Block E 4, Jhandewalan, New Delhi, 110055.`}</p>
        </div>
      </div>
    </div>
  );
}

function InvDetails() {
  return (
    <div className="content-stretch flex gap-[23.054px] h-full items-center justify-center relative shrink-0 w-[999.966px]" data-name="Inv Details">
      <BillTo />
      <ShipTo />
    </div>
  );
}

function InvoiceNumber() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center leading-[40.344px] relative shrink-0 text-[28.817px] text-nowrap text-right whitespace-pre" data-name="Invoice Number">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#616161]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Invoice Number:
      </p>
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold relative shrink-0 text-[#424242]" style={{ fontVariationSettings: "'wdth' 100" }}>
        PKR/0002/23-24
      </p>
    </div>
  );
}

function DateTime() {
  return (
    <div className="content-stretch flex flex-col font-['Roboto:SemiBold',_sans-serif] font-semibold items-end justify-center leading-[40.344px] relative shrink-0 text-[#424242] text-[28.817px] text-nowrap text-right whitespace-pre" data-name="Date & Time">
      <p className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        7th August, 2023
      </p>
      <p className="relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
        2:38PM
      </p>
    </div>
  );
}

function InvoiceDate() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center relative shrink-0" data-name="Invoice Date">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap text-right whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Invoice Date:
      </p>
      <DateTime />
    </div>
  );
}

function DueDate() {
  return (
    <div className="content-stretch flex flex-col items-end justify-center leading-[40.344px] relative shrink-0 text-[28.817px] text-nowrap text-right whitespace-pre" data-name="Due Date">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal relative shrink-0 text-[#616161]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Due Date:
      </p>
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold relative shrink-0 text-[#424242]" style={{ fontVariationSettings: "'wdth' 100" }}>
        21st August, 2023
      </p>
    </div>
  );
}

function InvDet() {
  return (
    <div className="content-stretch flex flex-col h-full items-end justify-between relative shrink-0" data-name="Inv Det">
      <InvoiceNumber />
      <InvoiceDate />
      <DueDate />
    </div>
  );
}

function InvDetails1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Inv Details">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[23.054px] py-0 relative w-full">
          <div className="flex flex-row items-center self-stretch">
            <InvDetails />
          </div>
          <div className="flex flex-row items-center self-stretch">
            <InvDet />
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col gap-[11.527px] items-center justify-center relative shrink-0 w-full" data-name="Header">
      <Frame7 />
      <TaxInvoice />
      <InvDetails1 />
    </div>
  );
}

function ItemName() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-[43.226px] py-[17.29px] relative shrink-0 w-[438.025px]" data-name="Item Name">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">ITEMS</p>
      </div>
    </div>
  );
}

function Qt() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Qt.">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">QTY.</p>
      </div>
    </div>
  );
}

function Lp() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="LP">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">RATE</p>
      </div>
    </div>
  );
}

function Disc() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Disc">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">DISC.</p>
      </div>
    </div>
  );
}

function Disc1() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Disc">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">TAX</p>
      </div>
    </div>
  );
}

function Disc2() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center p-[17.29px] relative shrink-0 w-[230.54px]" data-name="Disc">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">AMOUNT</p>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between relative rounded-tl-[17.29px] rounded-tr-[17.29px] shrink-0 w-full" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0px_0px_2.882px] border-solid inset-0 pointer-events-none rounded-tl-[17.29px] rounded-tr-[17.29px]" />
      <ItemName />
      <Qt />
      <Lp />
      <Disc />
      <Disc1 />
      <Disc2 />
    </div>
  );
}

function ItemName1() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[438.025px]" data-name="Item Name">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <ol className="list-decimal" start="1">
          <li className="ms-[43.225px]">
            <span className="leading-[40.344px]">Apple Red</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Qt1() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Qt.">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">100 kgs.</p>
      </div>
    </div>
  );
}

function Lp1() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="LP">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">200</p>
      </div>
    </div>
  );
}

function Disc3() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Disc">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">10%</p>
      </div>
    </div>
  );
}

function Tax() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Tax">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">5%</p>
      </div>
    </div>
  );
}

function Amount() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center p-[17.29px] relative shrink-0 w-[230.54px]" data-name="Amount">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">18,900</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Item1">
      <ItemName1 />
      <Qt1 />
      <Lp1 />
      <Disc3 />
      <Tax />
      <Amount />
    </div>
  );
}

function ItemName2() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[438.025px]" data-name="Item Name">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <ol className="list-decimal" start="2">
          <li className="ms-[43.225px]">
            <span className="leading-[40.344px]">Mango Safeda</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function Qt2() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Qt.">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">100 kgs.</p>
      </div>
    </div>
  );
}

function Lp2() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="LP">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">200</p>
      </div>
    </div>
  );
}

function Disc4() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Disc">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">10%</p>
      </div>
    </div>
  );
}

function Tax5() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center px-0 py-[17.29px] relative shrink-0 w-[161.378px]" data-name="Tax">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">12%</p>
      </div>
    </div>
  );
}

function Amount1() {
  return (
    <div className="box-border content-stretch flex gap-[5.763px] items-center p-[17.29px] relative shrink-0 w-[230.54px]" data-name="Amount">
      <div className="flex flex-col font-['Roboto_Flex:Regular',_sans-serif] font-normal justify-end leading-[0] not-italic relative shrink-0 text-[#242424] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[40.344px] whitespace-pre">20,160</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Item1">
      <ItemName2 />
      <Qt2 />
      <Lp2 />
      <Disc4 />
      <Tax5 />
      <Amount1 />
    </div>
  );
}

function Items() {
  return (
    <div className="content-stretch flex flex-col gap-[5.763px] items-start relative shrink-0 w-full" data-name="Items">
      <Item1 />
      <Item2 />
    </div>
  );
}

function ItemBlock() {
  return (
    <div className="relative rounded-tl-[34.581px] rounded-tr-[34.581px] shrink-0 w-full" data-name="Item Block">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[23.054px] items-start p-[23.054px] relative w-full">
          <Title />
          <Items />
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        200 kgs
      </p>
    </div>
  );
}

function Qt3() {
  return (
    <div className="absolute content-stretch flex gap-[187.313px] items-start left-[423.62px] top-[11.53px]" data-name="Qt">
      <Label />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        4,000
      </p>
    </div>
  );
}

function Discount() {
  return (
    <div className="absolute content-stretch flex gap-[187.313px] items-start left-[760.78px] top-[11.53px]" data-name="Discount">
      <Label1 />
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        3,060
      </p>
    </div>
  );
}

function Tax6() {
  return (
    <div className="absolute content-stretch flex gap-[187.313px] items-start left-[927.92px] top-[11.53px]" data-name="Tax">
      <Label2 />
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        39,060
      </p>
    </div>
  );
}

function Amount2() {
  return (
    <div className="absolute content-stretch flex gap-[187.313px] items-start left-[1112.36px] top-[11.53px]" data-name="Amount">
      <Label3 />
    </div>
  );
}

function Subtotal() {
  return (
    <div className="bg-[#ebebeb] relative rounded-bl-[34.581px] rounded-br-[34.581px] shrink-0 w-full" data-name="Subtotal">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center px-[46.108px] py-[11.527px] relative w-full">
          <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            <p className="leading-[40.344px] whitespace-pre">2 Items</p>
          </div>
          <Qt3 />
          <Discount />
          <Tax6 />
          <Amount2 />
        </div>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <ItemBlock />
      <Subtotal />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Body">
      <Item />
    </div>
  );
}

function Label4() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[46.108px] relative shrink-0 text-[#424242] text-[34.581px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Tax Summary
      </p>
    </div>
  );
}

function AmountPending() {
  return (
    <div className="content-stretch flex flex-col gap-[23.054px] items-center relative shrink-0 w-full" data-name="Amount Pending">
      <Label4 />
    </div>
  );
}

function Label5() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        SGST
      </p>
    </div>
  );
}

function Label6() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        18,000
      </p>
    </div>
  );
}

function Label7() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        2.5%
      </p>
    </div>
  );
}

function Label8() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        450
      </p>
    </div>
  );
}

function Tax1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tax 1">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-0 relative w-full">
          <Label5 />
          <Label6 />
          <Label7 />
          <Label8 />
        </div>
      </div>
    </div>
  );
}

function Label9() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        CGST
      </p>
    </div>
  );
}

function Label10() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        18,000
      </p>
    </div>
  );
}

function Label11() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        2.5%
      </p>
    </div>
  );
}

function Label12() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        450
      </p>
    </div>
  );
}

function Tax2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tax 2">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-0 relative w-full">
          <Label9 />
          <Label10 />
          <Label11 />
          <Label12 />
        </div>
      </div>
    </div>
  );
}

function Label13() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        SGST
      </p>
    </div>
  );
}

function Label14() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        18,000
      </p>
    </div>
  );
}

function Label15() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        6%
      </p>
    </div>
  );
}

function Label16() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        1,080
      </p>
    </div>
  );
}

function Tax3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tax 3">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-0 relative w-full">
          <Label13 />
          <Label14 />
          <Label15 />
          <Label16 />
        </div>
      </div>
    </div>
  );
}

function Label17() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        CGST
      </p>
    </div>
  );
}

function Label18() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        18,000
      </p>
    </div>
  );
}

function Label19() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        6%
      </p>
    </div>
  );
}

function Label20() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#616161] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        1,080
      </p>
    </div>
  );
}

function Tax4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Tax 4">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-0 relative w-full">
          <Label17 />
          <Label18 />
          <Label19 />
          <Label20 />
        </div>
      </div>
    </div>
  );
}

function AmtPending() {
  return (
    <div className="box-border content-stretch flex flex-col h-[242.067px] items-center justify-between px-0 py-[11.527px] relative shrink-0 w-full" data-name="Amt Pending">
      <Tax1 />
      <Tax2 />
      <Tax3 />
      <Tax4 />
    </div>
  );
}

function Label21() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Total
      </p>
    </div>
  );
}

function Label22() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        3,060
      </p>
    </div>
  );
}

function Label23() {
  return <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 shrink-0 w-[86.452px]" data-name="Label" />;
}

function Label24() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0 w-[86.452px]" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold leading-[40.344px] not-italic relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        72,000
      </p>
    </div>
  );
}

function AmountPending1() {
  return (
    <div className="bg-[#f0f0f0] relative shrink-0 w-full" data-name="Amount Pending">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[46.108px] items-center px-[46.108px] py-[5.763px] relative w-full">
          <Label21 />
          <Label22 />
          <Label23 />
          <Label24 />
        </div>
      </div>
    </div>
  );
}

function TaxSummary() {
  return (
    <div className="relative rounded-[34.581px] shrink-0 w-[582.113px]" data-name="Tax Summary">
      <div className="box-border content-stretch flex flex-col gap-[23.054px] items-center overflow-clip px-0 py-[23.054px] relative rounded-[inherit] w-[582.113px]">
        <AmountPending />
        <AmtPending />
        <AmountPending1 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[2.882px] border-solid inset-0 pointer-events-none rounded-[34.581px]" />
    </div>
  );
}

function IconEnd1Medium() {
  return (
    <div className="relative shrink-0 size-[34.581px]" data-name="Icon End 1 medium">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
        <g id="Icon End 1 medium">
          <path d={svgPaths.p3041b3f0} fill="var(--fill-0, #FA7171)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Label25() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Cash Discount @5%
      </p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-center justify-center relative shrink-0">
      <IconEnd1Medium />
      <Label25 />
    </div>
  );
}

function Label26() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#242424] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        1,953
      </p>
    </div>
  );
}

function BillSundry1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Bill Sundry 1">
      <Frame8 />
      <Label26 />
    </div>
  );
}

function IconEnd1Medium1() {
  return (
    <div className="relative shrink-0 size-[34.581px]" data-name="Icon End 1 medium">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
        <g id="Icon End 1 medium">
          <path d={svgPaths.p3caead80} fill="var(--fill-0, #58C96A)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Label27() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Loading Charges
      </p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-center justify-center relative shrink-0">
      <IconEnd1Medium1 />
      <Label27 />
    </div>
  );
}

function Label28() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#242424] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        200
      </p>
    </div>
  );
}

function BillSundry2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Bill Sundry 2">
      <Frame9 />
      <Label28 />
    </div>
  );
}

function Frame() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[11.527px] grow items-start min-h-px min-w-px relative shrink-0">
      <BillSundry1 />
      <BillSundry2 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-0 relative w-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Label29() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold leading-[46.108px] relative shrink-0 text-[34.581px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Grand Total
      </p>
    </div>
  );
}

function Label30() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold leading-[46.108px] relative shrink-0 text-[34.581px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        37,307
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#2860cc] relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-[11.527px] relative w-full">
          <Label29 />
          <Label30 />
        </div>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[11.527px] items-center justify-center relative shrink-0 w-full">
      <Frame3 />
      <Frame1 />
    </div>
  );
}

function Label31() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold leading-[46.108px] relative shrink-0 text-[34.581px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Amount Received (Cash)
      </p>
    </div>
  );
}

function Label32() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold leading-[46.108px] relative shrink-0 text-[34.581px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        30,000
      </p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#58c96a] relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-[11.527px] relative w-full">
          <Label31 />
          <Label32 />
        </div>
      </div>
    </div>
  );
}

function Label33() {
  return (
    <div className="content-stretch flex gap-[11.527px] items-center justify-center relative shrink-0 w-[766.544px]" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#242424] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Thirty-Seven Thousand Three Hundred Seven
      </p>
    </div>
  );
}

function Label34() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Invoice Balance
      </p>
    </div>
  );
}

function Label35() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#242424] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        7,307
      </p>
    </div>
  );
}

function InvoiceBalance() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Invoice balance">
      <Label34 />
      <Label35 />
    </div>
  );
}

function Label36() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#424242] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Ledger Balance
      </p>
    </div>
  );
}

function Label37() {
  return (
    <div className="box-border content-stretch flex gap-[11.527px] items-end pb-[5.763px] pt-0 px-0 relative shrink-0" data-name="Label">
      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[40.344px] relative shrink-0 text-[#242424] text-[28.817px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        12,550
      </p>
    </div>
  );
}

function InvoiceBalance1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Invoice balance">
      <Label36 />
      <Label37 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[11.527px] grow items-center min-h-px min-w-px relative shrink-0">
      <InvoiceBalance />
      <InvoiceBalance1 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between px-[46.108px] py-0 relative w-full">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[11.527px] items-center justify-center relative shrink-0 w-full">
      <Frame5 />
      <Label33 />
      <Frame4 />
    </div>
  );
}

function BillSundry() {
  return (
    <div className="basis-0 bg-white box-border content-stretch flex flex-col gap-[23.054px] grow items-center justify-center min-h-px min-w-px overflow-clip px-0 py-[23.054px] relative rounded-[34.581px] shadow-[0px_23.054px_46.108px_0px_rgba(0,0,0,0.14),0px_0px_5.763px_0px_rgba(0,0,0,0.12)] shrink-0" data-name="Bill Sundry">
      <Frame11 />
      <Frame10 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[46.108px] items-center relative shrink-0 w-full">
      <TaxSummary />
      <BillSundry />
    </div>
  );
}

function Footer() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-[92.216px] grow items-start min-h-px min-w-px px-0 py-[34.581px] relative shrink-0 w-full" data-name="Footer">
      <Frame12 />
    </div>
  );
}

function Page() {
  return (
    <div className="absolute bg-[#e6e6e6] bottom-[34.58px] content-stretch flex items-center justify-center overflow-clip right-[46.11px] rounded-bl-[17.29px] rounded-tl-[17.29px] size-[80.689px]" data-name="Page">
      <p className="font-['Roboto:SemiBold',_sans-serif] font-semibold leading-[46.108px] relative shrink-0 text-[#2860cc] text-[34.581px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        1/2
      </p>
    </div>
  );
}

function InvoiceComplete() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[23.054px] h-[1884.66px] items-center p-[23.054px] relative rounded-[34.581px] shadow-[0px_23.054px_46.108px_0px_rgba(0,0,0,0.14),0px_0px_5.763px_0px_rgba(0,0,0,0.12)] shrink-0 w-[1440.87px]" data-name="Invoice Complete">
      <Header />
      <Body />
      <Footer />
      <Page />
    </div>
  );
}

function Image() {
  return (
    <div className="absolute bottom-[-581.06px] box-border content-stretch flex items-center justify-center left-[-410.86px] shadow-[34.443px_0px_74.627px_0px_rgba(0,0,0,0.25)]" data-name="image">
      <InvoiceComplete />
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-[#e549ff] box-border content-stretch flex gap-[51.491px] items-center p-[20.596px] relative rounded-[509.759px] shrink-0">
      <p className="font-['SF_Pro_Text:Semibold',_sans-serif] leading-[84.96px] not-italic relative shrink-0 text-[65.651px] text-nowrap text-white tracking-[-1.6606px] whitespace-pre">􀜎</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute bg-[#f8ceff] box-border content-stretch flex gap-[42.48px] h-[212.4px] items-center left-[-629px] px-[70.8px] py-[28.32px] rounded-[53.512px] shadow-[0px_0px_60.888px_0px_rgba(0,0,0,0.25)] top-[1037.1px]">
      <Frame14 />
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[70.8px] text-black text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[155.76px] whitespace-pre">Customise templates however you want</p>
      </div>
    </div>
  );
}

function DocumentOnePage() {
  return (
    <div className="relative shrink-0 size-[160.735px]" data-name="Document One Page">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 161 161">
        <g id="Document One Page">
          <path d={svgPaths.p1d3c9480} fill="var(--fill-0, #212121)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-[#eaa907] box-border content-stretch flex gap-[114.811px] items-center p-[45.924px] relative rounded-[1136.62px] shrink-0">
      <DocumentOnePage />
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute bg-[#fff4bd] bottom-[-320.03px] box-border content-stretch flex gap-[94.719px] h-[473.594px] items-center px-[157.865px] py-[63.146px] right-[270.46px] rounded-[119.651px] shadow-[0px_0px_135.764px_0px_rgba(0,0,0,0.25)]">
      <Frame16 />
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',_sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[157.865px] text-black text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[347.302px] whitespace-pre">500+ templates to choose from</p>
      </div>
    </div>
  );
}

function MacBookPro() {
  return (
    <div className="absolute h-[2500px] left-0 top-0 w-[4242.9px]" data-name="MacBook Pro 14">
      <div className="absolute bottom-0 h-[2097.79px] left-1/2 rounded-tl-[63.091px] rounded-tr-[63.091px] translate-x-[-50%] w-[4242.9px]">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-tl-[63.091px] rounded-tr-[63.091px] size-full" src={imgRectangle3287} />
      </div>
      <MacBookContents />
      <Image />
      <Frame15 />
      <Frame13 />
    </div>
  );
}

export default function Image1() {
  return (
    <div className="relative size-full" data-name="image">
      <MacBookPro />
    </div>
  );
}