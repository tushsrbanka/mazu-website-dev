import svgPaths from "./svg-ycs1e887j7";

function Label() {
  return (
    <div className="content-stretch flex gap-[4px] items-end relative shrink-0" data-name="Label">
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[32px] not-italic relative shrink-0 text-[#242424] text-[24px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        Total Amount
      </p>
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Label">
      <Label />
    </div>
  );
}

function Total() {
  return (
    <div className="content-stretch flex items-start justify-between relative rounded-bl-[8px] rounded-br-[8px] shrink-0 w-full" data-name="Total">
      <Label1 />
      <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[32px] not-italic relative shrink-0 text-[#242424] text-[24px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        100.00
      </p>
    </div>
  );
}

function Frame() {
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
      <Frame />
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

function Label2() {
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
      <Label2 />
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

function Switch() {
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

function Label3() {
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
      <Label3 />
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

function Switch1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col h-[24px] items-start justify-center relative rounded-[4px] shrink-0" data-name="Switch">
      <SwitchBase3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] h-full items-center relative shrink-0">
      <Switch />
      <Switch1 />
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

function TextWrapperForOffset() {
  return (
    <div className="box-border content-stretch flex items-start pb-[2px] pl-[2px] pr-0 pt-0 relative shrink-0" data-name="Text wrapper for offset">
      <div className="flex flex-col font-['Roboto_Flex:SemiBold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Create Invoice</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#2860cc] box-border content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[16px] py-[5px] relative rounded-bl-[4px] rounded-tl-[4px] shrink-0" data-name="Button">
      <Save />
      <TextWrapperForOffset />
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
      <Button />
      <MenuButton />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="flex flex-row items-center self-stretch">
        <Frame1 />
      </div>
      <SplitButton />
    </div>
  );
}

export default function SummarySave() {
  return (
    <div className="bg-white relative rounded-tl-[12px] rounded-tr-[12px] size-full w-[464px]" data-name="Summary & Save">
      <div aria-hidden="true" className="absolute border-[#2575fc] border-[4px_4px_0px] border-solid bottom-0 left-[-4px] pointer-events-none right-[-4px] rounded-tl-[16px] rounded-tr-[16px] shadow-[0px_30px_60px_0px_rgba(164,172,179,0.2)] top-[-4px]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-center px-[32px] py-[12px] relative size-full">
          <Total1 />
          <Frame2 />
        </div>
      </div>
    </div>
  );
}