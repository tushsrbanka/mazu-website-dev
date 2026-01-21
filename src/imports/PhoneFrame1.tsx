interface PhoneFrame1Props {
  imageSrc: string;
}

export default function PhoneFrame1({ imageSrc }: PhoneFrame1Props) {
  return (
    <div className="bg-[#FAFAFA] box-border content-stretch flex flex-col gap-[10px] items-center overflow-clip pb-0 pt-[32px] px-0 relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.04)] size-full" data-name="1">
      <div className="h-[300px] relative shrink-0 w-[200px]" data-name="image 3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[159.88%] left-[-22.86%] max-w-none top-[-3.14%] w-[153.8%]" src={imageSrc} />
        </div>
      </div>
    </div>
  );
}