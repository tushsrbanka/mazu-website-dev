import logoImage from 'figma:asset/b4b3b51fac562b300aad1a7ff82ef621565914c9.png';
import imgLinkedIn from "figma:asset/f73239a313fb1725026e5a5c4e0da330e80480a6.png";
import imgYouTube from "figma:asset/983ba02ba09ef06d5756bf678550d65969232eaa.png";
import imgInstagram from "figma:asset/72399626e3e247138e61293b108da32443ae7972.png";
import imgTwitter from "figma:asset/6ef937c54a9699d9cf50cbc1b07b4e82cd285ad6.png";
import imgFacebook from "figma:asset/8bd9ef6702617e5dd3287eeecf1bdbfa1e4539b4.png";
import imgAppleIcon from "figma:asset/041ec5af5d6bae02fbffc722d421b0a168644593.png";
import imgPlayIcon from "figma:asset/658fb98fdae82f4eccf5f87490091d2a046700a9.png";

export function Footer() {
  return (
    <div className="bg-[#143066] relative w-full" data-name="Footer">
      {/* Mobile View */}
      <div className="md:hidden">
        <div className="flex flex-col gap-[24px] p-[12px]">
          {/* Logo and Description */}
          <div className="flex flex-col gap-[8px] w-full">
            <div className="h-[32.997px] w-[79.738px]">
              <img 
                src={logoImage} 
                alt="Mazu Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[14px]">
              Mazu is a simple invoicing, payments, and tax software for traders, service businesses, D2C brands, e-commerce, professionals, and gig workers.
            </p>
          </div>

          {/* Main Content - Two Columns */}
          <div className="flex gap-[24px] w-full">
            {/* Left Column */}
            <div className="flex-1 flex flex-col gap-[16px]">
              {/* Features */}
              <div className="flex flex-col gap-[4px]">
                <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-white text-[16px]">
                  Features
                </p>
                <div className="flex flex-col gap-[6px]">
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      GST Invoicing & E-Way Bill
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Inventory & Billing Management
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Customer Management
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Purchase management
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Reports & Analytics
                    </p>
                  </div>
                </div>
              </div>

              {/* Templates */}
              <div className="flex flex-col gap-[4px]">
                <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-white text-[16px]">
                  Templates
                </p>
                <div className="flex flex-col gap-[6px] items-end">
                  <div className="py-[2px] w-full text-right">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px] text-left">
                      Invoice
                    </p>
                  </div>
                  <div className="py-[2px] w-full text-right">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px] text-left">
                      Proforma Invoice
                    </p>
                  </div>
                  <div className="py-[2px] w-full text-right">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px] text-left">
                      Sale Order
                    </p>
                  </div>
                  <div className="py-[2px] w-full text-right">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px] text-left">
                      Delivery Challan
                    </p>
                  </div>
                  <div className="py-[2px] w-full text-right">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px] text-left">
                      Sales Analysis
                    </p>
                  </div>
                  <div className="py-[2px] w-full text-right">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px] text-left">
                      Ledger
                    </p>
                  </div>
                </div>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-[4px] h-[198.273px]">
                <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-white text-[16px]">
                  Company
                </p>
                <div className="flex flex-col gap-[6px]">
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Industry Solutions
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Release Notes
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      About Us
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Contact Us
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      FAQ's
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Terms & Conditions
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Privacy Policy
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex-1 flex flex-col gap-[16px]">
              {/* Resources */}
              <div className="flex flex-col gap-[4px] w-[172.5px]">
                <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-white text-[16px]">
                  Resources
                </p>
                <div className="flex flex-col gap-[6px]">
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Invoice Generator
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      E-way Bill Generato
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      E-Invoice Generator
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Quotation Generator
                    </p>
                  </div>
                  <div className="py-[2px]">
                    <p className="font-['Outfit',sans-serif] font-normal leading-[normal] text-[#ddd] text-[12px]">
                      Pro Forma Invoice Generator
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex flex-col gap-[6px] w-[172.5px]">
                <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-white text-[16px]">
                  Social Links
                </p>
                <div className="flex flex-col gap-[16px]">
                  {/* Social Icons */}
                  <div className="flex flex-wrap gap-x-[12px] gap-y-[8px] items-center py-[4px]">
                    <div className="w-[23.998px] h-[23.998px]">
                      <img 
                        src={imgLinkedIn} 
                        alt="LinkedIn" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-[23.998px] h-[23.998px]">
                      <img 
                        src={imgYouTube} 
                        alt="YouTube" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-[23.998px] h-[23.998px]">
                      <img 
                        src={imgInstagram} 
                        alt="Instagram" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-[23.998px] h-[23.998px]">
                      <img 
                        src={imgTwitter} 
                        alt="Twitter" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-[23.998px] h-[23.998px]">
                      <img 
                        src={imgFacebook} 
                        alt="Facebook" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* App Store Buttons */}
                  <div className="flex flex-col gap-[8px]">
                    {/* App Store */}
                    <div className="bg-black rounded-[8px] w-full">
                      <div className="flex items-center gap-[9.999px] pl-[7.999px] py-[8px]">
                        <div className="w-[24px] h-[24px]">
                          <img 
                            src={imgAppleIcon} 
                            alt="Apple" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col w-[75.177px]">
                          <p className="font-['Outfit',sans-serif] font-normal leading-[10px] text-[#dbdbdb] text-[10px]">
                            Download on the
                          </p>
                          <p className="font-['Outfit',sans-serif] font-medium leading-[16.8px] text-white text-[14px]">
                            App Store
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Play Store */}
                    <div className="bg-black rounded-[8px] w-full">
                      <div className="flex items-center gap-[9.999px] pl-[7.999px] py-[8px]">
                        <div className="w-[24px] h-[24px]">
                          <img 
                            src={imgPlayIcon} 
                            alt="Google Play" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col w-[75.177px]">
                          <p className="font-['Outfit',sans-serif] font-normal leading-[10px] text-[#dbdbdb] text-[10px]">
                            Get it on the
                          </p>
                          <p className="font-['Outfit',sans-serif] font-medium leading-[16.8px] text-white text-[14px]">
                            Play Store
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col pt-[12px] border-t border-[#e5e9f0]/40">
            <div className="h-[20.998px] flex items-center justify-center">
              <p className="font-['Outfit',sans-serif] font-normal leading-[21px] text-[#ddd] text-[14px] text-center">
                © 2025 Mazu. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden md:block">
        <div className="flex flex-col items-center justify-center w-full">
          <div className="box-border flex flex-col items-center justify-center relative w-full" style={{ paddingTop: '24px', paddingBottom: '32px', paddingLeft: '36px', paddingRight: '36px' }}>
            {/* Desktop Content */}
            <div className="flex flex-row gap-[24px] items-top justify-between w-full">
              {/* Left Section */}
              <div className="flex flex-col gap-[16px] items-start w-[400px]">
                <div className="flex flex-col gap-[8px] w-full">
                  <div className="h-[33px]">
                    <img 
                      src={logoImage} 
                      alt="Mazu Logo" 
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <p className="font-['Outfit',sans-serif] font-normal leading-[24px] text-[#dddddd] text-[14px]">
                    Mazu is a simple, easy to use invoicing, payments & tax compliance software for conventional trading & service enterprises as well as new age enterprises like D2C, e-commerce, professionals and the gig economy.
                  </p>
                </div>

                {/* Social Icons */}
                <div className="flex gap-[20px] items-center py-[4px]">
                  <div className="w-[24px] h-[24px]">
                    <img src={imgLinkedIn} alt="LinkedIn" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-[24px] h-[24px]">
                    <img src={imgYouTube} alt="YouTube" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-[24px] h-[24px]">
                    <img src={imgInstagram} alt="Instagram" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-[24px] h-[24px]">
                    <img src={imgTwitter} alt="Twitter" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-[24px] h-[24px]">
                    <img src={imgFacebook} alt="Facebook" className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* App Store Buttons - Desktop */}
                <div className="flex gap-[12px]">
                  <div className="bg-black rounded-[12px] px-[16px] py-[10px] flex items-center gap-[12px]">
                    <div className="w-[32px] h-[32px]">
                      <img src={imgAppleIcon} alt="Apple" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <p className="font-['Outfit',sans-serif] font-normal text-[#dbdbdb] text-[12px]">
                        Download on the
                      </p>
                      <p className="font-['Outfit',sans-serif] font-medium text-white text-[16px]">
                        App Store
                      </p>
                    </div>
                  </div>

                  <div className="bg-black rounded-[12px] px-[16px] py-[10px] flex items-center gap-[12px]">
                    <div className="w-[32px] h-[32px]">
                      <img src={imgPlayIcon} alt="Google Play" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <p className="font-['Outfit',sans-serif] font-normal text-[#dbdbdb] text-[12px]">
                        Get it on the
                      </p>
                      <p className="font-['Outfit',sans-serif] font-medium text-white text-[16px]">
                        Play Store
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Section - Columns */}
              <div className="flex gap-[48px] items-start">
                {/* Features */}
                <div className="flex flex-col gap-[12px] w-[193px]">
                  <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-[18px] text-white">
                    Features
                  </p>
                  <div className="flex flex-col gap-[12px] font-['Outfit',sans-serif] font-normal leading-[normal] text-[#dddddd] text-[14px]">
                    <p>GST Invoicing & E-Way Bill</p>
                    <p>Inventory & Billing Management</p>
                    <p>Customer Management</p>
                    <p>Purchase management</p>
                    <p>Reports & Analytics</p>
                  </div>
                </div>

                {/* Templates */}
                <div className="flex flex-col gap-[12px] w-[193px]">
                  <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-[18px] text-white">
                    Templates
                  </p>
                  <div className="flex flex-col gap-[12px] font-['Outfit',sans-serif] font-normal leading-[normal] text-[#dddddd] text-[14px]">
                    <p>Invoice</p>
                    <p>Proforma Invoice</p>
                    <p>Sale Order</p>
                    <p>Delivery Challan</p>
                    <p>Sales Analysis</p>
                    <p>Ledger</p>
                  </div>
                </div>

                {/* Resources */}
                <div className="flex flex-col gap-[12px] w-[193px]">
                  <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-[18px] text-white">
                    Resources
                  </p>
                  <div className="flex flex-col gap-[16px] font-['Outfit',sans-serif] font-normal leading-[normal] text-[#dddddd] text-[14px]">
                    <p>Invoice Generator</p>
                    <p>E-way Bill Generato</p>
                    <p>E-Invoice Generator</p>
                    <p>Quotation Generator</p>
                    <p>Pro Forma Invoice Generator</p>
                  </div>
                </div>

                {/* Company */}
                <div className="flex flex-col gap-[12px] w-[193px]">
                  <p className="font-['Outfit',sans-serif] font-medium leading-[normal] text-[18px] text-white">
                    Company
                  </p>
                  <div className="flex flex-col gap-[12px] font-['Outfit',sans-serif] font-normal leading-[normal] text-[#dddddd] text-[14px]">
                    <p>Industry Solutions</p>
                    <p>Release Notes</p>
                    <p>About Us</p>
                    <p>Contact Us</p>
                    <p>FAQ's</p>
                    <p>Terms & Conditions</p>
                    <p>Privacy Policy</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Copyright - Desktop */}
            <div className="w-full border-t border-[#E5E9F0] mt-[32px] pt-[24px]">
              <p className="font-['Outfit',sans-serif] text-[14px] text-[#dddddd] text-center">
                © 2025 Mazu. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
