import svgPaths from "./svg-kuk8i3lbzk";
import imgImageMazuLogo from "figma:asset/20e7e2d4e8a6d6db55c527cca708b5d1dfbc855b.png";
import imgImageApple from "figma:asset/b5589ac62e1944409e10d4ecfb036c20bee4731b.png";
import imgImage from "figma:asset/a71b223641c72991c907b4d29333fc3fbfb00aa8.png";
import imgImageWithFallback from "figma:asset/efbc3e169298a5dbf758f8ede01a4dcb113f6738.png";
import imgImageWithFallback1 from "figma:asset/c90c6b16e1a6e8c7e36fdf81df8f5cce87a4d779.png";
import imgImageWithFallback2 from "figma:asset/b89cfa89199fe40d8ca5cce3c9b1fcc97421a7d0.png";
import imgImageWithFallback3 from "figma:asset/95f3b78c8c32c9552b2a00776a1b0a839bc40a5e.png";
import imgImageWithFallback4 from "figma:asset/b0d383335a950ab5c4be7045caf4f202cafd1189.png";
import imgContainer1 from "figma:asset/b4b3b51fac562b300aad1a7ff82ef621565914c9.png";
import imgImage1 from "figma:asset/f73239a313fb1725026e5a5c4e0da330e80480a6.png";
import imgImage2 from "figma:asset/983ba02ba09ef06d5756bf678550d65969232eaa.png";
import imgImage3 from "figma:asset/72399626e3e247138e61293b108da32443ae7972.png";
import imgImage4 from "figma:asset/6ef937c54a9699d9cf50cbc1b07b4e82cd285ad6.png";
import imgImage5 from "figma:asset/8bd9ef6702617e5dd3287eeecf1bdbfa1e4539b4.png";

function Icon() {
  return (
    <div className="h-[23.998px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[20.83%_16.67%_79.17%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-1px_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 2">
            <path d="M0.999915 0.999915H16.9985" id="Vector" stroke="var(--stroke-0, #2860CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99983" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[16.67%] right-[16.67%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-1px_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 2">
            <path d="M0.999915 0.999915H16.9985" id="Vector" stroke="var(--stroke-0, #2860CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99983" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[79.17%_16.67%_20.83%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-1px_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 2">
            <path d="M0.999915 0.999915H16.9985" id="Vector" stroke="var(--stroke-0, #2860CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99983" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0 size-[39.997px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[7.999px] px-[7.999px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#2860cc] h-[35.997px] relative rounded-[8px] shrink-0 w-[72.086px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative size-full">
        <p className="font-['Outfit:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[14px] text-center text-nowrap text-white">Sign Up</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex h-[39.997px] items-center justify-between left-[24px] top-[16px] w-[345.113px]" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function ImageMazuLogo() {
  return (
    <div className="absolute h-[39.997px] left-[148.76px] top-[16px] w-[95.594px]" data-name="Image (Mazu Logo)">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgImageMazuLogo} />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[rgba(255,255,255,0.95)] h-[71.994px] relative shrink-0 w-[393.109px]" data-name="Header">
      <Container1 />
      <ImageMazuLogo />
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[42px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[32px] text-center">Simplify Your GST Invoicing</p>
      </div>
    </div>
  );
}

function Subtext() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[16px] text-center">Generate fully compliant e-invoices instantly, complete with IRN, QR codes, and automatic, integrated e-way bill generation—all from a single, seamless platform.</p>
      </div>
    </div>
  );
}

function HeadingSubtext() {
  return (
    <div className="h-[179.189px] relative shrink-0 w-[361.112px]" data-name="Heading & Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative size-full">
        <Heading />
        <Subtext />
      </div>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Arrow Right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Arrow Right">
          <path d={svgPaths.p2aa31000} fill="var(--fill-0, white)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Icon1() {
  return (
    <div className="content-stretch flex h-full items-center pb-0 pt-[4px] px-0 relative shrink-0" data-name="Icon">
      <ArrowRight />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#2860cc] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center px-[24px] py-[12px] relative w-full">
          <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[27px] relative shrink-0 text-[20px] text-center text-nowrap text-white">Generate Invoice</p>
          <div className="flex flex-row items-center self-stretch">
            <Icon1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageApple() {
  return (
    <div className="relative shrink-0 size-[19.998px]" data-name="Image (Apple)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageApple} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#242424] text-[16px] text-nowrap">Download on the App Store</p>
      </div>
    </div>
  );
}

function DevicesButton() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Devices - Button">
      <div aria-hidden="true" className="absolute border-[#d1d1d1] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[9.999px] items-center justify-center px-[0.653px] py-[12.653px] relative w-full">
        <ImageApple />
        <Text />
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="h-[108.297px] relative shrink-0 w-full" data-name="Buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.999px] items-start relative size-full">
        <Button2 />
        <DevicesButton />
      </div>
    </div>
  );
}

function LeftFrame() {
  return (
    <div className="content-stretch flex flex-col gap-[23.998px] items-center relative shrink-0 w-full" data-name="LeftFrame">
      <HeadingSubtext />
      <Buttons />
    </div>
  );
}

function Hero() {
  return (
    <div className="content-stretch flex flex-col gap-[23.998px] items-start relative shrink-0 w-[361.112px]" data-name="Hero">
      <LeftFrame />
    </div>
  );
}

function Tag() {
  return (
    <div className="bg-[#f2f6fc] content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[6px] shrink-0" data-name="Tag">
      <div aria-hidden="true" className="absolute border-[#d6e2f5] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="font-['Outfit:Light',sans-serif] font-light leading-[21px] relative shrink-0 text-[#2860cc] text-[14px] text-nowrap">Features</p>
    </div>
  );
}

function Top() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Top">
      <Tag />
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span>{`All-in-one Generator `}</span>
          <span className="text-[#1b3b6f]">for invoice, sale order, quotation, performa and DC</span>
        </p>
      </div>
    </div>
  );
}

function Subtext1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Generate detailed quotes, attach additional documents, and set expiry dates so that customers can review and approve them quickly.</p>
      </div>
    </div>
  );
}

function HeadingSubtext1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading1 />
      <Subtext1 />
    </div>
  );
}

