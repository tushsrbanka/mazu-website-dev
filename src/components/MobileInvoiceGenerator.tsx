import { useState } from 'react';
import svgPaths from "./imports/svg-4dwe7z311d";
import imgImageMazuLogo from "figma:asset/20e7e2d4e8a6d6db55c527cca708b5d1dfbc855b.png";
import imgImageApple from "figma:asset/b5589ac62e1944409e10d4ecfb036c20bee4731b.png";
import imgContainer1 from "figma:asset/b4b3b51fac562b300aad1a7ff82ef621565914c9.png";
import imgImage from "figma:asset/f73239a313fb1725026e5a5c4e0da330e80480a6.png";
import imgImage1 from "figma:asset/983ba02ba09ef06d5756bf678550d65969232eaa.png";
import imgImage2 from "figma:asset/72399626e3e247138e61293b108da32443ae7972.png";
import imgImage3 from "figma:asset/6ef937c54a9699d9cf50cbc1b07b4e82cd285ad6.png";
import imgImage4 from "figma:asset/8bd9ef6702617e5dd3287eeecf1bdbfa1e4539b4.png";
import imgWriters from "figma:asset/47dc85588b4bef6621ce37a3d2248618569331bc.png";
import imgDesigners from "figma:asset/a5280ab0c29070b6e59431f59f9b64c73cb8c6d3.png";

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
  const headingText = (window as any)._invoiceHeading || "Free Invoice Generator- Bill Creation in 10 seconds";
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[36px] relative shrink-0 text-[#1b3b6f] text-[32px] text-center">{headingText}</p>
      </div>
    </div>
  );
}

function Subtext() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] relative shrink-0 text-[#5a6b87] text-[16px] text-center">{`Create custom invoices, send quotations, track payments, and view reports with ease. Share on WhatsApp or email in seconds and work on the go with the mobile app.`}</p>
      </div>
    </div>
  );
}

function HeadingSubtext() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading & Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative w-full">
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
    <div className="relative shrink-0 w-full" data-name="Buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.999px] items-start relative w-full">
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Hero">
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
          User-Friendly Interface <span className="text-[#1b3b6f]">built for productivity</span>
        </p>
      </div>
    </div>
  );
}

function Subtext1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Everything is arranged thoughtfully, allowing you to navigate with ease and complete your tasks faster, without any unnecessary steps or confusion.</p>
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

function ImageWithFallback() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[8px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[313.116px]" data-name="ImageWithFallback">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full relative overflow-hidden rounded-[8px]">
          <img src="https://user-gen-media-assets.s3.amazonaws.com/gemini_images/19d71263-1b38-4a90-afbe-d21f4f46c071.png" alt="User-Friendly Interface" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[361.112px]" data-name="Container">
      <ImageWithFallback />
    </div>
  );
}

function Feature() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Feature 1">
      <HeadingSubtext1 />
      <Container2 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          Collaborative Workflows <span className="text-[#1b3b6f]">built for your team</span>
        </p>
      </div>
    </div>
  );
}

function Subtext2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Share access effortlessly, collaborate in real time, and keep your entire team aligned at every stage of the workflow—no delays, no confusion, just smooth, connected teamwork.</p>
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

function ImageWithFallback1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[8px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[313.116px]" data-name="ImageWithFallback">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full relative overflow-hidden rounded-[8px]">
          <img src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/50e150e4-4e89-43e1-99d2-9b541b00bc39.png" alt="Collaborative Workflows" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

function ImageContainer() {
  return (
    <div className="bg-[#f3f6fc] h-[361.112px] relative rounded-[16px] shrink-0 w-full" data-name="Image Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center relative size-full">
          <ImageWithFallback1 />
        </div>
      </div>
    </div>
  );
}

function Feature1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Feature 2">
      <HeadingSubtext2 />
      <ImageContainer />
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span className="text-[#1b3b6f]">Manage All your</span>
          <span>{` Invoices in one place`}</span>
        </p>
      </div>
    </div>
  );
}

