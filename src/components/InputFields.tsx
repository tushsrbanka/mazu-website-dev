import { Input } from './ui/input';
import { Label } from './ui/label';

export function InputFields() {
  return (
    <div className="flex flex-col gap-2" style={{ width: '400px' }}>
      {/* Phone Input */}
    <div>
        <Label htmlFor="phone" className="mb-2 block">Phone Number</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="Enter Phone Number"
          className="placeholder:text-[#D1D1D1] placeholder:font-normal font-normal md:w-[400px] w-[361px]"
          style={{
            backgroundColor: '#FAFAFA',
            paddingTop: '12px',
            paddingBottom: '12px',
            paddingLeft: '16px',
            paddingRight: '16px',
            fontSize: '16px',
            height: '52px'
          }}
        />
      </div>
    </div>
  );
}