import svgPaths from "./svg-tbg67zuwe8";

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

function Text() {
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

function IconTextStack() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[107px]" data-name="Icon-Text-stack">
      <Text />
    </div>
  );
}

function Contents() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative shrink-0" data-name="Contents">
      <IconTextStack />
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0" data-name="Input">
      <Contents />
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
      <Input />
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

function Text1() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip pb-[5px] pt-[3px] px-[2px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        17 Sep 24
      </p>
    </div>
  );
}

function IconTextStack1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text1 />
    </div>
  );
}

function Contents1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex items-center pb-0 pt-[2px] px-0 relative shrink-0" data-name="Contents">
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

function No1() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="No">
      <Label1 />
      <Input1 />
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

function Text2() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip pb-[5px] pt-[3px] px-[2px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        30 days (17 Oct 24)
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

function No2() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="No">
      <Label2 />
      <Input2 />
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

function Text3() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip px-[2px] py-[5px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#424242] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        09-Delhi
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
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] items-center px-[6px] py-0 relative rounded-[4px] shrink-0" data-name="Contents">
      <IconTextStack3 />
    </div>
  );
}

function Input3() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-tl-[4px] rounded-tr-[4px] shrink-0" data-name="Input">
      <Contents3 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function Dat() {
  return (
    <div className="content-stretch flex h-[24px] items-center relative shrink-0" data-name="dat">
      <Label3 />
      <Input3 />
    </div>
  );
}

function Frame2() {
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

function Text4() {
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

function IconTextStack4() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text4 />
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

function Contents4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[2px] py-0 relative w-full">
          <IconTextStack4 />
          <IconEnd />
        </div>
      </div>
    </div>
  );
}

function Input4() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents4 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-[2px] left-0 right-0 rounded-[1px]" data-name="InFocus" />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center max-w-[420px] relative shrink-0 w-full" data-name="2">
      <Label4 />
      <Input4 />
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

function Frame4() {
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

function Text5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start pb-[5px] pt-[3px] px-[2px] w-full" />
      </div>
    </div>
  );
}

function Contents5() {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[6px] py-0 relative w-full">
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-center min-h-px min-w-px overflow-clip relative rounded-[4px] shrink-0 w-full" data-name="Textarea">
      <Contents5 />
    </div>
  );
}

function Address() {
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
      <Address />
    </div>
  );
}

function Switch() {
  return <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[24px] items-start justify-center rounded-[4px] shrink-0" data-name="Switch" />;
}

function Address1() {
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
          <Frame4 />
          <Address1 />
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

function Text6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-start px-[2px] py-[5px] w-full" />
      </div>
    </div>
  );
}

function IconTextStack5() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text6 />
    </div>
  );
}

function Contents6() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack5 />
    </div>
  );
}

function Input5() {
  return (
    <div className="basis-0 bg-neutral-50 content-stretch flex flex-col grow h-full items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents6 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Component3() {
  return (
    <div className="box-border content-stretch flex gap-[8px] h-[40px] items-center max-w-[184px] overflow-clip pb-[4px] pt-[6px] px-0 relative shrink-0 w-[184px]" data-name="2">
      <Label5 />
      <Input5 />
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

function Component4() {
  return (
    <div className="box-border content-stretch flex gap-[8px] h-[40px] items-center max-w-[184px] overflow-clip pb-[4px] pt-[6px] px-0 relative shrink-0 w-[184px]" data-name="4">
      <Label6 />
      <Input6 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <Component3 />
      <Component4 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-neutral-100 relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[16px] items-start pl-[16px] pr-0 py-0 relative w-full">
          <Frame11 />
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="box-border content-stretch flex flex-col items-start relative shadow-[0px_30px_60px_0px_rgba(219,199,208,0.26)] shrink-0 w-full">
      <SellerDetails />
      <Frame5 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Header">
      <Frame2 />
      <Frame3 />
    </div>
  );
}

function Text8() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip px-[2px] py-[5px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#707070] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Add Items through Name or Item Code
      </p>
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

function Contents8() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack7 />
      <IconEnd2 />
    </div>
  );
}

function Input7() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents8 />
      <div className="absolute bg-[#e0e0e0] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Name() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center overflow-clip pb-[2px] pt-0 px-0 relative shrink-0 w-[292px]" data-name="Name">
      <Input7 />
    </div>
  );
}

function Text9() {
  return (
    <div className="box-border content-stretch flex items-start overflow-clip px-[2px] py-[5px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#707070] text-[12px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Add Quantity
      </p>
    </div>
  );
}

