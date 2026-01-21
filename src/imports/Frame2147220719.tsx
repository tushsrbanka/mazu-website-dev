import svgPaths from "./svg-25zd5bgug3";

function Text() {
  return (
    <div className="bg-[#f5f9ff] box-border content-stretch flex flex-col gap-[4px] items-start leading-[normal] px-[12px] py-[8px] relative rounded-[8px] shrink-0 text-nowrap whitespace-pre" data-name="Text">
      <p className="font-['Outfit:Bold',_sans-serif] font-bold relative shrink-0 text-[#132e62] text-[24px]">Multiple</p>
      <p className="capitalize font-['Outfit:Medium',_sans-serif] font-medium relative shrink-0 text-[#615f5f] text-[16px]">Templates</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="bg-[#f5f9ff] box-border content-stretch flex flex-col gap-[4px] items-start leading-[normal] px-[12px] py-[8px] relative rounded-[8px] shrink-0 text-nowrap whitespace-pre" data-name="Text">
      <p className="font-['Outfit:Bold',_sans-serif] font-bold relative shrink-0 text-[#132e62] text-[24px]">Flexible</p>
      <p className="capitalize font-['Outfit:Medium',_sans-serif] font-medium relative shrink-0 text-[#615f5f] text-[16px]">Customization</p>
    </div>
  );
}

function Frame2147220716() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
      <Text />
      <Text1 />
    </div>
  );
}

function Component1() {
  return (
    <div className="bg-[rgba(106,17,203,0.1)] box-border content-stretch flex gap-[6px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="1">
      <div className="h-[6px] relative shrink-0 w-[8px]">
        <div className="absolute inset-[-5.05%_-4.97%_-12.14%_-4.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 8">
            <path d={svgPaths.p389868c0} id="Vector 8" stroke="var(--stroke-0, #6A11CB)" />
          </svg>
        </div>
      </div>
      <p className="font-['Poppins:Regular',_sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6a11cb] text-[16px] text-nowrap tracking-[-0.32px] whitespace-pre">Completely Free</p>
    </div>
  );
}

function Component2() {
  return (
    <div className="bg-[rgba(106,17,203,0.1)] box-border content-stretch flex gap-[6px] items-center p-[8px] relative rounded-[8px] shrink-0" data-name="2">
      <div className="h-[6px] relative shrink-0 w-[8px]">
        <div className="absolute inset-[-5.05%_-4.97%_-12.14%_-4.12%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 8">
            <path d={svgPaths.p389868c0} id="Vector 8" stroke="var(--stroke-0, #6A11CB)" />
          </svg>
        </div>
      </div>
      <p className="font-['Poppins:Regular',_sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#6a11cb] text-[16px] text-nowrap tracking-[-0.32px] whitespace-pre">No Hidden Charges</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <Component1 />
      <Component2 />
    </div>
  );
}

function Frame2147220718() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
      {[...Array(2).keys()].map((_, i) => (
        <Frame21 key={i} />
      ))}
    </div>
  );
}

export default function Frame2147220719() {
  return (
    <div className="bg-white relative size-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[24px] items-start p-[12px] relative size-full">
          <Frame2147220716 />
          <Frame2147220718 />
        </div>
      </div>
    </div>
  );
}