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

function Frame1() {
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
      <Frame1 />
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

export default function Frame() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[6px] shadow-[0px_4px_8px_0px_rgba(140,181,250,0.15),0px_0px_2px_0px_rgba(37,117,252,0.15)] size-full">
      <General />
    </div>
  );
}
