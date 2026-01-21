import svgPaths from "./svg-6416v01ubd";
import imgFirstInvoice from "figma:asset/76423712e46c09cc826627fbb3c0ceb6ce42b196.png";

function Title() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start min-h-px min-w-px pb-0 pt-[4px] px-0 relative shrink-0" data-name="Title">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[36px] min-w-full not-italic relative shrink-0 text-[#424242] text-[28px] text-justify w-[min-content]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Create your First Invoice
      </p>
    </div>
  );
}

function PageTitle() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Page Title">
      <Title />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3a69ae00} fill="var(--fill-0, #242424)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset() {
  return (
    <div className="box-border content-stretch flex items-start pb-[2px] pl-[2px] pr-0 pt-0 relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Invoice Settings</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[16px] py-[5px] relative rounded-[inherit]">
        <Icon />
        <TextWrapperForOffset />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d1d1d1] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function EwayPending() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-tl-[12px] rounded-tr-[12px] shrink-0" data-name="Eway pending">
      <div className="flex flex-row items-center justify-end size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-end pb-[8px] pl-[8px] pr-0 pt-[12px] relative w-full">
          <Button />
        </div>
      </div>
    </div>
  );
}

function HeaderAvatar() {
  return (
    <div className="h-[71px] relative shrink-0 w-full" data-name="Header & Avatar">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex h-[71px] items-center justify-between pl-[16px] pr-[32px] py-[16px] relative w-full">
          <PageTitle />
          <EwayPending />
        </div>
      </div>
    </div>
  );
}

function Top() {
  return (
    <div className="bg-neutral-50 shrink-0 sticky top-0 w-full" data-name="Top">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-center px-[2px] py-0 relative w-full">
          <HeaderAvatar />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#2575fc] border-[0px_0px_2px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Text() {
  return (
    <div className="box-border content-stretch flex items-center overflow-clip pb-[7px] pt-[5px] px-[2px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[#242424] text-[20px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        My Company
      </p>
    </div>
  );
}

function IconTextStack() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text />
    </div>
  );
}

function Contents() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-center relative shrink-0 w-full" data-name="Contents">
      <IconTextStack />
    </div>
  );
}

function Input() {
  return (
    <div className="box-border content-stretch flex flex-col items-start mb-[-8px] relative rounded-[4px] shrink-0 w-full" data-name="Input">
      <Contents />
    </div>
  );
}

function FormText() {
  return (
    <div className="box-border content-stretch flex flex-col items-start overflow-clip pb-[8px] pt-0 px-0 relative shrink-0 w-full" data-name="Form + Text">
      <Input />
    </div>
  );
}

function Gstin() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="GSTIN">
      <FormText />
    </div>
  );
}

function CompanyInfo() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative self-stretch shrink-0" data-name="Company Info">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[24px] items-start justify-center px-[16px] py-0 relative size-full">
          <Gstin />
        </div>
      </div>
    </div>
  );
}

function Address() {
  return (
    <div className="basis-0 grow max-w-[400px] min-h-px min-w-px relative self-stretch shrink-0" data-name="Address">
      <div className="flex flex-col justify-center max-w-inherit overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start justify-center max-w-inherit px-[48px] py-[8px] relative size-full">
          <p className="-webkit-box font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[12px] text-right w-full" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            New Delhi, India
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <CompanyInfo />
      <Address />
    </div>
  );
}

function Fields() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Fields">
      <Frame18 />
    </div>
  );
}

function General() {
  return (
    <div className="bg-white relative rounded-[6px] shrink-0 w-full" data-name="General">
      <div aria-hidden="true" className="absolute border-2 border-[#a7b5ff] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start justify-center pl-[8px] pr-[40px] py-[4px] relative w-full">
          <Fields />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[6px] shadow-[0px_4px_8px_0px_rgba(140,181,250,0.15),0px_0px_2px_0px_rgba(37,117,252,0.15)] shrink-0 w-full">
      <General />
    </div>
  );
}

function Content() {
  return (
    <div className="box-border content-stretch flex gap-[4px] h-[28px] items-center justify-center px-[8px] py-0 relative rounded-[8px] shrink-0" data-name="Content">
      <div className="flex flex-col font-['SF_Pro_Text:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1e5cdf] text-[13px] text-center text-nowrap tracking-[-0.08px]">
        <p className="leading-[18px] whitespace-pre">Edit</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#cfd5ff] content-stretch flex items-center justify-center right-[56px] rounded-[8px] top-[calc(50%-2px)] translate-y-[-50%]" data-name="Button">
      <Content />
    </div>
  );
}

function CompanyInformation() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Company Information">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-center pb-[16px] pl-[24px] pr-[32px] pt-[12px] relative w-full">
          <Frame />
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="box-border content-stretch flex gap-[4px] h-full items-center leading-[16px] not-italic px-[6px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 text-[12px] text-nowrap whitespace-pre" data-name="Label">
      <p className="font-['Roboto_Flex:Bold',sans-serif] font-bold relative shrink-0 text-[#242424]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Inv. No:
      </p>
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal relative shrink-0 text-[#d13438]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        *
      </p>
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start pb-[5px] pt-[3px] px-[2px] relative w-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#242424] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            BUSY/23-24/00001
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[107px]" data-name="Icon-Text-stack">
      <Text1 />
    </div>
  );
}

function Contents1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Contents">
      <IconTextStack1 />
    </div>
  );
}

function Input1() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Input">
      <Contents1 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function No() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="No">
      <div className="flex flex-row items-center self-stretch">
        <Label />
      </div>
      <Input1 />
    </div>
  );
}

function Label1() {
  return (
    <div className="box-border content-stretch flex gap-[4px] h-full items-center px-[6px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#242424] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Date:
      </p>
    </div>
  );
}

function Text2() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip pb-[5px] pt-[3px] px-[2px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        17 Sep 24
      </p>
    </div>
  );
}

function IconTextStack2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text2 />
    </div>
  );
}

function Contents2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex items-center pb-0 pt-[2px] px-0 relative shrink-0" data-name="Contents">
      <IconTextStack2 />
    </div>
  );
}

function Input2() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Input">
      <Contents2 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function No1() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="No">
      <Label1 />
      <Input2 />
    </div>
  );
}

function Label2() {
  return (
    <div className="box-border content-stretch flex gap-[4px] h-full items-center px-[6px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#242424] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Due Date:
      </p>
    </div>
  );
}

function Text3() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip pb-[5px] pt-[3px] px-[2px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        30 days (17 Oct 24)
      </p>
    </div>
  );
}