function IconTextStack8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text9 />
    </div>
  );
}

function Contents9() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-[280px]" data-name="Contents">
      <IconTextStack8 />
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

function Qty() {
  return (
    <div className="box-border content-stretch flex gap-[8px] items-center max-w-[128px] overflow-clip pb-[2px] pt-0 px-0 relative shrink-0 w-[128px]" data-name="Qty">
      <Input8 />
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

function TextWrapperForOffset() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2853ae] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">Add Item</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[6px] py-[4px] relative rounded-[inherit]">
        <TextWrapperForOffset />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a7b5ff] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function AddItems() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[16px] items-center pl-[10px] pr-[8px] py-[2px] relative rounded-tl-[8px] rounded-tr-[8px] shadow-[0px_30px_60px_0px_rgba(219,199,208,0.1)] shrink-0" data-name="Add Items">
      <NameQty />
      <Button />
    </div>
  );
}

function Icon() {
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
      <Icon />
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
    <div className="content-stretch flex h-full items-center max-w-[152px] relative shrink-0 w-[120px]" data-name="Qty">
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

function Fields() {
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
    <div className="content-stretch flex items-center max-w-[280px] min-w-[150px] overflow-clip relative shrink-0 w-[150px]" data-name="Amount">
      <Amount />
      <Add />
    </div>
  );
}

function Title() {
  return (
    <div className="bg-[#1f2f5c] relative rounded-[4px] shrink-0 w-full" data-name="Title">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pb-[4px] pt-[2px] px-[4px] relative w-full">
          <ItemName />
          <div className="flex flex-row items-center self-stretch">
            <Fields />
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

function Text10() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#242424] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Sample Item
      </p>
    </div>
  );
}

function IconTextStack9() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text10 />
    </div>
  );
}

function IconEnd1Medium1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon End 1 medium">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20" style={{ transform: 'rotate(90deg)' }}>
        <g id="Icon End 1 medium">
          <path d={svgPaths.p6f97b80} stroke="var(--fill-0, #616161)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" id="Shape" />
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

function Contents10() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack9 />
      <IconEnd3 />
    </div>
  );
}

function Input9() {
  return (
    <div className="relative rounded-[4px] shrink-0 w-full" data-name="Input">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pl-[2px] pr-0 py-0 relative w-full">
          <Contents10 />
          <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
        </div>
      </div>
    </div>
  );
}

function FormText() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Form + Text">
      <Input9 />
    </div>
  );
}

function Field() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Field">
      <FormText />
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

function Text11() {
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

function IconTextStack10() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text11 />
    </div>
  );
}

function Contents11() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-[4px] py-0 relative w-full">
          <IconTextStack10 />
        </div>
      </div>
    </div>
  );
}

function Input10() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents11 />
    </div>
  );
}

function Input11() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end max-w-[104px] min-h-px min-w-px relative shrink-0" data-name="Input">
      <Input10 />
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
    <div className="content-stretch flex items-center relative shrink-0 w-[120px]" data-name="Qty. Unit">
      <Input11 />
      <Unit3 />
    </div>
  );
}

function Text12() {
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

function IconTextStack11() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Text12 />
      </div>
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

function Input12() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents12 />
    </div>
  );
}

function UnitPrice2() {
  return (
    <div className="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Unit Price">
      <Input12 />
    </div>
  );
}

function Text13() {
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

function Input14() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end max-w-[104px] min-h-px min-w-px relative shrink-0" data-name="Input">
      <Input13 />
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
      <Input14 />
      <Switch2 />
    </div>
  );
}

function Text14() {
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
        <div className="box-border content-stretch flex items-center pl-[2px] pr-0 py-0 relative w-full">
          <IconTextStack13 />
        </div>
      </div>
    </div>
  );
}

function Input15() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents14 />
    </div>
  );
}

function Tax() {
  return (
    <div className="content-stretch flex items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Tax">
      <Input15 />
    </div>
  );
}

function Fields1() {
  return (
    <div className="content-stretch flex gap-[16px] h-full items-center overflow-clip relative shrink-0" data-name="Fields">
      <QtyUnit />
      <UnitPrice2 />
      <DiscountType />
      <Tax />
    </div>
  );
}

function Text15() {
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

function IconTextStack14() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text15 />
    </div>
  );
}

function Contents15() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack14 />
    </div>
  );
}

function Input16() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents15 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function Amount2() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Amount">
      <Input16 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p10e39e00} fill="var(--fill-0, #DA3B01)" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="box-border content-stretch flex items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <Icon1 />
    </div>
  );
}

