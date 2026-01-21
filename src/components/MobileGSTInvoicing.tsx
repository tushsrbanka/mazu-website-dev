import svgPaths from "../imports/svg-kuk8i3lbzk";
import { useState } from 'react';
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
    <div className="content-stretch flex flex-col gap-[15.999px] items-start relative shrink-0 w-full" data-name="Accordions">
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

export function MobileGSTInvoicing() {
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