function IconTextStack3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text3 />
    </div>
  );
}

function Contents3() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex items-center pb-0 pt-[2px] px-0 relative shrink-0" data-name="Contents">
      <IconTextStack3 />
    </div>
  );
}

function Input3() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Input">
      <Contents3 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function No2() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="No">
      <Label2 />
      <Input3 />
    </div>
  );
}

function Label3() {
  return (
    <div className="box-border content-stretch flex gap-[4px] h-full items-center px-[6px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[16px] not-italic relative shrink-0 text-[#242424] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Place of Supply
      </p>
    </div>
  );
}

function Text4() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip px-[2px] py-[5px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        09-Delhi
      </p>
    </div>
  );
}

function IconTextStack4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text4 />
    </div>
  );
}

function Contents4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center px-[6px] py-0 relative rounded-[4px] shrink-0" data-name="Contents">
      <IconTextStack4 />
    </div>
  );
}

function Input4() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-tl-[4px] rounded-tr-[4px] shrink-0" data-name="Input">
      <Contents4 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function Dat() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="dat">
      <Label3 />
      <Input4 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="box-border content-stretch flex gap-[4px] items-center pb-[4px] pt-[2px] px-0 relative shrink-0 w-full">
      <No />
      <No1 />
      <No2 />
      <Dat />
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex gap-[4px] items-end not-italic relative shrink-0 text-nowrap whitespace-pre" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[22px] relative shrink-0 text-[#242424] text-[16px]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Bill To
      </p>
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#d13438] text-[14px]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        *
      </p>
    </div>
  );
}

function Text5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start pb-[7px] pt-[5px] px-[2px] relative w-full">
          <p className="basis-0 font-['Roboto_Flex:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px not-italic relative shrink-0 text-[#242424] text-[14px]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            Cash
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack5() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text5 />
    </div>
  );
}

function IconEnd1Medium() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon End 1 medium">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon End 1 medium">
          <path d={svgPaths.p1832300} fill="var(--fill-0, #616161)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function IconEnd() {
  return (
    <div className="box-border content-stretch flex gap-[4px] items-center justify-end pl-[2px] pr-0 py-[6px] relative shrink-0" data-name="Icon End">
      <IconEnd1Medium />
    </div>
  );
}

function Contents5() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[2px] py-0 relative w-full">
          <IconTextStack5 />
          <IconEnd />
        </div>
      </div>
    </div>
  );
}

function Input5() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents5 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-[2px] left-0 right-0 rounded-[1px]" data-name="InFocus" />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center max-w-[420px] relative shrink-0 w-full" data-name="2">
      <Label4 />
      <Input5 />
    </div>
  );
}

function StatusText() {
  return (
    <div className="relative shrink-0 w-full" data-name="Status text">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-center pb-0 pl-[66px] pr-0 pt-[2px] w-full" />
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start max-w-[420px] min-h-px min-w-px relative shrink-0">
      <Component2 />
      <StatusText />
    </div>
  );
}

function Subtitle() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Subtitle">
      <p className="basis-0 font-['Roboto_Flex:SemiBold',sans-serif] font-semibold grow leading-[14px] min-h-px min-w-px not-italic relative shrink-0 text-[#616161] text-[10px]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Address
      </p>
    </div>
  );
}

function Text6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start pb-[5px] pt-[3px] px-[2px] w-full" />
      </div>
    </div>
  );
}

function Contents6() {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[6px] py-0 relative w-full">
          <Text6 />
        </div>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px overflow-clip relative rounded-[4px] shrink-0 w-full" data-name="Textarea">
      <Contents6 />
    </div>
  );
}

function Address1() {
  return (
    <div className="bg-neutral-100 content-stretch flex flex-col h-[40px] items-start overflow-clip relative rounded-[4px] shrink-0 w-full" data-name="Address">
      <Textarea />
    </div>
  );
}

function BillingAddress() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow h-full items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="Billing Address">
      <Subtitle />
      <Address1 />
    </div>
  );
}

function Switch() {
  return <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[24px] items-start justify-center rounded-[4px] shrink-0" data-name="Switch" />;
}

function Address2() {
  return (
    <div className="basis-0 content-stretch flex gap-[8px] grow h-[54px] items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Address">
      <BillingAddress />
      <Switch />
    </div>
  );
}

function SellerDetails() {
  return (
    <div className="bg-white relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full" data-name="Seller Details">
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[24px] items-start pb-[6px] pt-[8px] px-[16px] relative w-full">
          <Frame9 />
          <Address2 />
        </div>
      </div>
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0 w-[48px]" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Mobile
      </p>
    </div>
  );
}

function Text7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start px-[2px] py-[5px] w-full" />
      </div>
    </div>
  );
}

function IconTextStack6() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text7 />
    </div>
  );
}

function Contents7() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack6 />
    </div>
  );
}

function Input6() {
  return (
    <div className="basis-0 bg-neutral-50 content-stretch flex flex-col grow h-full items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents7 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Component3() {
  return (
    <div className="box-border content-stretch flex gap-[8px] h-[40px] items-center max-w-[184px] overflow-clip pb-[4px] pt-[6px] px-0 relative shrink-0 w-[184px]" data-name="2">
      <Label5 />
      <Input6 />
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0 w-[48px]" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Name
      </p>
    </div>
  );
}

function Text8() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start px-[2px] py-[5px] w-full" />
      </div>
    </div>
  );
}

function IconTextStack7() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text8 />
    </div>
  );
}

function Contents8() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack7 />
    </div>
  );
}

function Input7() {
  return (
    <div className="basis-0 bg-neutral-50 content-stretch flex flex-col grow h-full items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents8 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Component4() {
  return (
    <div className="box-border content-stretch flex gap-[8px] h-[40px] items-center max-w-[184px] overflow-clip pb-[4px] pt-[6px] px-0 relative shrink-0 w-[184px]" data-name="4">
      <Label6 />
      <Input7 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Component3 />
      <Component4 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-neutral-100 relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[16px] items-start pl-[16px] pr-0 py-0 relative w-full">
          <Frame23 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="box-border content-stretch flex flex-col items-start relative shadow-[0px_30px_60px_0px_rgba(219,199,208,0.26)] shrink-0 w-full">
      <SellerDetails />
      <Frame10 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Header">
      <Frame7 />
      <Frame8 />
    </div>
  );
}

function Text9() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip px-[2px] py-[5px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#707070] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Add Items through Name or Item Code
      </p>
    </div>
  );
}

function IconTextStack8() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text9 />
    </div>
  );
}

