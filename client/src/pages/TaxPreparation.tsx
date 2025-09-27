import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Calculator, CheckCircle, Clock, Shield, Users } from "lucide-react";

export default function TaxPreparation() {
  const features = [
    "Individual tax returns (1040)",
    "Business tax returns (1120, 1120S, 1065)",
    "Partnership and LLC returns",
    "Estate and trust returns",
    "Amended returns and prior year filings",
    "Multi-state tax return preparation",
    "Tax compliance review",
    "IRS and state audit support"
  ];

  const benefits = [
    {
      icon: Calculator,
      title: "Maximize Deductions",
      description: "Our expertise ensures you don't miss any eligible deductions, minimizing your tax liability."
    },
    {
      icon: Shield,
      title: "Accurate Filing",
      description: "Professional preparation reduces errors and the risk of audits or penalties."
    },
    {
      icon: Clock,
      title: "Save Time",
      description: "Focus on your business while we handle the complex tax preparation process."
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Access to experienced tax professionals for questions and ongoing support."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="tax-prep-title">
                Professional Tax Preparation Services
              </h1>
              <p className="text-xl mb-8 opacity-90" data-testid="tax-prep-description">
                Preparing your own tax return is not as easy as it sounds. While tax software can help, it will never replace the insight of a real tax professional with years of experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-get-started">
                  Get Started Today
                </Button>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" data-testid="button-contact">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                <FileText className="w-32 h-32 text-primary-foreground opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="what-we-offer-title">
                What We Offer
              </h2>
              <p className="text-lg text-muted-foreground mb-8" data-testid="what-we-offer-description">
                Our comprehensive tax preparation services cover all aspects of individual and business tax filing, ensuring compliance and maximizing your financial benefits.
              </p>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center" data-testid={`feature-${index}`}>
                    <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional tax preparation workspace" 
                className="w-full rounded-lg shadow-lg"
                data-testid="tax-prep-image"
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
              Why Choose Professional Tax Preparation?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="benefits-description">
              Professional tax preparation offers significant advantages over DIY software solutions.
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

      {/* Process */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="process-title">
              Our Tax Preparation Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="process-description">
              A streamlined, efficient process designed to make tax preparation as smooth as possible for our clients.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="process-step-1">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Initial Consultation</h3>
              <p className="text-muted-foreground">
                We review your financial situation and discuss your tax preparation needs and goals.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-2">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Document Collection</h3>
              <p className="text-muted-foreground">
                We gather all necessary tax documents and information through our secure client portal.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-3">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Professional Preparation</h3>
              <p className="text-muted-foreground">
                Our experts prepare your returns, review for accuracy, and file electronically for fastest processing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="pricing-title">
              Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="pricing-description">
              No surprises. Our fees are discussed upfront and based on the complexity of your tax situation.
            </p>
          </div>
          
          <Card className="shadow-lg" data-testid="pricing-card">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold text-foreground mb-4">Get Your Custom Quote</h3>
                <p className="text-muted-foreground mb-6">
                  Every tax situation is unique. Contact us for a personalized quote based on your specific needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" data-testid="button-free-consultation">
                    Free Consultation
                  </Button>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" data-testid="button-get-quote">
                      Get Quote
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="border-t pt-6">
                <p className="text-sm text-muted-foreground text-center">
                  <CheckCircle className="w-4 h-4 inline mr-2 text-primary" />
                  No hidden fees • Competitive rates • Quality guarantee
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Simplify Your Tax Preparation?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Let our experienced professionals handle your tax preparation while you focus on what matters most to you.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-get-started-final">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