function Delete() {
  return (
    <div className="box-border content-stretch flex h-full items-center justify-end overflow-clip pl-0 pr-[6px] py-0 relative shrink-0 w-[52px]" data-name="Delete">
      <div className="relative size-5">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g>
            <path d="M9 5H11C11 4.44772 10.5523 4 10 4C9.44772 4 9 4.44772 9 5ZM8 5C8 3.89543 8.89543 3 10 3C11.1046 3 12 3.89543 12 5H16C16.2761 5 16.5 5.22386 16.5 5.5C16.5 5.77614 16.2761 6 16 6H15.4364L14.2313 14.8378C14.0624 16.0765 13.0044 17 11.7542 17H8.24578C6.99561 17 5.93762 16.0765 5.76871 14.8378L4.56355 6H4C3.72386 6 3.5 5.77614 3.5 5.5C3.5 5.22386 3.72386 5 4 5H8ZM9 8.5C9 8.22386 8.77614 8 8.5 8C8.22386 8 8 8.22386 8 8.5V13.5C8 13.7761 8.22386 14 8.5 14C8.77614 14 9 13.7761 9 13.5V8.5ZM11.5 8C11.7761 8 12 8.22386 12 8.5V13.5C12 13.7761 11.7761 14 11.5 14C11.2239 14 11 13.7761 11 13.5V8.5C11 8.22386 11.2239 8 11.5 8ZM6.75954 14.7027C6.86089 15.4459 7.49568 16 8.24578 16H11.7542C12.5043 16 13.1391 15.4459 13.2405 14.7027L14.4272 6H5.57281L6.75954 14.7027Z" fill="#DA3B01" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function AmountDel() {
  return (
    <div className="content-stretch flex h-full items-center max-w-[280px] min-w-[150px] relative shrink-0 w-[150px]" data-name="Amount & Del">
      <Amount2 />
      <Delete />
    </div>
  );
}

function Top() {
  return (
    <div className="box-border content-stretch flex items-center justify-between pb-[2px] pt-[6px] px-0 relative shrink-0 w-full" data-name="Top">
      <ItemName2 />
      <div className="flex flex-row items-center self-stretch">
        <Fields1 />
      </div>
      <div className="flex flex-row items-center self-stretch">
        <AmountDel />
      </div>
    </div>
  );
}

function TextWrapperForOffset1() {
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
        <TextWrapperForOffset1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#a7b5ff] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TextWrapperForOffset2() {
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
        <TextWrapperForOffset2 />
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
  return <div className="content-stretch flex flex-col gap-[8px] items-end justify-center shrink-0 w-[184px]" data-name="Main Qty" />;
}

function TextWrapperForOffset3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#616161] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>{`Discount Amt -  ₹0`}</p>
    </div>
  );
}

function ItemDescription3() {
  return (
    <div className="bg-[#f3f4ff] box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Item Description">
      <TextWrapperForOffset3 />
    </div>
  );
}

function Empty() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-end justify-center pl-0 pr-[58px] py-0 relative shrink-0 w-[153px]" data-name="Empty">
      <ItemDescription3 />
    </div>
  );
}

function TextWrapperForOffset4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#616161] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>{`Tax Amt -  ₹0`}</p>
    </div>
  );
}

function ItemDescription4() {
  return (
    <div className="bg-[#f3f4ff] box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[4px] shrink-0" data-name="Item Description">
      <TextWrapperForOffset4 />
    </div>
  );
}

function Empty1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end justify-center relative shrink-0" data-name="Empty">
      <ItemDescription4 />
    </div>
  );
}

function Fields2() {
  return (
    <div className="basis-0 content-stretch flex gap-[16px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Fields">
      <MainQty />
      <Empty />
      <Empty1 />
    </div>
  );
}

function Empty2() {
  return <div className="content-stretch flex flex-col gap-[8px] items-start min-w-[104px] shrink-0 w-[104px]" data-name="Empty" />;
}

function Bottom() {
  return (
    <div className="box-border content-stretch flex items-start justify-between pb-[6px] pt-0 px-0 relative shrink-0 w-full" data-name="Bottom">
      <Buttons />
      <Fields2 />
      <Empty2 />
    </div>
  );
}

function Item() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item 1">
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pl-[10px] pr-[4px] py-0 relative w-full">
          <Top />
          <Bottom />
        </div>
      </div>
    </div>
  );
}