function IconEnd1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon End 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon End 1">
          <path d={svgPaths.p6f97b80} fill="var(--fill-0, #616161)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function IconEnd2() {
  return (
    <div className="box-border content-stretch flex gap-[4px] items-center justify-end pl-[2px] pr-0 py-[4px] relative shrink-0" data-name="Icon End">
      <IconEnd1 />
    </div>
  );
}

function Contents9() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack8 />
      <IconEnd2 />
    </div>
  );
}

function Input8() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents9 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Name() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center overflow-clip pb-[2px] pt-0 px-0 relative shrink-0 w-[292px]" data-name="Name">
      <Input8 />
    </div>
  );
}

function Text10() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip px-[2px] py-[5px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#707070] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Add Quantity
      </p>
    </div>
  );
}

function IconTextStack9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text10 />
    </div>
  );
}

function Contents10() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-[280px]" data-name="Contents">
      <IconTextStack9 />
    </div>
  );
}

function Input9() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents10 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Qty() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center max-w-[128px] overflow-clip pb-[2px] pt-0 px-0 relative shrink-0 w-[128px]" data-name="Qty">
      <Input9 />
    </div>
  );
}

function NameQty() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Name Qty">
      <Name />
      <Qty />
    </div>
  );
}

function TextWrapperForOffset1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2853ae] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">Add Item</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[6px] py-[4px] relative rounded-[inherit]">
        <TextWrapperForOffset1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a7b5ff] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function AddItems() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[16px] items-center pl-[10px] pr-[8px] py-[2px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_30px_60px_0px_rgba(219,199,208,0.1)] shrink-0" data-name="Add Items">
      <NameQty />
      <Button2 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <g id="Shape">
            <path d={svgPaths.p8eaac00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p9d0a800} fill="var(--fill-0, white)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Unit() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Unit">
      <Icon1 />
    </div>
  );
}

function TabTitle() {
  return (
    <div className="basis-0 content-stretch flex gap-[2px] grow items-center min-h-px min-w-px relative shrink-0" data-name="Tab title">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Item Name</p>
      </div>
    </div>
  );
}

function ItemName() {
  return (
    <div className="basis-0 content-stretch flex gap-[6px] grow items-center max-w-[328px] min-h-px min-w-[240px] overflow-clip relative shrink-0" data-name="Item Name">
      <Unit />
      <TabTitle />
    </div>
  );
}

function Quantity() {
  return (
    <div className="basis-0 grow max-w-[104px] min-h-px min-w-px relative shrink-0" data-name="Quantity">
      <div className="flex flex-row items-center justify-end max-w-inherit size-full">
        <div className="box-border content-stretch flex items-center justify-end max-w-inherit pl-0 pr-[4px] py-0 relative w-full">
          <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            <p className="leading-[16px] whitespace-pre">Qty.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Unit1() {
  return (
    <div className="box-border content-stretch flex items-center justify-center min-w-[48px] pl-0 pr-[4px] py-0 relative shrink-0" data-name="Unit">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Unit</p>
      </div>
    </div>
  );
}

function Qty1() {
  return (
    <div className="content-stretch flex h-full items-center max-w-[152px] relative shrink-0 w-[152px]" data-name="Qty">
      <Quantity />
      <Unit1 />
    </div>
  );
}

function UnitPrice() {
  return (
    <div className="box-border content-stretch flex items-center justify-end max-w-[104px] pl-0 pr-[2px] py-0 relative shrink-0 w-[104px]" data-name="Unit Price">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Unit Price</p>
      </div>
    </div>
  );
}

function Discount() {
  return (
    <div className="box-border content-stretch flex items-center justify-end pl-0 pr-[24px] py-0 relative shrink-0 w-[152px]" data-name="Discount">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[12px] text-center text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Discount</p>
      </div>
    </div>
  );
}

function UnitPrice1() {
  return (
    <div className="box-border content-stretch flex items-center justify-end max-w-[104px] pl-0 pr-[16px] py-0 relative shrink-0 w-[104px]" data-name="Unit Price">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Tax</p>
      </div>
    </div>
  );
}

function Fields1() {
  return (
    <div className="content-stretch flex gap-[16px] h-full items-center min-w-[512px] overflow-clip relative shrink-0" data-name="Fields">
      <Qty1 />
      <UnitPrice />
      <Discount />
      <UnitPrice1 />
    </div>
  );
}

function Amount() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end min-h-px min-w-px relative shrink-0" data-name="Amount">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Amount</p>
      </div>
    </div>
  );
}

function Add() {
  return <div className="box-border content-stretch flex gap-[8px] items-center justify-end pl-[4px] pr-[14px] py-0 shrink-0 w-[52px]" data-name="Add" />;
}

function Amount1() {
  return (
    <div className="content-stretch flex items-center max-w-[280px] min-w-[200px] overflow-clip relative shrink-0 w-[200px]" data-name="Amount">
      <Amount />
      <Add />
    </div>
  );
}

function Title1() {
  return (
    <div className="bg-[#1f2f5c] relative rounded-[4px] shrink-0 w-full" data-name="Title">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[4px] pt-[2px] px-[4px] relative w-full">
          <ItemName />
          <div className="flex flex-row items-center self-stretch">
            <Fields1 />
          </div>
          <Amount1 />
        </div>
      </div>
    </div>
  );
}

function Unit2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[22px]" data-name="Unit">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#bdbdbd] text-[12px] text-right w-[22px]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        1
      </p>
    </div>
  );
}

function Text11() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Sample Item
      </p>
    </div>
  );
}

function IconTextStack10() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text11 />
    </div>
  );
}

function IconEnd1Medium1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon End 1 medium">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon End 1 medium">
          <path d={svgPaths.p1832300} fill="var(--fill-0, #616161)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function IconEnd3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-name="Icon End">
      <IconEnd1Medium1 />
    </div>
  );
}

function Contents11() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack10 />
      <IconEnd3 />
    </div>
  );
}

function Input10() {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full" data-name="Input">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pl-[2px] pr-0 py-0 relative w-full">
          <Contents11 />
          <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
        </div>
      </div>
    </div>
  );
}

function FormText1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Form + Text">
      <Input10 />
    </div>
  );
}

function Field() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Field">
      <FormText1 />
    </div>
  );
}

function ItemName1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Item Name">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-px items-start justify-center pl-[8px] pr-0 py-0 relative w-full">
          <Field />
        </div>
      </div>
    </div>
  );
}

function ItemName2() {
  return (
    <div className="basis-0 content-stretch flex grow items-center max-w-[328px] min-h-px min-w-[240px] overflow-clip relative shrink-0" data-name="Item Name">
      <Unit2 />
      <ItemName1 />
    </div>
  );
}

