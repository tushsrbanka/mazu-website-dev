import { Hero } from "../components/Hero";
import { ScrollAnimation } from "../components/ScrollAnimation";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { FAQGSTInvoicing } from "../components/FAQGSTInvoicing";
import { CTAGSTInvoicing } from "../components/CTAGSTInvoicing";
import { MobileInvoiceGenerator } from "../components/MobileInvoiceGenerator";
import { InvoiceCreatorInteractive } from "../components/InvoiceCreatorInteractive";

export function InvoiceGeneratorPage() {
  const featureImages = [
    {
      src: "https://images.unsplash.com/photo-1554224311-beee460c201f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZvaWNlJTIwZ2VuZXJhdG9yfGVufDB8fHx8MTczODM0MjQwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Invoice Generator",
    },
    {
      src: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpbnZvaWNlJTIwZ2VuZXJhdG9yfGVufDB8fHx8MTczODM0MjQwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Create Invoices",
    },
    {
      src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbnZvaWNlJTIwZ2VuZXJhdG9yfGVufDB8fHx8MTczODM0MjQwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Business Invoice",
    },
    {
      src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxpbnZvaWNlJTIwZ2VuZXJhdG9yfGVufDB8fHx8MTczODM0MjQwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Digital Invoice",
    },
  ];

  return (
    <>
      <div className="md:hidden">
        <MobileInvoiceGenerator />
      </div>
      <div className="hidden md:block">
        <Hero
          heading="Free Invoice Generator- Bill Creation in 10 seconds"
        subheading="Create, customize and share bills in less than 10 seconds with our free GST invoice generator. It's simple to use and completely hassle-free."
        showAnimatedText={false}
        showBadges={false}
        showInputFields={false}
        showDevicesOnRight={false}
        showDevicesInCTA={true}
        showHeroImage={false}
        centerAlign={true}
        featureImages={featureImages}
        showPhoneFrames={true}
        headingMaxWidth800={true}
        subheadingMaxWidth900={true}
        buttonWidth300={true}
        isInvoiceGeneratorPage={true}
      />

      {/* Interactive Invoice Creator Section */}
      <section className="bg-white px-[16px] md:px-[36px] py-12 md:py-24">
        <div className="w-full flex justify-center bg-gray-50/50">
          <InvoiceCreatorInteractive />
        </div>
      </section>

      {/* Background Gradient Effect */}
      <div className="relative w-full" style={{ height: '0px', overflow: 'visible' }}>
        <div className="absolute left-[50%] w-[834px] h-[834px] top-0 translate-x-[-50%] pointer-events-none">
          <div className="absolute inset-[-35.97%] opacity-10">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1434 1434">
              <g filter="url(#filter0_f_2070_26636)" id="Ellipse 10">
                <circle cx="717" cy="717" fill="url(#paint0_linear_2070_26636)" fillOpacity="0.1" r="417" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1434" id="filter0_f_2070_26636" width="1434" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feGaussianBlur result="effect1_foregroundBlur_2070_26636" stdDeviation="150" />
                </filter>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2070_26636" x1="300" x2="1305.87" y1="719.585" y2="719.551">
                  <stop stopColor="#65A5E0" />
                  <stop offset="1" stopColor="#C6ACFF" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="px-[16px] md:px-[36px] py-12 md:py-24 pt-[48px] md:pt-[96px] pb-[0px]">
        <ScrollAnimation>
          <div className="w-full mx-auto">
            {/* Tag */}
            <div className="flex justify-center">
              <div
                style={{
                  backgroundColor: "#F2F6FC",
                  border: "1px solid #D6E2F5",
                  borderRadius: "6px",
                  paddingLeft: "12px",
                  paddingRight: "12px",
                  paddingTop: "6px",
                  paddingBottom: "6px",
                  fontSize: "14px",
                  fontWeight: 300,
                  color: "#2860CC",
                  marginBottom: "24px",
                  width: "fit-content",
                }}
              >
                Features
              </div>
            </div>

            {/* Section Heading and Subheading */}
            <div
              className="text-center mb-12 md:mb-16"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                maxWidth: "800px",
                margin: "0 auto 48px",
              }}
            >
              <h2
                className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px]"
                style={{ color: "#1B3B6F" }}
              >
                Powerful Tools to Create Better Invoices Faster
              </h2>
              <p
                className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
                style={{ color: "#757D8E" }}
              >
                Smart features that save time, reduce errors,
                and help your business run smoothly.
              </p>
            </div>

            {/* Features List */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "60px",
              }}
            >
              {/* Feature 1 - Create Professional Invoices */}
              <ScrollAnimation>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{
                    gap: "32px",
                    alignItems: "center",
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div
                    className="text-center md:text-left"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* Title */}
                    <h3
                      className="text-[24px] md:text-[32px]"
                      style={{
                        color: "#2860CC",
                        lineHeight: "1.3",
                      }}
                    >
                      User-Friendly Interface{" "}
                      <span style={{ color: "#1B3B6F" }}>
                        built for productivity
                      </span>
                    </h3>

                    {/* Description */}
                    <p
                      className="text-[16px] md:text-[16px]"
                      style={{
                        color: "#757D8E",
                        lineHeight: "1.6",
                      }}
                    >
                      Everything is arranged thoughtfully, allowing you to navigate with ease and complete your tasks faster, without any unnecessary steps or confusion.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div
                    style={{
                      backgroundColor: "#F3F6FC",
                      borderRadius: "16px",
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageWithFallback
                      src={"https://user-gen-media-assets.s3.amazonaws.com/gemini_images/19d71263-1b38-4a90-afbe-d21f4f46c071.png"}
                      alt="Create Professional Invoices"
                      className="aspect-square md:aspect-auto"
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "auto",
                        borderRadius: "8px",
                        boxShadow:
                          "0 10px 30px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 2 - GST Compliant */}
              <ScrollAnimation>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{
                    gap: "32px",
                    alignItems: "center",
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div
                    className="text-center md:text-left"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* Title */}
                    <h3
                      className="text-[24px] md:text-[32px]"
                      style={{
                        color: "#2860CC",
                        lineHeight: "1.3",
                      }}
                    >
                      Collaborative workflows {" "}
                      <span style={{ color: "#1B3B6F" }}>
                        Built for Your Team
                      </span>
                    </h3>

                    {/* Description */}
                    <p
                      className="text-[16px] md:text-[16px]"
                      style={{
                        color: "#757D8E",
                        lineHeight: "1.6",
                      }}
                    >
                      Share access effortlessly, collaborate in real time, and keep your entire team aligned at every stage of the workflow—no delays, no confusion, just smooth, connected teamwork.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div
                    style={{
                      backgroundColor: "#F3F6FC",
                      borderRadius: "16px",
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageWithFallback
                      src={"https://user-gen-media-assets.s3.amazonaws.com/seedream_images/50e150e4-4e89-43e1-99d2-9b541b00bc39.png"}
                      alt="Create Professional Invoices"
                      className="aspect-square md:aspect-auto"
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "auto",
                        borderRadius: "8px",
                        boxShadow:
                          "0 10px 30px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 3 - Customizable Templates */}
              <ScrollAnimation>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{
                    gap: "32px",
                    alignItems: "center",
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div
                    className="text-center md:text-left"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* Title */}
                    <h3
                      className="text-[24px] md:text-[32px]"
                      style={{
                        color: "#1B3B6F",
                        lineHeight: "1.3",
                      }}
                    >
                      Manage All Your{" "}
                      <span style={{ color: "#2860CC" }}>
                        Invoices in one place
                      </span>
                    </h3>

                    {/* Description */}
                    <p
                      className="text-[16px] md:text-[16px]"
                      style={{
                        color: "#757D8E",
                        lineHeight: "1.6",
                      }}
                    >
                      Organize every invoice effortlessly and access all your records from one unified dashboard, making tracking, reviewing, and managing your billing smoother than ever.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div
                    style={{
                      backgroundColor: "#F3F6FC",
                      borderRadius: "16px",
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageWithFallback
                      src={"https://user-gen-media-assets.s3.amazonaws.com/seedream_images/e97d175a-303b-4fb2-a83f-efafc9c60e9c.png"}
                      alt="Create Professional Invoices"
                      className="aspect-square md:aspect-auto"
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "auto",
                        borderRadius: "8px",
                        boxShadow:
                          "0 10px 30px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 4 - Instant Sharing */}
              <ScrollAnimation>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{
                    gap: "32px",
                    alignItems: "center",
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div
                    className="text-center md:text-left"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* Title */}
                    <h3
                      className="text-[24px] md:text-[32px]"
                      style={{
                        color: "#1B3B6F",
                        lineHeight: "1.3",
                      }}
                    >
                      Access Your Invoices from{" "}
                      <span style={{ color: "#2860CC" }}>
                        Anywhere
                      </span>
                    </h3>

                    {/* Description */}
                    <p
                      className="text-[16px] md:text-[16px]"
                      style={{
                        color: "#757D8E",
                        lineHeight: "1.6",
                      }}
                    >
                      Work effortlessly across all your devices—whether you're at the office, relaxing at home, or managing tasks on the go.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div
                    style={{
                      backgroundColor: "#F3F6FC",
                      borderRadius: "16px",
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageWithFallback
                      src={"https://user-gen-media-assets.s3.amazonaws.com/seedream_images/e83ace79-4882-4f22-9d0c-b7626a79378b.png"}
                      alt="Instant Sharing"
                      className="aspect-square md:aspect-auto"
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "auto",
                        borderRadius: "12px",
                        boxShadow:
                          "0 10px 30px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 5 - Automatic Calculations */}
              <ScrollAnimation>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{
                    gap: "32px",
                    alignItems: "center",
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div
                    className="text-center md:text-left"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* Title */}
                    <h3
                      className="text-[24px] md:text-[32px]"
                      style={{
                        color: "#2860CC",
                        lineHeight: "1.3",
                      }}
                    >
                      Auto-Fill GSTIN Details{" "}
                      <span style={{ color: "#1B3B6F" }}>
                        Instantly
                      </span>
                    </h3>

                    {/* Description */}
                    <p
                      className="text-[16px] md:text-[16px]"
                      style={{
                        color: "#757D8E",
                        lineHeight: "1.6",
                      }}
                    >
                      Save time and reduce manual errors as your GSTIN information is fetched, verified, and filled in automatically the moment you enter the number.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div
                    style={{
                      backgroundColor: "#F3F6FC",
                      borderRadius: "16px",
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageWithFallback
                      src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/f8112339-f785-4b8d-a458-126d1a3b2ea6.png"
                      alt="Automatic Calculations"
                      className="aspect-square md:aspect-auto"
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "auto",
                        borderRadius: "12px",
                        boxShadow:
                          "0 10px 30px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 6 - Multiple Formats */}
              <ScrollAnimation>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{
                    gap: "32px",
                    alignItems: "center",
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div
                    className="text-center md:text-left"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* Title */}
                    <h3
                      className="text-[24px] md:text-[32px]"
                      style={{
                        color: "#2860CC",
                        lineHeight: "1.3",
                      }}
                    >
                      Send Invoices Instantly,{" "}
                      <span style={{ color: "#1B3B6F" }}>
                        anytime you need
                      </span>
                    </h3>

                    {/* Description */}
                    <p
                      className="text-[16px] md:text-[16px]"
                      style={{
                        color: "#757D8E",
                        lineHeight: "1.6",
                      }}
                    >
                      Send invoices instantly whenever you need them, with fast, reliable delivery that lets you bill clients on time and keep your workflow moving smoothly.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div
                    style={{
                      backgroundColor: "#F3F6FC",
                      borderRadius: "16px",
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageWithFallback
                      src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/17903a5a-f815-4d8f-bd54-92d4374f0bb0.png"
                      alt="Multiple Format Support"
                      className="aspect-square md:aspect-auto"
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "auto",
                        borderRadius: "12px",
                        boxShadow:
                          "0 10px 30px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>

              {/* Feature 7 - Track Payment Status */}
              <ScrollAnimation>
                <div
                  className="grid grid-cols-1 lg:grid-cols-2"
                  style={{
                    gap: "32px",
                    alignItems: "center",
                  }}
                >
                  {/* Left Side - Text Content */}
                  <div
                    className="text-center md:text-left"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {/* Title */}
                    <h3
                      className="text-[24px] md:text-[32px]"
                      style={{
                        color: "#2860CC",
                        lineHeight: "1.3",
                      }}
                    >
                      Strengthen{" "}
                      <span style={{ color: "#1B3B6F" }}>
                        your brand presence
                      </span>
                    </h3>

                    {/* Description */}
                    <p
                      className="text-[16px] md:text-[16px]"
                      style={{
                        color: "#757D8E",
                        lineHeight: "1.6",
                      }}
                    >
                      Choose from a variety of invoice templates to create bills that reflect your brand. Add your unique touch to leave a lasting impression on your clients.
                    </p>
                  </div>

                  {/* Right Side - Image */}
                  <div
                    style={{
                      backgroundColor: "#F3F6FC",
                      borderRadius: "16px",
                      padding: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ImageWithFallback
                      src="https://user-gen-media-assets.s3.amazonaws.com/gemini_images/926c8a39-7602-4643-8f36-9296723ae520.png"
                      alt="Track Payment Status"
                      className="aspect-square md:aspect-auto"
                      style={{
                        width: "100%",
                        maxWidth: "400px",
                        height: "auto",
                        borderRadius: "12px",
                        boxShadow:
                          "0 10px 30px rgba(0, 0, 0, 0.1)",
                      }}
                    />
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </ScrollAnimation>
      </section>

      <FAQGSTInvoicing />
      <CTAGSTInvoicing />
      </div>
    </>
  );
}