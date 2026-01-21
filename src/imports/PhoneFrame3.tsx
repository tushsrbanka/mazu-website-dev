import phoneImage from 'figma:asset/be7fb027013d95f3df5d2fbf55ee011bafaec4a4.png';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface PhoneFrame3Props {
  imageSrc: string;
}

export default function PhoneFrame3({ imageSrc }: PhoneFrame3Props) {
  return (
    <div className="bg-[#FAFAFA] box-border content-stretch flex flex-col gap-[10px] items-center overflow-clip pb-0 pt-[32px] px-0 relative rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.04)] size-full" data-name="3">
      <div className="h-[300px] relative shrink-0 w-[200px]" data-name="image 4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[155.76%] left-[-12.8%] max-w-none top-[-3.21%] w-[122.31%]" src={phoneImage} />
        </div>
      </div>
    </div>
  );
}