function Text12() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-end justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-end justify-end px-[2px] py-0 relative w-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            1
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack11() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text12 />
    </div>
  );
}

function Contents12() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-[4px] py-0 relative w-full">
          <IconTextStack11 />
        </div>
      </div>
    </div>
  );
}

function Input11() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents12 />
    </div>
  );
}

function Input12() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end max-w-[104px] min-h-px min-w-px relative shrink-0" data-name="Input">
      <Input11 />
    </div>
  );
}

function IconEnd4() {
  return <div className="box-border content-stretch flex gap-[4px] h-full items-center justify-end px-0 py-[6px] shrink-0" data-name="Icon End" />;
}

function Dropdown() {
  return (
    <div className="h-[20px] max-h-[24px] relative rounded-[4px] shrink-0 w-full" data-name="dropdown">
      <div className="flex flex-row items-center max-h-inherit size-full">
        <div className="box-border content-stretch flex h-[20px] items-center justify-between max-h-inherit pl-[6px] pr-[2px] py-0 relative w-full">
          <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            <p className="leading-[16px] whitespace-pre">pcs</p>
          </div>
          <IconEnd4 />
        </div>
      </div>
    </div>
  );
}

function Unit3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center min-w-[48px] relative shrink-0 w-[48px]" data-name="Unit">
      <Dropdown />
    </div>
  );
}

function QtyUnit() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[152px]" data-name="Qty. Unit">
      <Input12 />
      <Unit3 />
    </div>
  );
}

function Text13() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-end justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-end justify-end px-[2px] py-0 relative size-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            100.00
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack12() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Text13 />
      </div>
    </div>
  );
}

function Contents13() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-[4px] py-0 relative w-full">
          <IconTextStack12 />
        </div>
      </div>
    </div>
  );
}

function Input13() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents13 />
    </div>
  );
}

function UnitPrice2() {
  return (
    <div className="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Unit Price">
      <Input13 />
    </div>
  );
}

function Text14() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-end justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-end justify-end px-[2px] py-0 relative size-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            0
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack13() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Text14 />
      </div>
    </div>
  );
}

function Contents14() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-[4px] py-0 relative w-full">
          <IconTextStack13 />
        </div>
      </div>
    </div>
  );
}

function Input14() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents14 />
    </div>
  );
}

function Input15() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end max-w-[104px] min-h-px min-w-px relative shrink-0" data-name="Input">
      <Input14 />
    </div>
  );
}

function Component() {
  return (
    <div className="basis-0 bg-[#cfd5ff] grow min-h-px min-w-px relative rounded-bl-[4px] rounded-tl-[4px] shrink-0" data-name="%">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[1px_0px_1px_1px] border-solid inset-0 pointer-events-none rounded-bl-[4px] rounded-tl-[4px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-center px-[4px] py-[2px] relative w-full">
          <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            <p className="leading-[16px] whitespace-pre">%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="₹">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-center px-[4px] py-[2px] relative w-full">
          <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#707070] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            <p className="leading-[16px] whitespace-pre">₹</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Switch1() {
  return (
    <div className="content-stretch flex items-center relative rounded-[4px] shrink-0 w-full" data-name="Switch">
      <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Component />
      <Component1 />
    </div>
  );
}

function Switch2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center min-w-[48px] relative shrink-0 w-[48px]" data-name="Switch">
      <Switch1 />
    </div>
  );
}

function DiscountType() {
  return (
    <div className="box-border content-stretch flex items-center pl-0 pr-[24px] py-0 relative shrink-0 w-[152px]" data-name="Discount & Type">
      <Input15 />
      <Switch2 />
    </div>
  );
}

function Text15() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-end justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-end justify-end px-[2px] py-0 relative size-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>{`0.00  %`}</p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack14() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Text15 />
      </div>
    </div>
  );
}

function Contents15() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-0 py-0 relative w-full">
          <IconTextStack14 />
        </div>
      </div>
    </div>
  );
}

function Input16() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents15 />
    </div>
  );
}

function Tax() {
  return (
    <div className="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Tax">
      <Input16 />
    </div>
  );
}

function Fields2() {
  return (
    <div className="content-stretch flex gap-[16px] h-full items-center overflow-clip relative shrink-0" data-name="Fields">
      <QtyUnit />
      <UnitPrice2 />
      <DiscountType />
      <Tax />
    </div>
  );
}

function Text16() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-center justify-end px-[2px] py-0 relative w-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            100.00
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack15() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text16 />
    </div>
  );
}

function Contents16() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack15 />
    </div>
  );
}

function Input17() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents16 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function Amount2() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Amount">
      <Input17 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p1eb80e00} fill="var(--fill-0, #DA3B01)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="box-border content-stretch flex items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <Icon2 />
    </div>
  );
}

function Delete() {
  return (
    <div className="box-border content-stretch flex h-full items-center justify-end overflow-clip pl-0 pr-[6px] py-0 relative shrink-0 w-[52px]" data-name="Delete">
      <Button3 />
    </div>
  );
}

function AmountDel() {
  return (
    <div className="content-stretch flex h-full items-center max-w-[280px] min-w-[200px] relative shrink-0 w-[200px]" data-name="Amount & Del">
      <Amount2 />
      <Delete />
    </div>
  );
}

function Top1() {
  return (
    <div className="box-border content-stretch flex items-center justify-between pb-[2px] pt-[6px] px-0 relative shrink-0 w-full" data-name="Top">
      <ItemName2 />
      <div className="flex flex-row items-center self-stretch">
        <Fields2 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <AmountDel />
      </div>
    </div>
  );
}

function TextWrapperForOffset2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#7a97ff] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">View/Edit</p>
      </div>
    </div>
  );
}

function ItemDescription() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Item Description">
      <div className="box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[inherit]">
        <TextWrapperForOffset2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a7b5ff] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TextWrapperForOffset3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#707070] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">Add Description</p>
      </div>
    </div>
  );
}

function ItemDescription1() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-[82px]" data-name="Item Description">
      <div className="box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[inherit] w-[82px]">
        <TextWrapperForOffset3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ItemDescription2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start max-w-[328px] relative shrink-0" data-name="Item Description">
      <ItemDescription1 />
    </div>
  );
}

function Buttons() {
  return (
    <div className="box-border content-stretch flex gap-[2px] items-center pl-[32px] pr-0 py-0 relative shrink-0 w-[329px]" data-name="Buttons">
      <ItemDescription />
      <ItemDescription2 />
    </div>
  );
}

