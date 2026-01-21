import svgPaths from "./svg-rucde0stwv";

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

export default function Unit() {
  return (
    <div className="content-stretch flex items-center justify-center relative size-full" data-name="Unit">
      <Icon />
    </div>
  );
}