function Icon2() {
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

function TextWrapperForOffset5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#2860cc] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Add Item line</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="box-border content-stretch flex gap-[9px] items-center justify-center overflow-clip pl-[7px] pr-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <Icon2 />
      <TextWrapperForOffset5 />
    </div>
  );
}

function ItemName3() {
  return (
    <div className="basis-0 grow max-w-[328px] min-h-px min-w-[240px] relative shrink-0" data-name="Item Name">
      <div className="flex flex-row items-center max-w-inherit min-w-inherit overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-center max-w-inherit min-w-inherit pl-[32px] pr-0 py-0 relative w-full">
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function Text16() {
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

function IconTextStack15() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text16 />
    </div>
  );
}

function Contents16() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-0 py-0 relative w-full">
          <IconTextStack15 />
        </div>
      </div>
    </div>
  );
}

function Input17() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents16 />
    </div>
  );
}

function Input18() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-end max-w-[104px] min-h-px min-w-px relative shrink-0" data-name="Input">
      <Input17 />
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
    <div className="content-stretch flex items-center relative shrink-0 w-[120px]" data-name="Qty">
      <Input18 />
      <Unit4 />
    </div>
  );
}

function Text17() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="flex flex-row items-end justify-end overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex items-end justify-end px-[2px] py-0 size-full" />
      </div>
    </div>
  );
}

function IconTextStack16() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Text17 />
      </div>
    </div>
  );
}

function Contents17() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-[4px] py-0 relative w-full">
          <IconTextStack16 />
        </div>
      </div>
    </div>
  );
}

function Input19() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0" data-name="Input">
      <Contents17 />
    </div>
  );
}

function UnitPrice3() {
  return (
    <div className="content-stretch flex h-[20px] items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Unit Price">
      <Input19 />
    </div>
  );
}

function DiscountType1() {
  return <div className="content-stretch flex items-center shrink-0 w-[152px]" data-name="Discount & Type" />;
}

function IconTextStack17() {
  return <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px shrink-0" data-name="Icon-Text-stack" />;
}

function Contents18() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center pl-[2px] pr-0 py-0 relative w-full">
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

function Tax1() {
  return (
    <div className="content-stretch flex h-[20px] items-center justify-end overflow-clip relative shrink-0 w-[104px]" data-name="Tax">
      <Input20 />
    </div>
  );
}

function Fields3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0" data-name="Fields">
      <Qty2 />
      <UnitPrice3 />
      <DiscountType1 />
      <Tax1 />
    </div>
  );
}

function Text18() {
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

function IconTextStack18() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <Text18 />
    </div>
  );
}

function Contents19() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex gap-[10px] items-center relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <IconTextStack18 />
    </div>
  );
}

function Input21() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="Input">
      <Contents19 />
      <div className="absolute bottom-0 h-px left-0 right-0" data-name="Thin underline" />
    </div>
  );
}

function Amount3() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Amount">
      <Input21 />
    </div>
  );
}

function AmountDel1() {
  return (
    <div className="box-border content-stretch flex h-full items-center max-w-[280px] min-w-[150px] pl-0 pr-[42px] py-0 relative shrink-0 w-[150px]" data-name="Amount & Del">
      <Amount3 />
    </div>
  );
}

function Top1() {
  return (
    <div className="bg-neutral-50 box-border content-stretch flex items-center justify-between pb-[2px] pt-0 px-0 relative shrink-0 w-full" data-name="Top">
      <ItemName3 />
      <Fields3 />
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
      <Top1 />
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
      <Title />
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

function Frame1() {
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

function Frame() {
  return (
    <div className="box-border content-stretch flex gap-[16px] h-[34px] items-center px-[16px] py-[2px] relative rounded-[4px] shrink-0 w-[214px]">
      <Frame1 />
    </div>
  );
}

function Notes() {
  return (
    <div className="bg-[rgba(255,255,255,0.5)] content-stretch flex flex-col gap-[8px] items-center justify-center relative rounded-[8px] shrink-0 w-[211px]" data-name="Notes">
      <div aria-hidden="true" className="absolute border-2 border-[#65a5e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_3px_0px_rgba(0,0,0,0.08)]" />
      <Frame />
    </div>
  );
}

function Frame10() {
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

function Title1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0" data-name="Title">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#616161] text-[10px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Bill Sundry
      </p>
    </div>
  );
}

function Icon3() {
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

function TextWrapperForOffset6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#242424] text-[10px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[14px] whitespace-pre">Round Off</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[6px] py-[2px] relative rounded-[inherit]">
        <Icon3 />
        <TextWrapperForOffset6 />
      </div>
      <div aria-hidden="true" className="absolute border-[#ebebeb] border-[0.36px] border-solid inset-0 pointer-events-none rounded-[4px]" />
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
        <p className="leading-[14px] whitespace-pre">Freight Charges</p>
      </div>
    </div>
  );
}

function Button4() {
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
        <p className="leading-[14px] whitespace-pre">IGST</p>
      </div>
    </div>
  );
}