function Image() {
  return (
    <div className="relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[299.995px]" data-name="Image">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(255,255,255,0)] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[12px]" />
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-50%-50% object-cover rounded-[12px] size-full" src={imgImage} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function ImageContainer() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex h-[347.991px] items-center justify-center relative rounded-[16px] shrink-0 w-[361.112px]" data-name="Image container">
      <Image />
    </div>
  );
}

function Feature() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <HeadingSubtext1 />
        <ImageContainer />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span>{`One-click `}</span>
          <span className="text-[#1b3b6f]">{`e-invoice generation with IRN & QR codes`}</span>
        </p>
      </div>
    </div>
  );
}

function Subtext2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Give your customers the power to accept, decline, or negotiate the terms of your quotes directly through a secure customer portal.</p>
      </div>
    </div>
  );
}

function HeadingSubtext2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading2 />
      <Subtext2 />
    </div>
  );
}

function ImageWithFallback() {
  return (
    <div className="relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[299.995px]" data-name="ImageWithFallback">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(255,255,255,0)] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[12px]" />
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-50%-50% object-cover rounded-[12px] size-full" src={imgImageWithFallback} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function ImageContainer1() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex h-[347.991px] items-center justify-center relative rounded-[16px] shrink-0 w-[361.112px]" data-name="Image container">
      <ImageWithFallback />
    </div>
  );
}

function Feature1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <HeadingSubtext2 />
        <ImageContainer1 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span>{`Instant `}</span>
          <span className="text-[#1b3b6f]">E-Way Bill</span>
        </p>
      </div>
    </div>
  );
}

function Subtext3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Quickly convert accepted quotes to invoices in a single click. You can either manually do this or automate the entire process with Zoho Invoice.</p>
      </div>
    </div>
  );
}

function HeadingSubtext3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading3 />
      <Subtext3 />
    </div>
  );
}

