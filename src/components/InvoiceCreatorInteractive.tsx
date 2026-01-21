import { useState } from 'react';
import svgPaths from "../imports/svg-6416v01ubd";
import imgFirstInvoice from "figma:asset/76423712e46c09cc826627fbb3c0ceb6ce42b196.png";
import Button from "../imports/Button";
import Middle from "../imports/Middle";
import Bottom from "../imports/Bottom";

export function InvoiceCreatorInteractive() {
  // State for all editable fields
  const [companyName, setCompanyName] = useState("My Company");
  const [companyAddress, setCompanyAddress] = useState("New Delhi, India");
  const [invoiceNo, setInvoiceNo] = useState("BUSY/23-24/00001");
  const [date, setDate] = useState("17 Sep 24");
  const [dueDate, setDueDate] = useState("30 days (17 Oct 24)");
  const [placeOfSupply, setPlaceOfSupply] = useState("09-Delhi");
  const [billTo, setBillTo] = useState("Cash");
  const [mobile, setMobile] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [itemName, setItemName] = useState("Sample Item");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("pcs");
  const [unitPrice, setUnitPrice] = useState("100.00");
  const [discount, setDiscount] = useState("0");
  const [tax, setTax] = useState("0.00");
  const [roundOff, setRoundOff] = useState("10.00");
  const [billSundry, setBillSundry] = useState("-10.00");
  const [totalAmount, setTotalAmount] = useState("100.00");
  const [ewayBill, setEwayBill] = useState(false);
  const [eInvoice, setEInvoice] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'bank' | 'upi' | 'others'>('cash');

  return (
    <div className="relative w-[993px] h-[993px]" style={{ margin: '0 auto' }}>
      {/* Main Invoice Container */}
      <div className="bg-white absolute inset-0 rounded-[12px] shadow-[0px_60px_120px_0px_rgba(219,199,208,0.35)]">
        <div className="flex flex-col size-full">
          {/* Header */}
          <div className="bg-FAFAFA sticky top-0 w-full border-b-2 border-[#2575fc]">
            <div className="box-border flex flex-col items-center px-[2px] py-0 w-full rounded-tl-[32px] rounded-tr-[32px]">
              <div className="h-[71px] w-full">
                <div className="box-border flex h-[71px] items-center justify-between pl-[16px] pr-[32px] py-[16px] w-full">
                  <div className="flex-1">
                    <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[36px] text-[#424242] text-[28px]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
                      Create your First Invoice
                    </p>
                  </div>
                  <button 
                    className="bg-white border border-[#d1d1d1] px-[16px] py-[5px] rounded-[4px] flex gap-[4px] items-center hover:bg-gray-50 transition-colors"
                    onClick={() => alert('Invoice Settings clicked')}
                  >
                    <svg className="size-[20px]" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                      <path d={svgPaths.p3a69ae00} fill="#242424" />
                    </svg>
                    <span className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[20px] text-[#242424] text-[14px]" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
                      Invoice Settings
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-[0px] py-[16px] w-full h-[calc(100%-10px)]">
            {/* Company Information */}
            <div className="bg-white mb-[16px]">
              <div className="bg-white box-border content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[6px] w-full">
                <div className="bg-white relative rounded-[6px] shrink-0 w-full" data-name="General">

                  <div className="flex flex-col justify-center size-full">
                    <div className="px-[12px]"><div className="box-border border-2 border-[#a7b5ff] border-solid rounded-[8px] shadow-[0px_4px_8px_0px_rgba(140,181,250,0.15),0px_0px_2px_0px_rgba(37,117,252,0.15)] content-stretch flex gap-[8px] items-center justify-center pl-[8px] pr-[8px] py-[4px] relative w-full px-[8px]">
                      <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 flex-1" data-name="Fields">
                        <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
                          <div className="basis-0 grow min-h-px min-w-px relative self-stretch shrink-0" data-name="Company Info">
                            <div className="flex flex-col justify-center size-full">
                              <div className="box-border content-stretch flex flex-col gap-[24px] items-start justify-center px-[16px] py-0 relative size-full">
                                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="GSTIN">
                                  <div className="box-border content-stretch flex flex-col items-start overflow-clip pb-[8px] pt-0 px-0 relative shrink-0 w-full" data-name="Form + Text">
                                    <div className="box-border content-stretch flex flex-col items-start mb-[-8px] relative rounded-[4px] shrink-0 w-full" data-name="Input">
                                      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-center relative shrink-0 w-full" data-name="Contents">
                                        <div className="content-stretch flex items-center relative shrink-0" data-name="Icon-Text-stack">
                                          <div className="box-border content-stretch flex items-center overflow-clip pb-[7px] pt-[5px] px-[2px] relative shrink-0" data-name="Text">
                                            <p className="font-['Roboto_Flex:SemiBold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[#242424] text-[20px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
                                              My Company
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="basis-0 grow max-w-[400px] min-h-px min-w-px relative self-stretch shrink-0" data-name="Address">
                            <div className="flex flex-col justify-center max-w-inherit overflow-clip rounded-[inherit] size-full">
                              <div className="box-border content-stretch flex flex-col gap-[16px] items-start justify-center max-w-inherit px-[16px] py-[8px] relative size-full">
                                <p className="-webkit-box font-['Roboto_Flex:Regular',sans-serif] font-normal leading-[16px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#242424] text-[12px] text-right w-full" style={{ fontVariationSettings: "'GRAD' 0, 'XOPQ' 96, 'XTRA' 468, 'YOPQ' 79, 'YTAS' 750, 'YTDE' -203, 'YTFI' 738, 'YTLC' 514, 'YTUC' 712, 'wdth' 100" }}>
                                  New Delhi, India
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0">
                        <Button />
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Invoice Details */}
            <Middle />

            {/* Payment Settlement Section */}
            <Bottom />
          </div>
        </div>
      </div>
    </div>
  );
}