function MainQty() {
  return <div className="content-stretch flex flex-col gap-[8px] items-end justify-center shrink-0 w-[152px]" data-name="Main Qty" />;
}

function Empty() {
  return <div className="content-stretch flex flex-col gap-[8px] items-end justify-center shrink-0 w-[104px]" data-name="Empty" />;
}

function TextWrapperForOffset4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#616161] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>{`Discount Amt -  ₹0`}</p>
    </div>
  );
}

function ItemDescription3() {
  return (
    <div className="bg-[#f3f4ff] box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Item Description">
      <TextWrapperForOffset4 />
    </div>
  );
}

function Empty1() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center pl-0 pr-[24px] py-0 relative shrink-0 w-[152px]" data-name="Empty">
      <ItemDescription3 />
    </div>
  );
}

function TextWrapperForOffset5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#616161] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>{`Tax Amt -  ₹0`}</p>
    </div>
  );
}

function ItemDescription4() {
  return (
    <div className="bg-[#f3f4ff] box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Item Description">
      <TextWrapperForOffset5 />
    </div>
  );
}

function Empty2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end justify-center relative shrink-0 w-[104px]" data-name="Empty">
      <ItemDescription4 />
    </div>
  );
}

function Fields3() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Fields">
      <MainQty />
      <Empty />
      <Empty1 />
      <Empty2 />
    </div>
  );
}

function Empty3() {
  return <div className="content-stretch flex flex-col gap-[8px] items-start min-w-[200px] shrink-0 w-[200px]" data-name="Empty" />;
}

function Bottom() {
  return (
    <div className="box-border content-stretch flex items-start justify-between pb-[6px] pt-0 px-0 relative shrink-0 w-full" data-name="Bottom">
      <Buttons />
      <Fields3 />
      <Empty3 />
    </div>
  );
}

function Item() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item 1">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pl-[10px] pr-[4px] py-0 relative w-full">
          <Top1 />
          <Bottom />
        </div>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 20">
        <g id="Icon">
          <path d={svgPaths.p3b43f500} fill="var(--fill-0, #2860CC)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2860cc] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Add Item line</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="box-border content-stretch flex gap-[9px] items-center justify-center overflow-clip pl-[7px] pr-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <Icon3 />
      <TextWrapperForOffset6 />
    </div>
  );
}

function ItemName3() {
  return (
    <div className="basis-0 grow max-w-[328px] min-h-px min-w-[240px] relative shrink-0" data-name="Item Name">
      <div className="flex flex-row items-center max-w-inherit min-w-inherit overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-center max-w-inherit min-w-inherit pl-[32px] pr-0 py-0 relative w-full">
          <Button4 />
        </div>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-end justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-end justify-end px-[2px] py-0 relative w-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            1
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack16() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text17 />
    </div>
  );
}

function Contents17() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-0 py-0 relative w-full">
          <IconTextStack16 />
        </div>
      </div>
    </div>
  );
}

function Input18() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents17 />
    </div>
  );
}

function Input19() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end max-w-[104px] min-h-px min-w-px relative shrink-0" data-name="Input">
      <Input18 />
    </div>
  );
}

function IconEnd5() {
  return <div className="box-border content-stretch flex gap-[4px] h-full items-center justify-end px-0 py-[6px] shrink-0" data-name="Icon End" />;
}

function Dropdown1() {
  return (
    <div className="h-[20px] max-h-[24px] relative rounded-[4px] shrink-0 w-full" data-name="dropdown">
      <div className="flex flex-row items-center max-h-inherit size-full">
        <div className="box-border content-stretch flex h-[20px] items-center justify-between max-h-inherit pl-[6px] pr-[2px] py-0 relative w-full">
          <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            <p className="leading-[16px] whitespace-pre">units</p>
          </div>
          <IconEnd5 />
        </div>
      </div>
    </div>
  );
}

function Unit4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center min-w-[48px] relative shrink-0 w-[48px]" data-name="Unit">
      <Dropdown1 />
    </div>
  );
}

function Qty2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[152px]" data-name="Qty">
      <Input19 />
      <Unit4 />
    </div>
  );
}

function Text18() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-end justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-end justify-end px-[2px] py-0 size-full" />
      </div>
    </div>
  );
}

function IconTextStack17() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Text18 />
      </div>
    </div>
  );
}

function Contents18() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-[4px] py-0 relative w-full">
          <IconTextStack17 />
        </div>
      </div>
    </div>
  );
}

function Input20() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents18 />
    </div>
  );
}

function UnitPrice3() {
  return (
    <div className="content-stretch flex h-[20px] items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Unit Price">
      <Input20 />
    </div>
  );
}

function DiscountType1() {
  return <div className="content-stretch flex items-center shrink-0 w-[152px]" data-name="Discount & Type" />;
}

function IconTextStack18() {
  return <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px shrink-0" data-name="Icon-Text-stack" />;
}

function Contents19() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-0 py-0 relative w-full">
          <IconTextStack18 />
        </div>
      </div>
    </div>
  );
}

function Input21() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents19 />
    </div>
  );
}

function Tax1() {
  return (
    <div className="content-stretch flex h-[20px] items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Tax">
      <Input21 />
    </div>
  );
}

function Fields4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-name="Fields">
      <Qty2 />
      <UnitPrice3 />
      <DiscountType1 />
      <Tax1 />
    </div>
  );
}

function Text19() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-center justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-center justify-end px-[2px] py-0 relative w-full">
          <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#616161] text-[14px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            <p className="leading-[20px] whitespace-pre">100.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconTextStack19() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text19 />
    </div>
  );
}

function Contents20() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack19 />
    </div>
  );
}

function Input22() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents20 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function Amount3() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Amount">
      <Input22 />
    </div>
  );
}

function AmountDel1() {
  return (
    <div className="box-border content-stretch flex h-full items-center max-w-[280px] min-w-[200px] pl-0 pr-[57px] py-0 relative shrink-0 w-[200px]" data-name="Amount & Del">
      <Amount3 />
    </div>
  );
}

function Top2() {
  return (
    <div className="bg-neutral-50 box-border content-stretch flex items-center justify-between pb-[2px] pt-0 px-0 relative shrink-0 w-full" data-name="Top">
      <ItemName3 />
      <Fields4 />
      <div className="flex flex-row items-center self-stretch">
        <AmountDel1 />
      </div>
    </div>
  );
}

function ItemsSubtotal() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Items + Subtotal">
      <Item />
      <Top2 />
    </div>
  );
}

function Items() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Items">
      <ItemsSubtotal />
    </div>
  );
}