function ImageWithFallback1() {
  return (
    <div className="relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[299.995px]" data-name="ImageWithFallback">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(255,255,255,0)] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[12px]" />
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-50%-50% object-cover rounded-[12px] size-full" src={imgImageWithFallback1} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function ImageContainer2() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex h-[347.991px] items-center justify-center relative rounded-[16px] shrink-0 w-[361.112px]" data-name="Image Container">
      <ImageWithFallback1 />
    </div>
  );
}

function Feature2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <HeadingSubtext3 />
        <ImageContainer2 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span>{`Send Invoices easily -  `}</span>
          <span className="text-[#1b3b6f]">{`WhatsApp, Email & Payment Links`}</span>
        </p>
      </div>
    </div>
  );
}

function Subtext4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Share invoices instantly through WhatsApp or Email with built-in payment links. Make it easier for customers to receive, view, and pay — all in one click.</p>
      </div>
    </div>
  );
}

function HeadingSubtext4() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading4 />
      <Subtext4 />
    </div>
  );
}

function ImageWithFallback2() {
  return (
    <div className="relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[299.995px]" data-name="ImageWithFallback">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(255,255,255,0)] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[12px]" />
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-50%-50% object-cover rounded-[12px] size-full" src={imgImageWithFallback2} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function ImageContainer3() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex h-[347.991px] items-center justify-center relative rounded-[16px] shrink-0 w-[361.112px]" data-name="Image Container">
      <ImageWithFallback2 />
    </div>
  );
}

function Feature3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <HeadingSubtext4 />
        <ImageContainer3 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          Customizable <span className="text-[#1b3b6f]">Professional Template</span>
        </p>
      </div>
    </div>
  );
}

function Subtext5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">{`Easily customize layouts, colors, and branding to match your company's identity — no design skills needed.`}</p>
      </div>
    </div>
  );
}

function HeadingSubtext5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading5 />
      <Subtext5 />
    </div>
  );
}

function ImageWithFallback3() {
  return (
    <div className="relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[299.995px]" data-name="ImageWithFallback">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(255,255,255,0)] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[12px]" />
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-50%-50% object-cover rounded-[12px] size-full" src={imgImageWithFallback3} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function ImageContainer4() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex h-[347.991px] items-center justify-center relative rounded-[16px] shrink-0 w-[361.112px]" data-name="Image Container">
      <ImageWithFallback3 />
    </div>
  );
}

function Feature4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature 5">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <HeadingSubtext5 />
        <ImageContainer4 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          Automatic Tax Calculations <span className="text-[#1b3b6f]">{`with HSN & SAC Support`}</span>
        </p>
      </div>
    </div>
  );
}

function Subtext6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Mazu automatically calculates GST and applies the correct HSN or SAC codes based on your products and services. Avoid manual errors and ensure every invoice is accurate, compliant, and ready for filing.</p>
      </div>
    </div>
  );
}

function HeadingSubtext6() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading6 />
      <Subtext6 />
    </div>
  );
}

function ImageWithFallback4() {
  return (
    <div className="relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[299.995px]" data-name="ImageWithFallback">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[rgba(255,255,255,0)] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[12px]" />
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-50%-50% object-cover rounded-[12px] size-full" src={imgImageWithFallback4} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function ImageContainer5() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex h-[347.991px] items-center justify-center relative rounded-[16px] shrink-0 w-[361.112px]" data-name="Image Container">
      <ImageWithFallback4 />
    </div>
  );
}

function Feature5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Feature 6">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <HeadingSubtext6 />
        <ImageContainer5 />
      </div>
    </div>
  );
}

function Bottom() {
  return (
    <div className="content-stretch flex flex-col gap-[59.995px] items-start relative shrink-0 w-full" data-name="Bottom">
      <Feature />
      <Feature1 />
      <Feature2 />
      <Feature3 />
      <Feature4 />
      <Feature5 />
    </div>
  );
}

function GstFeaturesPage() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center pb-0 pt-[48px] px-0 relative shrink-0 w-full" data-name="GST Features Page">
      <Top />
      <Bottom />
    </div>
  );
}

