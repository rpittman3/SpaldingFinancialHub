import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock, CheckCircle, Shield, DollarSign, FileText } from "lucide-react";

export default function Payroll() {
  const services = [
    "Complete payroll processing",
    "Federal and state tax withholding",
    "Direct deposit setup and management",
    "Employee onboarding and setup",
    "Quarterly and annual tax filings",
    "Workers' compensation reporting",
    "New hire reporting",
    "Year-end W-2 preparation and distribution"
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Save Time",
      description: "Eliminate hours of manual payroll calculations and focus on growing your business."
    },
    {
      icon: Shield,
      title: "Stay Compliant",
      description: "We handle all federal and state compliance requirements to keep you protected."
    },
    {
      icon: DollarSign,
      title: "Cost Effective",
      description: "Professional payroll services often cost less than doing it yourself when you factor in time and errors."
    },
    {
      icon: CheckCircle,
      title: "Accuracy Guaranteed",
      description: "Professional processing ensures accurate calculations and timely payments every time."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="payroll-title">
                Professional Payroll Services
              </h1>
              <p className="text-xl mb-8 opacity-90" data-testid="payroll-description">
                You can count on us to process your payroll accurately and always pay your employees on time. We handle all the details so you can focus on running your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-get-started">
                  Get Started Today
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
                <Users className="w-32 h-32 text-primary-foreground opacity-80" />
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
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="services-title">
                Complete Payroll Solutions
              </h2>
              <p className="text-lg text-muted-foreground mb-8" data-testid="services-description">
                Our comprehensive payroll services handle every aspect of paying your employees, from initial setup to year-end reporting. We ensure accuracy, compliance, and timely processing every pay period.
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
                src="https://images.unsplash.com/photo-1554224154-22dec7ec8818?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional payroll processing workspace" 
                className="w-full rounded-lg shadow-lg"
                data-testid="payroll-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="benefits-title">
              Why Choose Professional Payroll Services?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="benefits-description">
              Professional payroll processing offers significant advantages for businesses of all sizes.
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

      {/* Compliance Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Tax compliance and reporting documents" 
                className="w-full rounded-lg shadow-lg"
                data-testid="compliance-image"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="compliance-title">
                Stay Compliant with Confidence
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="compliance-description-1">
                Payroll compliance is complex and constantly changing. Our team stays up-to-date on all federal and state requirements, ensuring your business remains compliant with employment tax laws.
              </p>
              <p className="text-lg text-muted-foreground mb-8" data-testid="compliance-description-2">
                We handle all required filings, from quarterly tax deposits to annual forms, giving you peace of mind that everything is handled correctly and on time.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Federal and state tax compliance</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Quarterly tax filings and payments</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">New hire reporting</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Workers' compensation reporting</span>
                </div>
              </div>
              <Button size="lg" data-testid="button-learn-compliance">
                Learn More About Compliance
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="process-title">
              Our Payroll Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="process-description">
              A streamlined, reliable process that ensures your employees are paid accurately and on time, every time.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="process-step-1">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                1
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Setup & Onboarding</h3>
              <p className="text-muted-foreground text-sm">
                We configure your payroll system and set up all employee information securely.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-2">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                2
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Data Collection</h3>
              <p className="text-muted-foreground text-sm">
                You submit hours worked and any changes through our secure portal.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-3">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                3
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Processing</h3>
              <p className="text-muted-foreground text-sm">
                We calculate pay, deductions, and taxes, then process direct deposits.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                4
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Reporting</h3>
              <p className="text-muted-foreground text-sm">
                You receive detailed reports and we handle all tax filings automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Simplify Your Payroll?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Let us handle your payroll so you can focus on what you do best. Contact us today to get started.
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