function ItemTable() {
  return (
    <div className="box-border content-stretch flex flex-col items-start mb-[-2px] relative shrink-0 w-full" data-name="Item Table">
      <AddItems />
      <Title1 />
      <Items />
    </div>
  );
}

function Add1() {
  return (
    <div className="h-full overflow-clip relative shrink-0 w-[16px]" data-name="Add">
      <div className="absolute left-[calc(50%-0.25px)] size-[11.5px] top-[calc(50%-0.25px)] translate-x-[-50%] translate-y-[-50%]" data-name="Shape">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(40, 96, 204, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.p1caab000} fill="var(--fill-0, #2860CC)" id="Shape" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-row items-center self-stretch">
        <Add1 />
      </div>
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[16px] not-italic relative shrink-0 text-[#616161] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Add Transporter Details
      </p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="box-border content-stretch flex gap-[16px] h-[34px] items-center px-[16px] py-[2px] relative rounded-[4px] shrink-0 w-[214px]">
      <Frame4 />
    </div>
  );
}

function Notes() {
  return (
    <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[8px] items-center justify-center relative rounded-[8px] shrink-0 w-[211px]" data-name="Notes">
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_3px_0px_rgba(0,0,0,0.08)]" />
      <Frame1 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-start pl-0 pr-[64px] py-0 relative size-full">
          <Notes />
        </div>
      </div>
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Title">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#616161] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Bill Sundry
      </p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3f4387a0} fill="var(--fill-0, #242424)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#242424] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">Round Off</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[inherit]">
        <Icon4 />
        <TextWrapperForOffset7 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0.36px] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3f4387a0} fill="var(--fill-0, #242424)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#242424] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">Freight Charges</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[inherit]">
        <Icon5 />
        <TextWrapperForOffset8 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0.36px] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3f4387a0} fill="var(--fill-0, #242424)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#242424] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">IGST</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[inherit]">
        <Icon6 />
        <TextWrapperForOffset9 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0.36px] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3f4387a0} fill="var(--fill-0, #242424)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#242424] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">CGST</p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[inherit]">
        <Icon7 />
        <TextWrapperForOffset10 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0.36px] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Pinned() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-end relative shrink-0" data-name="Pinned">
      <Button5 />
      <Button6 />
      <Button7 />
      <Button8 />
    </div>
  );
}

function Header1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#a7b5ff] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pl-[8px] pr-[16px] py-[4px] relative w-full">
          <Title2 />
          <Pinned />
        </div>
      </div>
    </div>
  );
}

function IconStartMedium() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Icon start medium">
      <div className="absolute bg-[#b10e1c] h-[1.5px] left-1/2 rounded-[1px] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[10px]" data-name="Shape" />
    </div>
  );
}

function Text20() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start pb-[7px] pt-[5px] px-[2px] relative w-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            Round Off
          </p>
        </div>
      </div>
    </div>
  );
}

function IconTextStack20() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <IconStartMedium />
      <Text20 />
    </div>
  );
}

function Contents21() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[10px] py-0 relative w-full">
          <IconTextStack20 />
        </div>
      </div>
    </div>
  );
}

function Input23() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[176px]" data-name="Input">
      <Contents21 />
      <div className="absolute bg-[rgba(209,209,209,0.05)] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center min-w-[320px] relative shrink-0">
      <Input23 />
    </div>
  );
}

function Text21() {
  return (
    <div className="box-border content-stretch flex h-full items-center justify-end overflow-clip pb-[7px] pt-[5px] px-[2px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#424242] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        10.00
      </p>
    </div>
  );
}

function IconTextStack21() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text21 />
    </div>
  );
}

function Contents22() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] h-[32px] items-center pl-[4px] pr-[11px] py-0 relative rounded-[4px] shrink-0" data-name="Contents">
      <IconTextStack21 />
    </div>
  );
}

function Input24() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-end justify-end relative rounded-[4px] shrink-0 w-[92px]" data-name="Input">
      <Contents22 />
      <div className="absolute bg-[#dbdbdb] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="basis-0 content-stretch flex gap-[24px] grow items-start justify-end min-h-px min-w-px relative shrink-0">
      <Input24 />
    </div>
  );
}

function Delete1() {
  return <div className="content-stretch flex gap-[8px] items-center justify-end shrink-0 w-[46px]" data-name="Delete" />;
}

function Frame12() {
  return (
    <div className="content-stretch flex items-start max-w-[240px] min-w-[240px] relative shrink-0 w-[240px]">
      <Frame13 />
      <Delete1 />
    </div>
  );
}

function Shipping() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Shipping">
      <Frame11 />
      <Frame12 />
    </div>
  );
}

function Helper() {
  return (
    <div className="relative shrink-0 w-full" data-name="Helper">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pb-[4px] pl-[32px] pr-0 pt-[2px] relative w-full">
          <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#707070] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
            Absoulte Amount
          </p>
        </div>
      </div>
    </div>
  );
}

function Discount1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Discount">
      <Shipping />
      <Helper />
    </div>
  );
}

function Body() {
  return (
    <div className="bg-white min-h-[48px] relative shrink-0 w-full" data-name="Body">
      <div className="min-h-inherit size-full">
        <div className="box-border content-stretch flex flex-col gap-[2px] items-start min-h-inherit pl-[8px] pr-0 py-[4px] relative w-full">
          <Discount1 />
        </div>
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="h-[20px] relative shrink-0 w-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 20">
        <g id="Icon">
          <path d={svgPaths.p3b43f500} fill="var(--fill-0, #2860CC)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2860cc] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Add Bill Sundry</p>
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="box-border content-stretch flex gap-[9px] items-center justify-center overflow-clip pl-[7px] pr-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <Icon8 />
      <TextWrapperForOffset11 />
    </div>
  );
}

function Amount4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end relative shrink-0" data-name="Amount">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-end leading-[0] not-italic relative shrink-0 text-[#616161] text-[14px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">-10.00</p>
      </div>
    </div>
  );
}

function Subtotal() {
  return (
    <div className="bg-neutral-50 relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Subtotal">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[1px_0px_0px] border-solid inset-0 pointer-events-none rounded-bl-[8px] rounded-br-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[2px] pl-[7px] pr-[59px] pt-0 relative w-full">
          <Button9 />
          <Amount4 />
        </div>
      </div>
    </div>
  );
}

function AddBillSundry() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start max-w-[524px] min-w-[420px] relative rounded-[8px] shrink-0 w-[524px]" data-name="Add Bill Sundry">
      <Header1 />
      <Body />
      <Subtotal />
    </div>
  );
}