function Tag1() {
  return (
    <div className="bg-[#f2f6fc] content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[6px] shrink-0" data-name="Tag">
      <div aria-hidden="true" className="absolute border-[#d6e2f5] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="font-['Outfit:Light',sans-serif] font-light leading-[21px] relative shrink-0 text-[#2860cc] text-[14px] text-center text-nowrap">{`FAQ's`}</p>
    </div>
  );
}

function Top1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Top">
      <Tag1 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Heading">
      <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[42px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[28px] text-center">We are here to help.</p>
    </div>
  );
}

function Subtext7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Subtext">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[16px] text-center">{`FAQ's designed to provide the information you need.`}</p>
    </div>
  );
}

function HeadingSubtext7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading7 />
      <Subtext7 />
    </div>
  );
}

function Question() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Question">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[25.714px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[18px]">What is GST invoicing and why is it important?</p>
    </div>
  );
}

function Chevron() {
  return (
    <div className="relative shrink-0 size-[15.999px]" data-name="Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Chevron">
          <path d={svgPaths.p80eef00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
        </g>
      </svg>
    </div>
  );
}

function Icon2() {
  return (
    <div className="bg-[#1b3b6f] content-stretch flex items-center justify-center p-[4px] relative rounded-[2.19112e+07px] shrink-0" data-name="Icon">
      <Chevron />
    </div>
  );
}

function Right() {
  return (
    <div className="content-stretch flex items-start justify-center pb-0 pt-[6px] px-0 relative shrink-0" data-name="Right">
      <Icon2 />
    </div>
  );
}

function Question1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Question 1">
      <div aria-hidden="true" className="absolute border-[#d8e5f3] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[12px] relative w-full">
          <Question />
          <Right />
        </div>
      </div>
    </div>
  );
}

function Question6() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Question">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[25.714px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[18px]">Can I create GST-compliant invoices for free?</p>
    </div>
  );
}

function Chevron1() {
  return (
    <div className="relative shrink-0 size-[15.999px]" data-name="Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Chevron">
          <path d={svgPaths.p80eef00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
        </g>
      </svg>
    </div>
  );
}

function Icon3() {
  return (
    <div className="bg-[#1b3b6f] content-stretch flex items-center justify-center p-[4px] relative rounded-[2.19112e+07px] shrink-0" data-name="Icon">
      <Chevron1 />
    </div>
  );
}

function Right1() {
  return (
    <div className="content-stretch flex items-start justify-center pb-0 pt-[6px] px-0 relative shrink-0" data-name="Right">
      <Icon3 />
    </div>
  );
}

function Question2() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Question 2">
      <div aria-hidden="true" className="absolute border-[#d8e5f3] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[12px] relative w-full">
          <Question6 />
          <Right1 />
        </div>
      </div>
    </div>
  );
}

function Question7() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Question">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[25.714px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[18px]">What information is required for a GST invoice?</p>
    </div>
  );
}

function Chevron2() {
  return (
    <div className="relative shrink-0 size-[15.999px]" data-name="Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Chevron">
          <path d={svgPaths.p80eef00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="bg-[#1b3b6f] content-stretch flex items-center justify-center p-[4px] relative rounded-[2.19112e+07px] shrink-0" data-name="Icon">
      <Chevron2 />
    </div>
  );
}

function Right2() {
  return (
    <div className="content-stretch flex items-start justify-center pb-0 pt-[6px] px-0 relative shrink-0" data-name="Right">
      <Icon4 />
    </div>
  );
}

function Question3() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Question 3">
      <div aria-hidden="true" className="absolute border-[#d8e5f3] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[12px] relative w-full">
          <Question7 />
          <Right2 />
        </div>
      </div>
    </div>
  );
}

function Question8() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Question">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[25.714px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[18px]">How do I generate invoices for interstate vs intrastate sales?</p>
    </div>
  );
}

function Chevron3() {
  return (
    <div className="relative shrink-0 size-[15.999px]" data-name="Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Chevron">
          <path d={svgPaths.p80eef00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
        </g>
      </svg>
    </div>
  );
}

function Icon5() {
  return (
    <div className="bg-[#1b3b6f] content-stretch flex items-center justify-center p-[4px] relative rounded-[2.19112e+07px] shrink-0" data-name="Icon">
      <Chevron3 />
    </div>
  );
}

function Right3() {
  return (
    <div className="content-stretch flex items-start justify-center pb-0 pt-[6px] px-0 relative shrink-0" data-name="Right">
      <Icon5 />
    </div>
  );
}

function Question4() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Question 4">
      <div aria-hidden="true" className="absolute border-[#d8e5f3] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[12px] relative w-full">
          <Question8 />
          <Right3 />
        </div>
      </div>
    </div>
  );
}

