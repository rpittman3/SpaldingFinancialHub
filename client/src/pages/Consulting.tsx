import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Handshake, Lightbulb, CheckCircle, Target, TrendingUp, Users } from "lucide-react";

export default function Consulting() {
  const services = [
    "Business strategy development",
    "Part-time CFO services",
    "Financial process improvement",
    "Business valuation services",
    "Merger and acquisition support",
    "Succession planning",
    "New business formation guidance",
    "Performance optimization consulting"
  ];

  const benefits = [
    {
      icon: Lightbulb,
      title: "Expert Guidance",
      description: "Leverage decades of experience and industry knowledge to solve complex business challenges."
    },
    {
      icon: Target,
      title: "Customized Solutions",
      description: "Every business is unique. We develop strategies tailored specifically to your situation and goals."
    },
    {
      icon: TrendingUp,
      title: "Measurable Results",
      description: "Our consulting engagements focus on delivering tangible improvements to your bottom line."
    },
    {
      icon: Users,
      title: "Collaborative Approach",
      description: "We work closely with your team to ensure successful implementation of recommended strategies."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="consulting-title">
                Business Consulting Services
              </h1>
              <p className="text-xl mb-8 opacity-90" data-testid="consulting-description">
                No matter what your situation, we'll create a game plan to achieve the financial goals and objectives of your expanding business. Our expertise guides you through challenges and opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-get-started">
                  Start Your Project
                </Button>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" data-testid="button-contact">
                    Schedule Consultation
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                <Handshake className="w-32 h-32 text-primary-foreground opacity-80" />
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
                Strategic Business Consulting
              </h2>
              <p className="text-lg text-muted-foreground mb-8" data-testid="services-description">
                Our consulting services help businesses navigate complex financial and operational challenges. We provide strategic guidance, process improvements, and implementation support to drive sustainable growth.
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
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Business consulting meeting with strategy discussion" 
                className="w-full rounded-lg shadow-lg"
                data-testid="consulting-image"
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
              Why Choose Our Consulting Services?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="benefits-description">
              Our experienced consultants bring deep expertise and proven methodologies to help your business succeed.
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

      {/* CFO Services */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Executive financial planning and strategy session" 
                className="w-full rounded-lg shadow-lg"
                data-testid="cfo-services-image"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="cfo-services-title">
                Part-Time CFO Services
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="cfo-services-description-1">
                Get executive-level financial expertise without the full-time cost. Our part-time CFO services provide strategic financial leadership for growing businesses that need senior-level guidance.
              </p>
              <p className="text-lg text-muted-foreground mb-8" data-testid="cfo-services-description-2">
                We work with your management team to develop financial strategies, improve operations, and provide the financial oversight needed to scale your business successfully.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Strategic financial planning and analysis</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Board meeting participation and reporting</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Cash flow management and forecasting</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Capital raising and investor relations support</span>
                </div>
              </div>
              <Button size="lg" data-testid="button-cfo-services">
                Learn About CFO Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Process */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="process-title">
              Our Consulting Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="process-description">
              A proven methodology that ensures successful outcomes for every consulting engagement.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="process-step-1">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                1
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Discovery</h3>
              <p className="text-muted-foreground text-sm">
                We thoroughly understand your business, challenges, and objectives through detailed analysis.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-2">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                2
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Strategy</h3>
              <p className="text-muted-foreground text-sm">
                We develop customized strategies and recommendations based on your specific situation.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-3">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                3
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Implementation</h3>
              <p className="text-muted-foreground text-sm">
                We work with your team to implement solutions and ensure successful execution.
              </p>
            </div>
            
            <div className="text-center" data-testid="process-step-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-primary-foreground font-bold text-xl">
                4
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Results</h3>
              <p className="text-muted-foreground text-sm">
                We monitor progress and adjust strategies to ensure you achieve your desired outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Let our experienced consultants help you navigate challenges and unlock new opportunities for growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-start-project">
                Start Your Project
              </Button>
            </Link>
            <Button size="lg" variant="outline" data-testid="button-free-consultation">
              Free Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
