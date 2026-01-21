function Heading() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:SemiBold',sans-serif] font-semibold grow leading-[32px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[28px] text-center">Who are Freelancers?</p>
      </div>
    </div>
  );
}

function Subtext() {
  return (
    <div className="relative shrink-0 w-full" data-name="Subtext">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="basis-0 font-['Outfit:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[16px] text-center">{`Freelancers are individuals who provide specialized services to businesses or individuals. `}</p>
      </div>
    </div>
  );
}

export default function HeadingSubtext() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Heading & Subtext">
      <Heading />
      <Subtext />
    </div>
  );
}