function Question9() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Question">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[25.714px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[18px]">Can I customize my GST invoice template?</p>
    </div>
  );
}

function Chevron4() {
  return (
    <div className="relative shrink-0 size-[15.999px]" data-name="Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Chevron">
          <path d={svgPaths.p80eef00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
        </g>
      </svg>
    </div>
  );
}

function Icon6() {
  return (
    <div className="bg-[#1b3b6f] content-stretch flex items-center justify-center p-[4px] relative rounded-[2.19112e+07px] shrink-0" data-name="Icon">
      <Chevron4 />
    </div>
  );
}

function Right4() {
  return (
    <div className="content-stretch flex items-start justify-center pb-0 pt-[6px] px-0 relative shrink-0" data-name="Right">
      <Icon6 />
    </div>
  );
}

function Question5() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Question 5">
      <div aria-hidden="true" className="absolute border-[#d8e5f3] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[12px] relative w-full">
          <Question9 />
          <Right4 />
        </div>
      </div>
    </div>
  );
}

function Accordions() {
  return (
    <div className="content-stretch flex flex-col gap-[15.999px] items-start relative shrink-0 w-full" data-name="Accordions">
      <Question1 />
      <Question2 />
      <Question3 />
      <Question4 />
      <Question5 />
    </div>
  );
}

function Bottom1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Bottom">
      <HeadingSubtext7 />
      <Accordions />
    </div>
  );
}

function FaQsGstFeature() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pb-0 pt-[48px] px-0 relative shrink-0 w-[361.112px]" data-name="FAQ\'s GST Feature">
      <Top1 />
      <Bottom1 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[50.4px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[42px] text-center">Start Creating GST - complient Invoices today</p>
      </div>
    </div>
  );
}

function Subtext8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[28.8px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[18px] text-center">Generate professional E-Invooices with IRN, QR Codes and E-Way Bills in seconds. Stay 100% GST complient effortlessly.</p>
      </div>
    </div>
  );
}

function HeadingSubtext8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading & Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Heading8 />
        <Subtext8 />
      </div>
    </div>
  );
}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Arrow Right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Arrow Right">
          <path d={svgPaths.p2aa31000} fill="var(--fill-0, white)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex h-full items-center pb-0 pt-[4px] px-0 relative shrink-0">
      <ArrowRight1 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#2860cc] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center px-[24px] py-[12px] relative w-full">
          <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[27px] relative shrink-0 text-[20px] text-center text-nowrap text-white">Start Invoicing for Free</p>
          <div className="flex flex-row items-center self-stretch">
            <Frame5 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[19.2px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[16px] text-center">No credit card required</p>
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="h-full relative shrink-0" data-name="Divider">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-center justify-center relative">
        <p className="font-['Outfit:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#1b3b6f] text-[16px] text-center w-full">|</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[19.2px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[16px] text-center">100% GST Complient</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <div className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[19.2px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[16px] text-center">
          <p className="mb-0">Instant</p>
          <p>Setup</p>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative w-full">
        <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
          <Text1 />
        </div>
        <div className="flex flex-row items-center self-stretch">
          <Divider />
        </div>
        <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
          <Text2 />
        </div>
        <div className="flex flex-row items-center self-stretch">
          <Divider />
        </div>
        <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <HeadingSubtext8 />
      <Button3 />
      <Container2 />
    </div>
  );
}

