function Button1() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
      <p className="font-['SF_Pro_Text:Semibold',sans-serif] not-italic relative shrink-0 text-[#1e5cdf] text-[13px] text-center text-nowrap tracking-[-0.08px] whitespace-pre">
        Edit
      </p>
    </div>
  );
}

export default function Button() {
  return (
    <div className="bg-[#cfd5ff] box-border flex flex-col justify-center overflow-clip relative rounded-[8px] shrink-0" data-name="Button">
      <div className="box-border content-stretch flex flex-col items-start justify-center px-[8px] py-[4px] relative w-full">
        <Button1 />
      </div>
    </div>
  );
}
