import svgPaths from "./svg-ziydbgl2fq";

function Icon() {
  return (
    <div className="relative size-[15.999px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9986 15.9986">
        <g id="Icon">
          <path d={svgPaths.p1b033640} id="Vector" stroke="var(--stroke-0, #2860CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
        </g>
      </svg>
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[8px] pr-[4px] py-0 relative w-full">
          <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#132e62] text-[12px] tracking-[0.5px] uppercase">CATEGORY</p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg]">
              <Icon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FreeTools() {
  return (
    <div className="bg-[#f7f9fd] relative rounded-[8px] shrink-0 w-full" data-name="Free Tools">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-start px-[8px] py-[12px] relative w-full">
          <Heading />
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative size-[15.999px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9986 15.9986">
        <g id="Icon">
          <path d={svgPaths.p1b033640} id="Vector" stroke="var(--stroke-0, #2860CC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33322" />
        </g>
      </svg>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[8px] pr-[4px] py-0 relative w-full">
          <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[16px] min-h-px min-w-px relative shrink-0 text-[#132e62] text-[12px] tracking-[0.5px] uppercase">Free Tools</p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-[180deg]">
              <Icon1 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FreeTools1() {
  return (
    <div className="bg-[#f7f9fd] relative rounded-[8px] shrink-0 w-full" data-name="Free Tools">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[4px] items-start px-[8px] py-[12px] relative w-full">
          <Heading1 />
        </div>
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="relative rounded-[8px] size-full" data-name="Container">
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-start px-[8px] py-0 relative size-full">
          <FreeTools />
          <FreeTools1 />
        </div>
      </div>
    </div>
  );
}