function Cta() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="CTA" style={{ backgroundImage: "linear-gradient(130.08deg, rgba(239, 243, 247, 0.85) 0%, rgba(248, 246, 254, 0.85) 100%)" }}>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start px-[12px] py-[24px] relative w-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-center pb-0 pt-[48px] px-0 relative shrink-0 w-full">
      <Cta />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start pb-[48px] pt-[16px] px-[16px] relative w-full">
          <Hero />
          <GstFeaturesPage />
          <FaQsGstFeature />
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[20.998px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Outfit:Regular',sans-serif] font-normal leading-[21px] left-[184.13px] text-[#ddd] text-[14px] text-center text-nowrap top-[-0.69px] translate-x-[-50%]">© 2025 Mazu. All rights reserved.</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col h-[45.649px] items-start left-[12px] pb-0 pt-[24.651px] px-0 top-[766.67px] w-[369.111px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e9f0] border-[0.653px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Paragraph />
    </div>
  );
}

function ImageApple1() {
  return (
    <div className="relative shrink-0 size-[15.999px]" data-name="Image (Apple)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageApple} />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full" />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[9.999px] relative shrink-0 w-[75.177px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Outfit:Regular',sans-serif] font-normal leading-[10px] left-0 text-[#dbdbdb] text-[10px] text-nowrap top-[-0.31px]">Download on the</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[16.794px] relative shrink-0 w-[62.586px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Outfit:Medium',sans-serif] font-medium leading-[16.8px] left-0 text-[14px] text-nowrap text-white top-[-0.65px]">App Store</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[26.794px] relative shrink-0 w-[75.177px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Text4 />
        <Text5 />
      </div>
    </div>
  );
}

function Devices() {
  return (
    <div className="absolute bg-black content-stretch flex gap-[9.999px] h-[42.792px] items-center left-0 pl-[7.999px] pr-0 py-0 rounded-[8px] top-[200.98px] w-[117.174px]" data-name="Devices">
      <ImageApple1 />
      <Container6 />
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[32.997px] left-0 top-0 w-[79.738px]" data-name="Container1">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgContainer1} />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[95.992px] left-0 top-[41px] w-[399.996px]" data-name="Paragraph">
      <p className="absolute font-['Outfit:Regular',sans-serif] font-normal leading-[24px] left-0 text-[#ddd] text-[14px] top-[-0.39px] w-[340px]">{`Mazu is a simple, easy to use invoicing, payments & tax compliance software for conventional trading & service enterprises as well as new age enterprises like D2C, e-commerce, professionals and the gig economy.`}</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute h-[136.988px] left-0 top-0 w-[399.996px]" data-name="Frame2147220705">
      <Container />
      <Paragraph1 />
    </div>
  );
}

