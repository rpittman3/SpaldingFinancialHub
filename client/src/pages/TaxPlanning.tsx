import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Calendar, Target, DollarSign, CheckCircle, BarChart3 } from "lucide-react";

export default function TaxPlanning() {
  const strategies = [
    "Income timing and deferral strategies",
    "Business entity structure optimization",
    "Retirement planning and contributions", 
    "Investment tax planning",
    "Estate and gift tax planning",
    "Charitable giving strategies",
    "Tax-advantaged business expenses",
    "Multi-year tax projections"
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: "Reduce Tax Liability",
      description: "Strategic planning can significantly reduce your overall tax burden through legal optimization techniques."
    },
    {
      icon: Calendar,
      title: "Year-Round Planning",
      description: "Continuous monitoring and planning throughout the year, not just during tax season."
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Tax strategies aligned with your personal and business financial objectives."
    },
    {
      icon: BarChart3,
      title: "Future Focused",
      description: "Multi-year planning to optimize your tax position for long-term financial success."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="tax-planning-title">
                Strategic Tax Planning Services
              </h1>
              <p className="text-xl mb-8 opacity-90" data-testid="tax-planning-description">
                We're proficient in tax regulations and know how to coordinate tax planning techniques that will reduce tax liabilities while keeping you compliant with current laws.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-start-planning">
                  Start Planning Today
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
                <TrendingUp className="w-32 h-32 text-primary-foreground opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Tax Planning */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Financial planning and analysis" 
                className="w-full rounded-lg shadow-lg"
                data-testid="tax-planning-image"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="what-is-title">
                What is Tax Planning?
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="what-is-description-1">
                Tax planning is the analysis of a financial situation or plan to ensure that all elements work together to allow you to pay the lowest taxes possible. Strategic tax planning considers the timing of income, size, timing of purchases, and planning for expenditures.
              </p>
              <p className="text-lg text-muted-foreground mb-8" data-testid="what-is-description-2">
                Unlike tax preparation, which is reactive, tax planning is proactive. It involves looking ahead and making financial decisions throughout the year that will minimize your tax liability when you file your return.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Proactive approach to tax management</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Year-round financial optimization</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Strategic decision making</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tax Planning Strategies */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="strategies-title">
              Our Tax Planning Strategies
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="strategies-description">
              We employ a comprehensive range of strategies tailored to your unique financial situation and goals.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="shadow-lg" data-testid="strategies-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-foreground mb-6">Key Planning Areas</h3>
                <ul className="space-y-3">
                  {strategies.map((strategy, index) => (
                    <li key={index} className="flex items-center" data-testid={`strategy-${index}`}>
                      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{strategy}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <div className="space-y-6">
              <Card className="shadow-lg" data-testid="timing-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Calendar className="w-8 h-8 text-primary mr-3" />
                    <h4 className="text-xl font-semibold text-foreground">Quarterly Reviews</h4>
                  </div>
                  <p className="text-muted-foreground">
                    Regular quarterly meetings to assess your tax position and make strategic adjustments throughout the year.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-lg" data-testid="projections-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <BarChart3 className="w-8 h-8 text-primary mr-3" />
                    <h4 className="text-xl font-semibold text-foreground">Tax Projections</h4>
                  </div>
                  <p className="text-muted-foreground">
                    Forward-looking analysis to estimate your tax liability and identify opportunities for optimization.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-lg" data-testid="compliance-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Target className="w-8 h-8 text-primary mr-3" />
                    <h4 className="text-xl font-semibold text-foreground">Compliance Assurance</h4>
                  </div>
                  <p className="text-muted-foreground">
                    All strategies are designed to keep you fully compliant with federal and state tax regulations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="benefits-title">
              Benefits of Professional Tax Planning
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="benefits-description">
              Strategic tax planning provides significant advantages for both individuals and businesses.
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

      {/* When to Start */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="when-to-start-title">
                When Should You Start Tax Planning?
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="when-to-start-description-1">
                The best time to start tax planning is now, regardless of the time of year. However, certain life events and business changes make tax planning particularly crucial:
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center" data-testid="trigger-1">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Starting a new business or changing business structure</span>
                </li>
                <li className="flex items-center" data-testid="trigger-2">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Significant changes in income</span>
                </li>
                <li className="flex items-center" data-testid="trigger-3">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Major life events (marriage, divorce, retirement)</span>
                </li>
                <li className="flex items-center" data-testid="trigger-4">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Investment portfolio changes</span>
                </li>
                <li className="flex items-center" data-testid="trigger-5">
                  <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                  <span className="text-muted-foreground">Real estate transactions</span>
                </li>
              </ul>
              <Button size="lg" data-testid="button-start-now">
                Start Planning Now
              </Button>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Business planning and strategy session" 
                className="w-full rounded-lg shadow-lg"
                data-testid="planning-timing-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Optimize Your Tax Strategy?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Let our experienced tax planning professionals help you minimize your tax liability and maximize your financial success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-schedule-consultation">
                Schedule Your Consultation
              </Button>
            </Link>
            <Button size="lg" variant="outline" data-testid="button-learn-more">
              Learn More About Our Process
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