function Frame16() {
  return (
    <div className="box-border content-stretch flex items-center justify-between mb-[-2px] pb-[12px] pt-[8px] px-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame17 />
      </div>
      <AddBillSundry />
    </div>
  );
}

function ItemsInv() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[2px] pt-0 px-0 relative rounded-[8px] shrink-0 w-full" data-name="Items inv">
      <ItemTable />
      <Frame16 />
    </div>
  );
}

function Middle() {
  return (
    <div className="relative shrink-0 w-full" data-name="Middle">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[4px] relative w-full">
          <Header />
          <ItemsInv />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#2575fc] border-[0px_0px_2px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Header2() {
  return (
    <div className="box-border content-stretch flex items-center px-0 py-[2px] relative shrink-0 w-full" data-name="Header">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#616161] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Settlement
      </p>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3284f780} fill="var(--fill-0, #707070)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset12() {
  return (
    <div className="box-border content-stretch flex items-start pb-[2px] pl-[2px] pr-0 pt-0 relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#707070] text-[14px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Cash</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[4px] items-center overflow-clip px-[16px] py-[5px] relative rounded-[inherit]">
        <Icon9 />
        <TextWrapperForOffset12 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-[-2px] pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3284f780} fill="var(--fill-0, #707070)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset13() {
  return (
    <div className="box-border content-stretch flex items-start pb-[2px] pl-[2px] pr-0 pt-0 relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#707070] text-[14px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Bank</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-white h-full relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[4px] h-full items-center overflow-clip px-[16px] py-[5px] relative rounded-[inherit]">
        <Icon10 />
        <TextWrapperForOffset13 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-[-2px] pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3284f780} fill="var(--fill-0, #707070)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset14() {
  return (
    <div className="box-border content-stretch flex items-start pb-[2px] pl-[2px] pr-0 pt-0 relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#707070] text-[14px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">UPI</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-white h-full relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[4px] h-full items-center overflow-clip px-[16px] py-[5px] relative rounded-[inherit]">
        <Icon11 />
        <TextWrapperForOffset14 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-[-2px] pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p3284f780} fill="var(--fill-0, #707070)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset15() {
  return (
    <div className="box-border content-stretch flex items-start pb-[2px] pl-[2px] pr-0 pt-0 relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#707070] text-[14px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Others</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-white h-full relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[4px] h-full items-center overflow-clip px-[16px] py-[5px] relative rounded-[inherit]">
        <Icon12 />
        <TextWrapperForOffset15 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-[-2px] pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="box-border content-stretch flex items-center justify-between pb-[8px] pt-0 px-0 relative shrink-0 w-full">
      <Button10 />
      <div className="flex flex-row items-center self-stretch">
        <Button11 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Button12 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <Button13 />
      </div>
    </div>
  );
}

function Body1() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px pb-0 pt-[2px] px-0 relative rounded-[4px] shrink-0" data-name="Body">
      <Header2 />
      <Frame14 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Row">
      <Body1 />
    </div>
  );
}

function Settlement() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[8px] pt-0 px-[4px] relative rounded-[16px] shrink-0 w-[438px]" data-name="Settlement">
      <Row />
    </div>
  );
}

function Add2() {
  return (
    <div className="h-full overflow-clip relative shrink-0 w-[16px]" data-name="Add">
      <div className="absolute left-[calc(50%-0.25px)] size-[11.5px] top-[calc(50%-0.25px)] translate-x-[-50%] translate-y-[-50%]" data-name="Shape">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(40, 96, 204, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.p1caab000} fill="var(--fill-0, #2860CC)" id="Shape" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-row items-center self-stretch">
        <Add2 />
      </div>
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[16px] not-italic relative shrink-0 text-[#616161] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Add Notes
      </p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="box-border content-stretch flex gap-[16px] h-[34px] items-center px-[16px] py-[2px] relative rounded-[4px] shrink-0 w-[214px]">
      <Frame5 />
    </div>
  );
}

function Notes1() {
  return (
    <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[8px] items-center justify-center relative rounded-[8px] shrink-0 w-[211px]" data-name="Notes">
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_3px_0px_rgba(0,0,0,0.08)]" />
      <Frame2 />
    </div>
  );
}

function Add3() {
  return (
    <div className="h-full overflow-clip relative shrink-0 w-[16px]" data-name="Add">
      <div className="absolute left-[calc(50%-0.25px)] size-[11.5px] top-[calc(50%-0.25px)] translate-x-[-50%] translate-y-[-50%]" data-name="Shape">
        <div className="absolute inset-0" style={{ "--fill-0": "rgba(40, 96, 204, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.p1caab000} fill="var(--fill-0, #2860CC)" id="Shape" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <div className="flex flex-row items-center self-stretch">
        <Add3 />
      </div>
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[16px] not-italic relative shrink-0 text-[#616161] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Attach Files
      </p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="box-border content-stretch flex gap-[16px] h-[34px] items-center px-[16px] py-[2px] relative rounded-[4px] shrink-0 w-[214px]">
      <Frame6 />
    </div>
  );
}

function AttachFiles() {
  return (
    <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[12px] items-center justify-center relative rounded-[8px] shrink-0 w-[211px]" data-name="Attach Files">
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_3px_0px_rgba(0,0,0,0.08)]" />
      <Frame3 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Notes1 />
      <AttachFiles />
    </div>
  );
}

function Frame21() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[14px] items-start pb-[12px] pt-[8px] px-0 relative shrink-0">
      <Settlement />
      <Frame22 />
    </div>
  );
}

function PreTotal() {
  return <div className="box-border content-stretch flex items-start justify-end px-[16px] py-0 shrink-0" data-name="Pre Total" />;
}

function Bottom1() {
  return (
    <div className="bg-neutral-50 h-[199px] relative shrink-0 w-full" data-name="Bottom">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex h-[199px] items-start justify-between pl-[16px] pr-0 py-0 relative w-full">
          <Frame21 />
          <PreTotal />
        </div>
      </div>
    </div>
  );
}

function Body2() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative shrink-0 w-full" data-name="Body">
      <CompanyInformation />
      <Middle />
      <Bottom1 />
    </div>
  );
}

function Right() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow h-[768px] items-center min-h-px min-w-px relative shrink-0" data-name="Right">
      <Top />
      <Body2 />
    </div>
  );
}

