import { ScrollAnimation } from './ScrollAnimation';
import svgPaths from './imports/svg-yp1k4d8tcf';

export function CTA() {
  return (
    <section className="py-[48px] px-[16px] pt-[96px] pr-[16px] pb-[48px] pl-[16px]">
      <ScrollAnimation>
        <div 
          className="relative rounded-[24px] w-full"
          style={{
            backgroundImage: 'linear-gradient(133.919deg, rgba(239, 243, 247, 0.85) 0%, rgba(248, 246, 254, 0.85) 100%)'
          }}
        >
          <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[12px] py-[24px] relative w-full">
            {/* Main Content Container */}
            <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
              {/* Heading & Subtext */}
              <div className="relative shrink-0 w-full">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2px] items-start relative w-full">
                  {/* Heading */}
                  <div className="relative shrink-0 w-full">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                      <p className="basis-0 font-['Outfit',sans-serif] font-semibold grow leading-[32px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[28px] text-center">
                        Make Accounting Easy
                      </p>
                    </div>
                  </div>
                  
                  {/* Subtext */}
                  <div className="relative shrink-0 w-full">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                      <p className="basis-0 font-['Outfit',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[16px] text-center">
                        Join thousands using simple, GST-compliant invoicing.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Button */}
              <div className="bg-[#2860cc] relative rounded-[8px] shrink-0 w-full">
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center justify-center px-[24px] py-[12px] relative w-full">
                    <p className="font-['Outfit',sans-serif] font-medium leading-[27px] relative shrink-0 text-[20px] text-center text-nowrap text-white">
                      Get Started for Free
                    </p>
                    <div className="flex flex-row items-center self-stretch">
                      <div className="content-stretch flex h-full items-center pb-0 pt-[4px] px-0 relative shrink-0">
                        <div className="relative shrink-0 size-[16px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <g>
                              <path d={svgPaths.p2aa31000} fill="white" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Badge Container */}
              <div className="relative shrink-0 w-full">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-center flex flex-wrap gap-[6px_4px] items-center justify-center relative w-full">
                  {/* Always free badge */}
                  <div className="bg-[#f4f1fd] h-[37px] relative rounded-[8px] shrink-0 w-[166.556px]">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
                      <div className="h-[5.999px] relative shrink-0 w-[7.999px]">
                        <div className="absolute inset-[-25%_0_0_-18.75%]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.4992 7.49938">
                            <g>
                              <path d={svgPaths.p5523300} stroke="#5E41B5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999915" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0">
                        <p className="font-['Outfit',sans-serif] font-normal leading-[19.2px] relative shrink-0 text-[#5e41b5] text-[16px] text-nowrap">
                          Always free
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Cancel anytime badge */}
                  <div className="bg-[#f4f1fd] h-[37px] relative rounded-[8px] shrink-0 w-[166.556px]">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center p-[8px] relative size-full">
                      <div className="h-[5.999px] relative shrink-0 w-[7.999px]">
                        <div className="absolute inset-[-25%_0_0_-18.75%]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.4992 7.49938">
                            <g>
                              <path d={svgPaths.p5523300} stroke="#5E41B5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999915" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0">
                        <p className="font-['Outfit',sans-serif] font-normal leading-[19.2px] relative shrink-0 text-[#5e41b5] text-[16px] text-nowrap">
                          Cancel anytime
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* No credit card required badge */}
                  <div className="bg-[#f4f1fd] h-[37px] relative rounded-[8px] shrink-0">
                    <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] h-full items-center p-[8px] relative">
                      <div className="h-[5.999px] relative shrink-0 w-[7.999px]">
                        <div className="absolute inset-[-25%_0_0_-18.75%]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.4992 7.49938">
                            <g>
                              <path d={svgPaths.p5523300} stroke="#5E41B5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999915" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0">
                        <p className="font-['Outfit',sans-serif] font-normal leading-[19.2px] relative shrink-0 text-[#5e41b5] text-[16px] text-nowrap">
                          No credit card required
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="bg-[#eef0f4] h-px relative shrink-0 w-full">
              <div className="size-full">
                <div className="size-full" />
              </div>
            </div>

            {/* Stats Data */}
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
              {/* Stat 1 */}
              <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-center min-h-px min-w-px relative shrink-0">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                    <p className="basis-0 font-['Outfit',sans-serif] font-bold grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[24px] text-center">
                      50,000+
                    </p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                    <p className="basis-0 font-['Outfit',sans-serif] font-normal grow leading-[21px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[14px] text-center">
                      Active Users
                    </p>
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-center min-h-px min-w-px relative shrink-0">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                    <p className="basis-0 font-['Outfit',sans-serif] font-bold grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[24px] text-center">
                      500+
                    </p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                    <p className="basis-0 font-['Outfit',sans-serif] font-normal grow leading-[21px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[14px] text-center">
                      Templates
                    </p>
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="basis-0 content-stretch flex flex-col gap-[4px] grow items-center min-h-px min-w-px relative shrink-0">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                    <p className="basis-0 font-['Outfit',sans-serif] font-bold grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#1b3b6f] text-[24px] text-center">
                      100%
                    </p>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
                    <p className="basis-0 font-['Outfit',sans-serif] font-normal grow leading-[21px] min-h-px min-w-px relative shrink-0 text-[#5a6b87] text-[14px] text-center">
                      Free Forever
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollAnimation>
    </section>
  );
}