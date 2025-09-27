import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, FileText, CheckCircle, BarChart3, Clock, Zap } from "lucide-react";

export default function Accounting() {
  const services = [
    "Monthly financial statements",
    "Accounts payable and receivable management", 
    "Bank and credit card reconciliations",
    "General ledger maintenance",
    "Cash flow management",
    "Financial reporting and analysis",
    "QuickBooks setup and training",
    "Year-end preparation and support"
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Save Time",
      description: "Focus on growing your business while we handle your books and financial records."
    },
    {
      icon: BarChart3,
      title: "Better Insights",
      description: "Regular financial reports give you clear visibility into your business performance."
    },
    {
      icon: CheckCircle,
      title: "Accuracy",
      description: "Professional bookkeeping ensures your records are accurate and up-to-date."
    },
    {
      icon: Zap,
      title: "Efficiency",
      description: "Streamlined processes and automation to maximize efficiency and minimize costs."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="accounting-title">
                Professional Accounting & Bookkeeping Services
              </h1>
              <p className="text-xl mb-8 opacity-90" data-testid="accounting-description">
                We can take over everything from payroll processing and accounts payable to credit card reconciliations, balance sheets, and much more. Let us handle your books so you can focus on your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-get-started">
                  Get Started
                </Button>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" data-testid="button-contact">
                    Request Quote
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                <Calculator className="w-32 h-32 text-primary-foreground opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="services-overview-title">
                Complete Accounting Solutions
              </h2>
              <p className="text-lg text-muted-foreground mb-8" data-testid="services-overview-description">
                Our comprehensive accounting and bookkeeping services are designed to keep your financial records accurate, organized, and compliant. We handle the details so you can focus on what you do best.
              </p>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index} className="flex items-center" data-testid={`service-${index}`}>
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional accounting workspace with computer and financial documents" 
                className="w-full rounded-lg shadow-lg"
                data-testid="accounting-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Professional Bookkeeping */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="why-professional-title">
              Why Professional Bookkeeping Matters
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="why-professional-description">
              Professional bookkeeping is essential for business success, providing accuracy, compliance, and valuable insights.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow" data-testid={`benefit-card-${index}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3" data-testid={`benefit-title-${index}`}>
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid={`benefit-description-${index}`}>
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="packages-title">
              Flexible Service Packages
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="packages-description">
              Choose the level of support that's right for your business, from basic bookkeeping to full accounting services.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow" data-testid="package-basic">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4">Basic Bookkeeping</h3>
                <p className="text-muted-foreground mb-6">
                  Essential bookkeeping services for small businesses and startups.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Monthly transaction recording
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Bank reconciliations
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Basic financial reports
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    QuickBooks maintenance
                  </li>
                </ul>
                <Button variant="outline" className="w-full" data-testid="button-basic-package">
                  Learn More
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow border-primary" data-testid="package-standard">
              <CardContent className="p-8">
                <div className="text-center mb-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Full Accounting</h3>
                <p className="text-muted-foreground mb-6">
                  Comprehensive accounting services for growing businesses.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Everything in Basic, plus:
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Accounts payable/receivable
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Financial statement preparation
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Monthly financial analysis
                  </li>
                </ul>
                <Button className="w-full" data-testid="button-standard-package">
                  Get Started
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow" data-testid="package-premium">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4">CFO Services</h3>
                <p className="text-muted-foreground mb-6">
                  Strategic financial management for established businesses.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Everything in Full Accounting, plus:
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Strategic financial planning
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Budget development
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Executive reporting
                  </li>
                </ul>
                <Button variant="outline" className="w-full" data-testid="button-premium-package">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* QuickBooks Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="QuickBooks software on computer screen" 
                className="w-full rounded-lg shadow-lg"
                data-testid="quickbooks-image"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="quickbooks-title">
                QuickBooks Expertise
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="quickbooks-description-1">
                As QuickBooks ProAdvisors, we can help you get the most out of this powerful accounting software. Whether you're just starting out or need to optimize your existing setup, we're here to help.
              </p>
              <p className="text-lg text-muted-foreground mb-8" data-testid="quickbooks-description-2">
                Our QuickBooks services include initial setup, data migration, customization, training, and ongoing support to ensure you're using the software efficiently.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Complete QuickBooks setup and configuration</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Data import and migration from existing systems</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Custom reporting and dashboard setup</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Staff training and ongoing support</span>
                </div>
              </div>
              <Button size="lg" data-testid="button-quickbooks-help">
                Get QuickBooks Help
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Streamline Your Accounting?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Let us handle your books so you can focus on growing your business. Contact us today to discuss your accounting needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-get-quote">
                Get a Free Quote
              </Button>
            </Link>
            <Button size="lg" variant="outline" data-testid="button-schedule-consultation">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