function Button5() {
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
        <p className="leading-[14px] whitespace-pre">CGST</p>
      </div>
    </div>
  );
}

function Button6() {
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

function Pinned() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-end relative shrink-0" data-name="Pinned">
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
    </div>
  );
}

function Header1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#a7b5ff] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pl-[8px] pr-[16px] py-[4px] relative w-full">
          <Title1 />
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

function Text19() {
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

function IconTextStack19() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px relative shrink-0" data-name="Icon-Text-stack">
      <IconStartMedium />
      <Text19 />
    </div>
  );
}

function Contents20() {
  return (
    <div className="bg-[rgba(255,255,255,0)] relative rounded-[4px] shrink-0 w-full" data-name="Contents">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center px-[10px] py-0 relative w-full">
          <IconTextStack19 />
        </div>
      </div>
    </div>
  );
}

function Input22() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[4px] shrink-0 w-[176px]" data-name="Input">
      <Contents20 />
      <div className="absolute bg-[rgba(209,209,209,0.05)] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-center min-w-[320px] relative shrink-0">
      <Input22 />
    </div>
  );
}

function Text20() {
  return (
    <div className="box-border content-stretch flex h-full items-center justify-end overflow-clip pb-[7px] pt-[5px] px-[2px] relative shrink-0" data-name="Text">
      <p className="font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#424242] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        10.00
      </p>
    </div>
  );
}

function IconTextStack20() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Icon-Text-stack">
      <Text20 />
    </div>
  );
}

function Contents21() {
  return (
    <div className="bg-[rgba(255,255,255,0)] box-border content-stretch flex gap-[10px] h-[32px] items-center pl-[4px] pr-[11px] py-0 relative rounded-[4px] shrink-0" data-name="Contents">
      <IconTextStack20 />
    </div>
  );
}

function Input23() {
  return (
    <div className="content-stretch flex flex-col h-[32px] items-end justify-end relative rounded-[4px] shrink-0 w-[92px]" data-name="Input">
      <Contents21 />
      <div className="absolute bg-[#dbdbdb] bottom-0 h-px left-0 right-0 rounded-[4px]" data-name="Thin underline" />
    </div>
  );
}

function Frame8() {
  return (
    <div className="basis-0 content-stretch flex gap-[24px] grow items-start justify-end min-h-px min-w-px relative shrink-0">
      <Input23 />
    </div>
  );
}

function Delete1() {
  return <div className="content-stretch flex gap-[8px] items-center justify-end shrink-0 w-[46px]" data-name="Delete" />;
}

function Frame7() {
  return (
    <div className="content-stretch flex items-start max-w-[240px] min-w-[240px] relative shrink-0 w-[240px]">
      <Frame8 />
      <Delete1 />
    </div>
  );
}

function Shipping() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Shipping">
      <Frame6 />
      <Frame7 />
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

function Icon7() {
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

function TextWrapperForOffset10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[#2860cc] text-[12px] text-nowrap" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[16px] whitespace-pre">Add Bill Sundry</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="box-border content-stretch flex gap-[9px] items-center justify-center overflow-clip pl-[7px] pr-[8px] py-[2px] relative rounded-[4px] shrink-0" data-name="Button">
      <Icon7 />
      <TextWrapperForOffset10 />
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
          <Button7 />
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

function Frame9() {
  return (
    <div className="box-border content-stretch flex items-center justify-between mb-[-2px] pb-[12px] pt-[8px] px-0 relative shrink-0 w-full">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <Frame10 />
      </div>
      <AddBillSundry />
    </div>
  );
}

function ItemsInv() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[2px] pt-0 px-0 relative rounded-[8px] shrink-0 w-full" data-name="Items inv">
      <ItemTable />
      <Frame9 />
    </div>
  );
}

export default function Middle() {
  return (
    <div className="relative size-fit w-full" data-name="Middle">
      <div className="w-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[4px] relative w-full bg-gradient-to-br from-[rgba(101,165,224,0.1)] to-[rgba(198,172,255,0.1)] pt-[4px] pr-[16px] pb-[24px] pl-[16px]">
          <Header />
          <ItemsInv />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#2575fc] border-[0px_0px_2px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}