function ListParty() {
  return (
    <div className="content-stretch flex h-[768px] items-center justify-center relative rounded-[12px] shrink-0 w-full" data-name="List Party">
      <Right />
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[32px] not-italic relative shrink-0 text-[#242424] text-[24px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Total Amount
      </p>
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <Label7 />
    </div>
  );
}

function Total() {
  return (
    <div className="content-stretch flex items-start justify-between relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Total">
      <Label8 />
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[32px] not-italic relative shrink-0 text-[#242424] text-[24px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        100.00
      </p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start px-[8px] py-0 relative w-full">
          <Total />
        </div>
      </div>
    </div>
  );
}

function Total1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-end justify-center relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Total">
      <Frame15 />
    </div>
  );
}

function TrackThumb() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Track+Thumb">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Track+Thumb">
          <rect height="13" id="Track" rx="6.5" stroke="var(--stroke-0, #616161)" width="27" x="0.5" y="0.5" />
          <circle cx="6.99961" cy="7.0001" fill="var(--fill-0, #616161)" id="Thumb" r="4.4" stroke="var(--stroke-0, #616161)" />
        </g>
      </svg>
    </div>
  );
}

function SwitchBase() {
  return (
    <div className="box-border content-stretch flex flex-col items-start p-[8px] relative shrink-0" data-name=".SwitchBase">
      <TrackThumb />
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#242424] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        E-Way Bill
      </p>
    </div>
  );
}

function LabelAfter() {
  return (
    <div className="box-border content-stretch flex items-start pl-[4px] pr-[8px] py-0 relative shrink-0" data-name="Label after">
      <Label9 />
    </div>
  );
}

function VerticalLabels() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Vertical labels">
      <SwitchBase />
      <LabelAfter />
    </div>
  );
}

function SwitchBase1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name=".SwitchBase">
      <VerticalLabels />
    </div>
  );
}

function Switch3() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[24px] items-start justify-center relative rounded-[4px] shrink-0" data-name="Switch">
      <SwitchBase1 />
    </div>
  );
}

function TrackThumb1() {
  return (
    <div className="h-[14px] relative shrink-0 w-[28px]" data-name="Track+Thumb">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 14">
        <g id="Track+Thumb">
          <rect height="13" id="Track" rx="6.5" stroke="var(--stroke-0, #616161)" width="27" x="0.5" y="0.5" />
          <circle cx="6.99961" cy="7.0001" fill="var(--fill-0, #616161)" id="Thumb" r="4.4" stroke="var(--stroke-0, #616161)" />
        </g>
      </svg>
    </div>
  );
}

function SwitchBase2() {
  return (
    <div className="box-border content-stretch flex flex-col items-start p-[8px] relative shrink-0" data-name=".SwitchBase">
      <TrackThumb1 />
    </div>
  );
}

function Label10() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#242424] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        E-Invoice
      </p>
    </div>
  );
}

function LabelAfter1() {
  return (
    <div className="box-border content-stretch flex items-start pl-[4px] pr-[8px] py-0 relative shrink-0" data-name="Label after">
      <Label10 />
    </div>
  );
}

function VerticalLabels1() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Vertical labels">
      <SwitchBase2 />
      <LabelAfter1 />
    </div>
  );
}

function SwitchBase3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px relative shrink-0" data-name=".SwitchBase">
      <VerticalLabels1 />
    </div>
  );
}

function Switch4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[24px] items-start justify-center relative rounded-[4px] shrink-0" data-name="Switch">
      <SwitchBase3 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center relative shrink-0">
      <Switch3 />
      <Switch4 />
    </div>
  );
}

function Save() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Save">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Save">
          <path d={svgPaths.p29de1500} fill="var(--fill-0, white)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapperForOffset16() {
  return (
    <div className="box-border content-stretch flex items-start pb-[2px] pl-[2px] pr-0 pt-0 relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Create Invoice</p>
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="bg-[#2860cc] box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[16px] py-[5px] relative rounded-bl-[4px] rounded-tl-[4px] shrink-0" data-name="Button">
      <Save />
      <TextWrapperForOffset16 />
    </div>
  );
}

function Chevron() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Chevron">
          <path d={svgPaths.pf4077f0} fill="var(--fill-0, white)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function MenuButton() {
  return (
    <div className="bg-[#2860cc] h-[32px] relative rounded-br-[4px] rounded-tr-[4px] shrink-0 w-[20px]" data-name="Menu button">
      <div className="box-border content-stretch flex gap-[4px] h-[32px] items-center justify-center overflow-clip p-[6px] relative rounded-[inherit] w-[20px]">
        <Chevron />
      </div>
      <div aria-hidden="true" className="absolute border-[0px_0px_0px_1px] border-solid border-white inset-0 pointer-events-none rounded-br-[4px] rounded-tr-[4px]" />
    </div>
  );
}

function SplitButton() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Split button">
      <Button14 />
      <MenuButton />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="flex flex-row items-center self-stretch">
        <Frame19 />
      </div>
      <SplitButton />
    </div>
  );
}

function SummarySave() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[8px] items-center justify-center pointer-events-auto px-[32px] py-[12px] rounded-tl-[12px] rounded-tr-[12px] sticky top-0 w-[464px]" data-name="Summary & Save">
      <div aria-hidden="true" className="absolute border-[#2575fc] border-[4px_4px_0px] border-solid bottom-0 left-[-4px] pointer-events-none right-[-4px] rounded-tl-[16px] rounded-tr-[16px] shadow-[0px_30px_60px_0px_rgba(164,172,179,0.2)] top-[-4px]" />
      <Total1 />
      <Frame20 />
    </div>
  );
}

function FirstInvoice() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[calc(50%+0.5px)] overflow-clip rounded-[32px] top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%] w-[950px]" data-name="First Invoice">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
        <div className="absolute bg-white inset-0 rounded-[32px]" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[32px] size-full" src={imgFirstInvoice} />
      </div>
      <ListParty />
      <div className="absolute bottom-0 h-[768px] pointer-events-none right-[32px]">
        <SummarySave />
      </div>
    </div>
  );
}

export default function Frame24() {
  return (
    <div className="relative size-full">
      <div className="absolute left-[calc(50%+0.5px)] size-[834px] top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%]">
        <div className="absolute inset-[-35.97%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1434 1434">
            <g filter="url(#filter0_f_2070_26636)" id="Ellipse 10">
              <circle cx="717" cy="717" fill="url(#paint0_linear_2070_26636)" fillOpacity="0.1" r="417" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1434" id="filter0_f_2070_26636" width="1434" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_2070_26636" stdDeviation="150" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2070_26636" x1="300" x2="1305.87" y1="719.585" y2="719.551">
                <stop stopColor="#65A5E0" />
                <stop offset="1" stopColor="#C6ACFF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <FirstInvoice />
    </div>
  );
}