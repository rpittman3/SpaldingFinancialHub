import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  FileText, 
  TrendingUp, 
  Calculator, 
  Users, 
  PieChart, 
  Handshake,
  User,
  Settings,
  CheckCircle
} from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: FileText,
      title: "Income Tax Preparation",
      description: "Preparing your own tax return is not as easy as it sounds. While tax software can help, it will never replace the insight of a real tax professional.",
      link: "/services/tax-preparation"
    },
    {
      icon: TrendingUp,
      title: "Tax Planning",
      description: "We're proficient in tax regulations and know how to coordinate tax planning techniques that will reduce tax liabilities.",
      link: "/services/tax-planning"
    },
    {
      icon: Calculator,
      title: "Accounting/Bookkeeping",
      description: "We can take over everything from payroll processing and accounts payable to credit card reconciliations, balance sheets, and much more.",
      link: "/services/accounting"
    },
    {
      icon: Users,
      title: "Payroll",
      description: "You can count on us to process your payroll accurately and always pay your employees on time.",
      link: "/services/payroll"
    },
    {
      icon: PieChart,
      title: "Financial Management",
      description: "We work closely with our clients to implement financial, cash management and risk management strategies that work with your particular needs.",
      link: "/services/financial-management"
    },
    {
      icon: Handshake,
      title: "Consulting Services",
      description: "No matter what your situation, we'll create a game plan to achieve the financial goals and objectives of your expanding business.",
      link: "/services/consulting"
    }
  ];

  const coreValues = [
    {
      title: "Discipline",
      description: "With over 30 years of experience in tax preparation and accounting services, Spalding & Partners Financial Services, LLC has fine-tuned and streamlined key accounting processes to deliver high quality service to both corporate and individual clients.",
      image: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      title: "Integrity",
      description: "At Spalding & Partners Financial Services, LLC, we understand how important financial privacy is to our clients. By maintaining a small staff and hiring from within, we ensure that your information is safeguarded by trustworthy and honest accountants.",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    },
    {
      title: "Commitment",
      description: "Client success is our main priority. Whether answering questions, offering guidance, or delivering financial services, we are dedicated to optimizing your financial success.",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-blue-600 to-blue-800 opacity-90"></div>
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.05"><circle cx="30" cy="30" r="1"/></g></svg>')`,
            backgroundSize: '60px 60px'
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
              Financial & Tax Advisors<br />
              <span className="text-accent">to Successful People</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90" data-testid="hero-description">
              Our knowledge of small business practice, tax law and economic impacts ensure that our clients receive the best service. By serving clients in key financial and accounting positions, we create value by increasing their cash flow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-consultation">
                Get Free Consultation
              </Button>
              <Link href="/services">
                <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" data-testid="button-services">
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="services-title">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="services-description">
              We offer a wide variety of services to meet your financial needs. From annual tax preparation to comprehensive business and individual financial management.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow" data-testid={`service-card-${index}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`service-title-${index}`}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6" data-testid={`service-description-${index}`}>
                    {service.description}
                  </p>
                  <Link href={service.link}>
                    <a className="text-primary font-medium hover:text-primary/80 transition-colors" data-testid={`service-link-${index}`}>
                      Learn More →
                    </a>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="values-title">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="values-description">
              Built on a foundation of professional excellence and client-focused service
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="text-center group" data-testid={`value-${index}`}>
                <img 
                  src={value.image} 
                  alt={`${value.title} representation`} 
                  className="w-full h-64 object-cover rounded-lg mb-6 group-hover:shadow-lg transition-shadow" 
                  data-testid={`value-image-${index}`}
                />
                <h3 className="text-2xl font-bold text-foreground mb-4" data-testid={`value-title-${index}`}>
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`value-description-${index}`}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Modern financial services office" 
                className="w-full rounded-lg shadow-lg" 
                data-testid="about-image"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="about-title">
                Over 18 Years of Excellence in Connecticut
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="about-description-1">
                Spalding & Partners Financial Services, LLC is a full service accounting firm located in Connecticut serving the area's accounting needs for over 18 years. We specialize in small business financial management, tax preparation and Chief Financial Officer consulting services.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="about-description-2">
                Our firm provides service in a timely, confidential and professional manner. We believe that financial empowerment through education is key to your success, whether you're an individual or a business owner.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/about">
                  <Button data-testid="button-learn-more">
                    Learn More About Us
                  </Button>
                </Link>
                <Button variant="outline" data-testid="button-schedule-consultation">
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Resources */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="resources-title">
              Client Resources & Management
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="resources-description">
              Streamlined tools for both clients and administrators to manage documents, deadlines, and financial resources
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Client Portal Features */}
            <Card className="shadow-lg" data-testid="client-portal-card">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground" data-testid="client-portal-title">Client Portal</h3>
                </div>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-center" data-testid="client-feature-1">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    Secure document upload and download
                  </li>
                  <li className="flex items-center" data-testid="client-feature-2">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    Real-time deadline tracking
                  </li>
                  <li className="flex items-center" data-testid="client-feature-3">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    Tax document organization
                  </li>
                  <li className="flex items-center" data-testid="client-feature-4">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    Direct communication with your accountant
                  </li>
                </ul>
                <Link href="/client-portal">
                  <Button className="mt-6 w-full" data-testid="button-client-portal">
                    Access Client Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Admin Dashboard Features */}
            <Card className="shadow-lg" data-testid="admin-dashboard-card">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                    <Settings className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground" data-testid="admin-dashboard-title">Admin Dashboard</h3>
                </div>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-center" data-testid="admin-feature-1">
                    <CheckCircle className="w-5 h-5 text-accent mr-3" />
                    Client deadline management system
                  </li>
                  <li className="flex items-center" data-testid="admin-feature-2">
                    <CheckCircle className="w-5 h-5 text-accent mr-3" />
                    Resource library organization
                  </li>
                  <li className="flex items-center" data-testid="admin-feature-3">
                    <CheckCircle className="w-5 h-5 text-accent mr-3" />
                    Document categorization tools
                  </li>
                  <li className="flex items-center" data-testid="admin-feature-4">
                    <CheckCircle className="w-5 h-5 text-accent mr-3" />
                    Calendar view with deadline tracking
                  </li>
                </ul>
                <Link href="/admin">
                  <Button className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-admin-login">
                    Admin Login
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Let's Discuss Your Next Business Venture
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Ready to take control of your financial future? Contact us today for a free consultation.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-contact-us">
              Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