function Subtext3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Organize every invoice effortlessly and access all your records from one unified dashboard, making tracking, reviewing, and managing your billing smoother than ever.</p>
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

function ImageWithFallback2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[8px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[313.116px]" data-name="ImageWithFallback">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full relative overflow-hidden rounded-[8px]">
          <img src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/e97d175a-303b-4fb2-a83f-efafc9c60e9c.png" alt="Manage Invoices" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

function ImageContainer1() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[361.112px]" data-name="Image Container">
      <ImageWithFallback2 />
    </div>
  );
}

function Feature2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Feature 3">
      <HeadingSubtext3 />
      <ImageContainer1 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span className="text-[#1b3b6f]">Access your Invoices from</span>
          <span>{` anywhere`}</span>
        </p>
      </div>
    </div>
  );
}

function Subtext4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">{`Work effortlessly across all your devices—whether you're at the office, relaxing at home, or managing tasks on the go.`}</p>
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

function ImageWithFallback3() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[313.116px]" data-name="ImageWithFallback">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full relative overflow-hidden rounded-[12px]">
          <img src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/e83ace79-4882-4f22-9d0c-b7626a79378b.png" alt="Access from anywhere" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

function ImageContainer2() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[361.112px]" data-name="Image Container">
      <ImageWithFallback3 />
    </div>
  );
}

function Feature3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Feature 4">
      <HeadingSubtext4 />
      <ImageContainer2 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span>{`Auto fill GSTIN details `}</span>
          <span className="text-[#1b3b6f]">Instantly</span>
        </p>
      </div>
    </div>
  );
}

function Subtext5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Save time and reduce manual errors as your GSTIN information is fetched, verified, and filled in automatically the moment you enter the number.</p>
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

function ImageWithFallback4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[313.116px]" data-name="ImageWithFallback">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full relative overflow-hidden rounded-[12px]">
          <img src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/f8112339-f785-4b8d-a458-126d1a3b2ea6.png" alt="Auto fill GSTIN" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[361.112px]" data-name="Container">
      <ImageWithFallback4 />
    </div>
  );
}

function Feature4() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Feature 5">
      <HeadingSubtext5 />
      <Container3 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span>{`Send invoices instantly, `}</span>
          <span className="text-[#1b3b6f]">anytime you need</span>
        </p>
      </div>
    </div>
  );
}

function Subtext6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Send invoices instantly whenever you need them, with fast, reliable delivery that lets you bill clients on time and keep your workflow moving smoothly.</p>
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

function ImageWithFallback5() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[313.116px]" data-name="ImageWithFallback">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full relative overflow-hidden rounded-[12px]">
          <img src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/17903a5a-f815-4d8f-bd54-92d4374f0bb0.png" alt="Send invoices instantly" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[361.112px]" data-name="Container">
      <ImageWithFallback5 />
    </div>
  );
}

function Feature5() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Feature 6">
      <HeadingSubtext6 />
      <Container4 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <p className="font-['Outfit:Medium',sans-serif] font-medium leading-[36px] relative shrink-0 text-[#2860cc] text-[24px] text-center w-full">
          <span>{`Strengthen `}</span>
          <span className="text-[#1b3b6f]">your brand presence</span>
        </p>
      </div>
    </div>
  );
}

function Subtext7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#757d8e] text-[16px] text-center">Choose from a variety of invoice templates to create bills that reflect your brand. Add your unique touch to leave a lasting impression on your clients.</p>
      </div>
    </div>
  );
}

function HeadingSubtext7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading7 />
      <Subtext7 />
    </div>
  );
}

function ImageWithFallback6() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[12px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.1)] shrink-0 size-[313.116px]" data-name="ImageWithFallback">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid size-full relative overflow-hidden rounded-[12px]">
          <img src="https://user-gen-media-assets.s3.amazonaws.com/gemini_images/926c8a39-7602-4643-8f36-9296723ae520.png" alt="Strengthen brand" className="absolute inset-0 w-full h-full object-cover" />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-[#f3f6fc] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[361.112px]" data-name="Container">
      <ImageWithFallback6 />
    </div>
  );
}

