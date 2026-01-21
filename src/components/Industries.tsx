import { ScrollAnimation } from './ScrollAnimation';
import { User, Gem, Hotel, Store, Armchair, Pencil, Car, Building2, Stethoscope, GraduationCap, Palette, Factory, Wrench, Package2, ShoppingCart, Utensils, Shirt, Home, Flower2, Monitor, Truck, Briefcase, Receipt, Users, Book } from 'lucide-react';

export function Industries() {
  const industries = [
    { name: 'Freelancers', icon: User, description: 'Perfect for independent professionals' },
    { name: 'Jewellers', icon: Gem, description: 'Tailored billing for jewelry businesses' },
    { name: 'Hotel & Restaurants', icon: Hotel, description: 'Complete hospitality management' },
    { name: 'Retail', icon: Store, description: 'Smart solutions for retail stores' },
    { name: 'Furniture', icon: Armchair, description: 'Streamlined billing for furniture businesses' },
    { name: 'Stationary', icon: Pencil, description: 'Efficient invoicing for stationery stores' },
    { name: 'Automobile', icon: Car, description: 'Comprehensive solutions for auto dealers' },
    { name: 'Real Estate', icon: Building2, description: 'Property management & invoicing' },
    { name: 'Healthcare', icon: Stethoscope, description: 'Medical billing made simple' },
    { name: 'Education', icon: GraduationCap, description: 'Fee management for institutions' },
    { name: 'Interior Design', icon: Palette, description: 'Project billing for designers' },
    { name: 'Manufacturing', icon: Factory, description: 'Industrial invoicing solutions' },
    { name: 'Construction', icon: Wrench, description: 'Contractor billing & estimates' },
    { name: 'Wholesale', icon: Package2, description: 'Bulk order management' },
    { name: 'E-commerce', icon: ShoppingCart, description: 'Online business solutions' },
    { name: 'Catering', icon: Utensils, description: 'Event billing & management' },
    { name: 'Fashion & Apparel', icon: Shirt, description: 'Garment business invoicing' },
    { name: 'Home Services', icon: Home, description: 'Service provider billing' },
    { name: 'Agriculture', icon: Flower2, description: 'Farm & agri-business solutions' },
    { name: 'IT Services', icon: Monitor, description: 'Tech service invoicing' },
    { name: 'Logistics', icon: Truck, description: 'Transport & delivery billing' },
    { name: 'Consulting', icon: Briefcase, description: 'Professional service billing' },
    { name: 'Accounting', icon: Receipt, description: 'Financial service management' },
    { name: 'Event Management', icon: Users, description: 'Event planning & billing' },
    { name: 'Publishing', icon: Book, description: 'Content & media invoicing' },
  ];

  return (
    <section className="py-6 px-6 py-[96px] px-[24px]">
      <ScrollAnimation>
        <div className="max-w-[1120px] mx-auto">
          {/* Tag and Heading */}
          <div className="flex flex-col items-center mb-12">
            <div 
              style={{
                backgroundColor: '#F2F6FC',
                border: '1px solid #D6E2F5',
                borderRadius: '6px',
                paddingLeft: '12px',
                paddingRight: '12px',
                paddingTop: '6px',
                paddingBottom: '6px',
                fontSize: '14px',
                fontWeight: 300,
                color: '#2860CC',
                marginBottom: '24px',
                width: 'fit-content'
              }}
            >
              Industries
            </div>
            <div className="flex flex-col items-center gap-1">
              <h2 
                className="text-[28px] md:text-[42px] leading-[32px] md:leading-[50.4px]"
                style={{
                  fontWeight: 600,
                  color: '#132E62',
                  textAlign: 'center'
                }}
              >
                Built for Every Business
              </h2>
              <p 
                className="text-[16px] md:text-[18px] leading-[24px] md:leading-[28.8px]"
                style={{
                  fontWeight: 400,
                  color: '#5A6B87',
                  maxWidth: '800px',
                  textAlign: 'center'
                }}
              >
                From freelancers to large enterprises, our platform adapts to your industry's unique needs with specialized features and workflows.
              </p>
            </div>
          </div>

          {/* Industries Grid */}
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <div
                  key={index}
                  className="group hover:shadow-sm transition-shadow"
                  style={{
                    // backgroundColor: '#FFFFFF',
                    // border: '1px solid #E5E9F2',
                    // borderRadius: '12px',
                    // padding: '24px',
                    // transition: 'all 0.3s ease',
                    // cursor: 'pointer'
                    paddingTop: '12px',
                    paddingBottom: '24px',
                    paddingLeft: '12px',
                    paddingRight: '12px',
                    borderRadius: '16px',
                    height: '100%',
                    transition: 'all 0.3s ease',
                    border: '1px solid #EEF4FB',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#EEF4FB';
                    // e.currentTarget.style.boxShadow = '0 8px 24px rgba(40, 96, 204, 0.12)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#EEF4FB';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div className="flex flex-col gap-3">
                    <div 
                      className="w-12 h-12 flex items-center justify-center"
                      style={{
                        backgroundColor: '#F2F6FC',
                        borderRadius: '10px',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <Icon 
                        size={24} 
                        style={{ color: '#2860CC' }}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 
                        style={{
                          fontSize: '18px',
                          fontWeight: 600,
                          color: '#132E62'
                        }}
                      >
                        {industry.name}
                      </h3>
                      <p 
                        style={{
                          fontSize: '14px',
                          fontWeight: 400,
                          lineHeight: '1.5',
                          color: '#6F80A1'
                        }}
                      >
                        {industry.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollAnimation>
    </section>
  );
}