function Image1() {
  return (
    <div className="absolute left-0 size-[23.998px] top-[4px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Image2() {
  return (
    <div className="absolute left-[44px] size-[23.998px] top-[4px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage2} />
    </div>
  );
}

function Image3() {
  return (
    <div className="absolute left-[87.99px] size-[23.998px] top-[4px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage3} />
    </div>
  );
}

function Image4() {
  return (
    <div className="absolute left-[131.99px] size-[23.998px] top-[4px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage4} />
    </div>
  );
}

function Image5() {
  return (
    <div className="absolute left-[175.98px] size-[23.998px] top-[4px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage5} />
    </div>
  );
}

function SocialIcons() {
  return (
    <div className="absolute h-[31.997px] left-0 top-[152.99px] w-[399.996px]" data-name="SocialIcons">
      <Image1 />
      <Image2 />
      <Image3 />
      <Image4 />
      <Image5 />
    </div>
  );
}

function Left() {
  return (
    <div className="absolute h-[243.775px] left-0 top-0 w-[399.996px]" data-name="Left">
      <Devices />
      <Frame />
      <SocialIcons />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute content-stretch flex h-[22.855px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[18px] text-white">Features</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">{`GST Invoicing & E-Way Bill`}</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[35.262px] left-0 top-[29.63px] w-[192.994px]" data-name="Paragraph">
      <p className="absolute font-['Outfit:Regular',sans-serif] font-normal leading-[normal] left-0 text-[#ddd] text-[14px] top-0 w-[111px]">{`Inventory & Billing Management`}</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[76.89px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Customer Management</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[106.52px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Purchase management</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[136.15px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">{`Reports & Analytics`}</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[153.783px] left-0 top-[34.85px] w-[192.994px]" data-name="Frame2147220706">
      <Paragraph3 />
      <Paragraph4 />
      <Paragraph5 />
      <Paragraph6 />
      <Paragraph7 />
    </div>
  );
}

function Page() {
  return (
    <div className="absolute h-[188.637px] left-0 top-0 w-[192.994px]" data-name="Page">
      <Paragraph2 />
      <Frame1 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="absolute content-stretch flex h-[22.855px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[18px] text-white">Templates</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Invoice</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[29.63px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Proforma Invoice</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[59.26px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Sale Order</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[88.89px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Delivery Challan</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[118.52px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Sales Analysis</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[148.15px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Ledger</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute h-[165.782px] left-0 top-[34.85px] w-[192.994px]" data-name="Frame2147220707">
      <Paragraph9 />
      <Paragraph10 />
      <Paragraph11 />
      <Paragraph12 />
      <Paragraph13 />
      <Paragraph14 />
    </div>
  );
}

function Explore() {
  return (
    <div className="absolute h-[200.636px] left-[188.56px] top-0 w-[192.994px]" data-name="Explore">
      <Paragraph8 />
      <Frame2 />
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="absolute content-stretch flex h-[22.855px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[18px] text-white">Resources</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Invoice Generator</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[33.63px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">E-way Bill Generato</p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[67.26px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">E-Invoice Generator</p>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[100.89px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Quotation Generator</p>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[134.52px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Pro Forma Invoice Generator</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute h-[152.15px] left-0 top-[34.85px] w-[192.994px]" data-name="Frame2147220709">
      <Paragraph16 />
      <Paragraph17 />
      <Paragraph18 />
      <Paragraph19 />
      <Paragraph20 />
    </div>
  );
}

function Resources() {
  return (
    <div className="absolute h-[187.004px] left-0 top-[212.63px] w-[192.994px]" data-name="Resources">
      <Paragraph15 />
      <Frame4 />
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="absolute content-stretch flex h-[22.855px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[18px] text-white">Company</p>
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-0 w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Industry Solutions</p>
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[29.63px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Release Notes</p>
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[59.26px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">About Us</p>
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[88.89px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Contact Us</p>
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[118.52px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">{`FAQ's`}</p>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[148.15px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">{`Terms & Conditions`}</p>
    </div>
  );
}

function Paragraph28() {
  return (
    <div className="absolute content-stretch flex h-[17.631px] items-start left-0 top-[177.78px] w-[192.994px]" data-name="Paragraph">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#ddd] text-[14px]">Privacy Policy</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute h-[195.412px] left-0 top-[34.85px] w-[192.994px]" data-name="Frame2147220708">
      <Paragraph22 />
      <Paragraph23 />
      <Paragraph24 />
      <Paragraph25 />
      <Paragraph26 />
      <Paragraph27 />
      <Paragraph28 />
    </div>
  );
}

function Company() {
  return (
    <div className="absolute h-[230.266px] left-[188.56px] top-[212.63px] w-[192.994px]" data-name="Company">
      <Paragraph21 />
      <Frame3 />
    </div>
  );
}

function Right5() {
  return (
    <div className="absolute h-[442.901px] left-0 top-[267.77px] w-[369.111px]" data-name="Right">
      <Page />
      <Explore />
      <Resources />
      <Company />
    </div>
  );
}

function Content() {
  return (
    <div className="absolute h-[710.674px] left-[12px] top-[24px] w-[369.111px]" data-name="Content">
      <Left />
      <Right5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[844.316px] left-0 top-0 w-[393.109px]" data-name="Container">
      <Container5 />
      <Content />
    </div>
  );
}

function Container8() {
  return <div className="absolute border-[#646464] border-[0.653px_0px_0px] border-solid h-[844.316px] left-0 top-0 w-[393.109px]" data-name="Container" />;
}

function Footer() {
  return (
    <div className="bg-[#143066] h-[844.316px] relative shrink-0 w-full" data-name="Footer">
      <Container7 />
      <Container8 />
    </div>
  );
}

function App() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative shrink-0 w-full" data-name="App">
      <Container4 />
      <Footer />
    </div>
  );
}

export default function MazuGstFeaturePage() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Mazu - GST Feature Page">
      <Header />
      <App />
    </div>
  );
}