function Feature6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Feature 7">
      <HeadingSubtext7 />
      <Container5 />
    </div>
  );
}

function Bottom() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-name="Bottom">
      <Feature />
      <Feature1 />
      <Feature2 />
      <Feature3 />
      <Feature4 />
      <Feature5 />
      <Feature6 />
    </div>
  );
}

function InvoiceGeneratorFreeTool() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center pb-0 pt-[48px] px-0 relative shrink-0 w-full" data-name="Invoice Generator Free Tool">
      <Top />
      <div className="content-stretch flex flex-col gap-[4px] items-start relative w-full" data-name="Heading & Subtext">
        <div className="relative shrink-0 w-full" data-name="Heading">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
            <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[32px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[28px] text-center">Who are Freelancers?</p>
          </div>
        </div>
        <div className="relative shrink-0 w-full" data-name="Subtext">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
            <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[16px] text-center">{`Freelancers are individuals who provide specialized services to businesses or individuals. `}</p>
          </div>
        </div>
      </div>
      
      {/* Cards Row */}
      <div className="flex gap-[16px] w-full" data-name="Freelancer Cards">
        {/* Writers Card */}
        <div className="basis-0 grow shrink-0 bg-[#f8f9fb] rounded-[16px] px-[24px] py-[12px] flex flex-col items-center gap-[8px]">
          <div className="w-[120px] h-[120px] relative flex items-center justify-center">
            <img src={imgWriters} alt="Writers" className="max-w-full max-h-full object-contain" />
          </div>
          <p className="font-['Outfit:SemiBold',sans-serif] font-semibold leading-[28px] text-[#1b3b6f] text-[20px] text-center">Writers</p>
        </div>
        
        {/* Designers Card */}
        <div className="basis-0 grow shrink-0 bg-[#f8f9fb] rounded-[16px] px-[24px] py-[12px] flex flex-col items-center gap-[8px]">
          <div className="w-[120px] h-[120px] relative flex items-center justify-center">
            <img src={imgDesigners} alt="Designers" className="max-w-full max-h-full object-contain" />
          </div>
          <p className="font-['Outfit:SemiBold',sans-serif] font-semibold leading-[28px] text-[#1b3b6f] text-[20px] text-center">Designers</p>
        </div>
      </div>
      
      <Bottom />
    </div>
  );
}

function Tag1() {
  return (
    <div className="bg-[#f2f6fc] content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[6px] shrink-0" data-name="Tag">
      <div aria-hidden="true" className="absolute border-[#d6e2f5] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="font-['Outfit:Light',sans-serif] font-light leading-[21px] relative shrink-0 text-[#2860cc] text-[14px] text-nowrap">{`FAQ's`}</p>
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

function Heading8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Heading">
      <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[42px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[28px] text-center">We are here to help.</p>
    </div>
  );
}

function Subtext8() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Subtext">
      <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[16px] text-center">{`FAQ's designed to provide the information you need.`}</p>
    </div>
  );
}

function HeadingSubtext8() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0 w-full" data-name="Heading & Subtext">
      <Heading8 />
      <Subtext8 />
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

function AccordionItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full transition-all duration-300" data-name="Question">
      <div aria-hidden="true" className="absolute border-[#d8e5f3] border-[0.653px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="relative size-full flex flex-col">
        <div 
          className="content-stretch flex gap-[8px] items-start p-[12px] relative w-full cursor-pointer"
          onClick={onToggle}
        >
          <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0">
            <p className="basis-0 font-['Outfit:Medium',sans-serif] font-medium grow leading-[25.714px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[18px] text-left">
              {question}
            </p>
          </div>
          <div className="content-stretch flex items-start justify-center pb-0 pt-[6px] px-0 relative shrink-0">
            <div className={`bg-[#1b3b6f] content-stretch flex items-center justify-center p-[4px] relative rounded-[20px] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
              <Chevron />
            </div>
          </div>
        </div>
        
        <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
          <div className="overflow-hidden">
            <div className="px-[12px] pb-[12px]">
              <p className="font-['Outfit:Regular',sans-serif] font-normal leading-[24px] text-[#5a6b87] text-[16px] text-left">
                {answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Accordions() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is GST invoicing and why is it important?",
      answer: "GST invoicing is a mandatory billing process for businesses registered under GST. It ensures compliance with tax regulations, enables input tax credit claims, and maintains transparent financial records for your business operations."
    },
    {
      question: "Can I create GST-compliant invoices for free?",
      answer: "Yes, Mazu offers a completely free GST invoicing tool that generates fully compliant invoices with all mandatory fields including GSTIN, HSN/SAC codes, tax breakup, and more. No hidden charges or limitations on basic features."
    },
    {
      question: "What information is required for a GST invoice?",
      answer: "A GST-compliant invoice must include: Invoice number and date, supplier and recipient GSTIN, billing and shipping addresses, HSN/SAC codes, item description, quantity, rate, taxable value, GST rate and amount (CGST, SGST/IGST), and the total invoice value."
    },
    {
      question: "How do I generate invoices for interstate vs intrastate sales?",
      answer: "Our system automatically detects the transaction type based on the billing state. For intrastate sales (within the same state), CGST and SGST are applied. For interstate sales (across different states), IGST is applied at the combined rate."
    },
    {
      question: "Can I customize my GST invoice template?",
      answer: "Yes, you can customize your invoice with your business logo, brand colors, and choose from multiple professional templates. All customizations maintain GST compliance while reflecting your brand identity."
    }
  ];

  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Accordions">
      {faqs.map((faq, index) => (
        <AccordionItem 
          key={index}
          question={faq.question}
          answer={faq.answer}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
}

function FaqInvoiceGenerator() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pb-0 pt-[48px] px-0 relative shrink-0 w-full" data-name="FAQ Invoice Generator">
      <Top1 />
      <HeadingSubtext8 />
      <Accordions />
    </div>
  );
}

function Heading9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[50.4px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[42px] text-center">Start Creating GST - complient Invoices today</p>
      </div>
    </div>
  );
}

function Subtext9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[28.8px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[18px] text-center">Generate professional E-Invooices with IRN, QR Codes and E-Way Bills in seconds. Stay 100% GST complient effortlessly.</p>
      </div>
    </div>
  );
}

function HeadingSubtext9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading & Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Heading9 />
        <Subtext9 />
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

function Container6() {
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

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <HeadingSubtext9 />
      <Button3 />
      <Container6 />
    </div>
  );
}

function Cta() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="CTA" style={{ backgroundImage: "linear-gradient(130.08deg, rgba(239, 243, 247, 0.85) 0%, rgba(248, 246, 254, 0.85) 100%)" }}>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start px-[12px] py-[24px] relative w-full">
          <Container7 />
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

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start pb-[48px] pt-[16px] px-[16px] relative w-full">
          <Hero />
          <InvoiceGeneratorFreeTool />
          <FaqInvoiceGenerator />
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

// Removing footer components as we will likely use the main app footer, 
// or if the mobile view should include it, we can keep it.
// The provided code includes a Footer, but it's often better to use the global footer unless this is a completely separate layout.
// However, the instructions say "same as in the attached Figma frame". The Figma frame has a footer.
// I'll comment out the Footer export and just use the content part, 
// OR I can include the Footer if the user wants this page to be standalone on mobile.
// Usually, we want to integrate into the main app structure.
// Let's keep the content separate so we can plug it into the page.

export function MobileInvoiceGenerator({ heading }: { heading?: string } = {}) {
  // Store heading in a context that child components can access
  const effectiveHeading = heading || "Free Invoice Generator- Bill Creation in 10 seconds";
  
  // Use a simple approach - pass it through a React context or use a module variable
  // For simplicity, we'll use a module-level variable
  (window as any)._invoiceHeading = effectiveHeading;
  
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full w-full" data-name="Mazu - Free Tool">
      {/* We don't need the header here because the App component likely renders it */}
      {/* <Header /> */}
      {/* Using Container8 which contains Hero, Features, FAQ, CTA */}
      <Container8 />
      {/* <Footer /> */}
    </div>
  );
}