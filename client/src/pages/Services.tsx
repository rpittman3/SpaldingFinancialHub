import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  TrendingUp, 
  Calculator, 
  Users, 
  PieChart, 
  Handshake 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: FileText,
      title: "Income Tax Preparation",
      description: "Professional tax preparation services for individuals and businesses. Our experienced team ensures accuracy and maximizes your deductions while staying compliant with current tax laws.",
      features: [
        "Individual tax returns",
        "Business tax returns", 
        "Tax compliance review",
        "Deduction optimization",
        "Audit support"
      ],
      link: "/services/tax-preparation"
    },
    {
      icon: TrendingUp,
      title: "Tax Planning",
      description: "Strategic tax planning to minimize your tax liability and optimize your financial position. We help you make informed decisions throughout the year.",
      features: [
        "Year-round tax strategy",
        "Quarterly tax planning",
        "Entity structure optimization",
        "Investment tax planning",
        "Retirement planning"
      ],
      link: "/services/tax-planning"
    },
    {
      icon: Calculator,
      title: "Accounting/Bookkeeping",
      description: "Complete accounting and bookkeeping services to keep your financial records accurate and up-to-date. Focus on your business while we handle the numbers.",
      features: [
        "Monthly financial statements",
        "Accounts payable/receivable",
        "Bank reconciliations",
        "Financial reporting",
        "QuickBooks setup & training"
      ],
      link: "/services/accounting"
    },
    {
      icon: Users,
      title: "Payroll Services",
      description: "Comprehensive payroll processing to ensure your employees are paid accurately and on time, with full compliance to federal and state regulations.",
      features: [
        "Payroll processing",
        "Tax withholding & filing",
        "Direct deposit setup",
        "Employee onboarding",
        "Compliance management"
      ],
      link: "/services/payroll"
    },
    {
      icon: PieChart,
      title: "Financial Management",
      description: "Strategic financial management services to help your business grow and prosper. We provide insights and guidance for better financial decisions.",
      features: [
        "Cash flow management",
        "Financial analysis",
        "Budget preparation",
        "Risk management",
        "Performance metrics"
      ],
      link: "/services/financial-management"
    },
    {
      icon: Handshake,
      title: "Consulting Services",
      description: "Expert business consulting to help you navigate challenges and identify opportunities for growth and success in your industry.",
      features: [
        "Business strategy",
        "CFO services",
        "Process improvement",
        "Financial forecasting",
        "Business valuations"
      ],
      link: "/services/consulting"
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="services-hero-title">
              Professional Financial Services
            </h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90" data-testid="services-hero-description">
              Comprehensive accounting, tax, and financial management services tailored to meet your unique needs. With over 18 years of experience, we provide the expertise you can trust.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow" data-testid={`service-detail-card-${index}`}>
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-semibold text-foreground mb-4" data-testid={`service-detail-title-${index}`}>
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground mb-6" data-testid={`service-detail-description-${index}`}>
                        {service.description}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-muted-foreground" data-testid={`service-feature-${index}-${featureIndex}`}>
                            <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Link href={service.link}>
                        <Button variant="outline" className="w-full" data-testid={`service-detail-button-${index}`}>
                          Learn More About {service.title}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="why-choose-title">
              Why Choose Spalding & Partners?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="why-choose-description">
              Our commitment to excellence and client success sets us apart in the financial services industry.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="benefit-1">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">18+ Years Experience</h3>
              <p className="text-muted-foreground">
                Decades of experience in Connecticut's financial landscape with a proven track record of client success.
              </p>
            </div>
            
            <div className="text-center" data-testid="benefit-2">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Personalized Service</h3>
              <p className="text-muted-foreground">
                Small firm attention with big firm capabilities. We know our clients personally and understand their unique needs.
              </p>
            </div>
            
            <div className="text-center" data-testid="benefit-3">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Proactive Approach</h3>
              <p className="text-muted-foreground">
                We don't just prepare your taxes – we help you plan for the future and optimize your financial strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="services-cta-title">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="services-cta-description">
            Contact us today to discuss your financial needs and discover how we can help your business succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-contact-services">
                Contact Us Today
              </Button>
            </Link>
            <Button size="lg" variant="outline" data-testid="button-consultation-services">
              Schedule Free Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
