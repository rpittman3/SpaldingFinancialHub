import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, TrendingUp, CheckCircle, Shield, Target, BarChart3 } from "lucide-react";

export default function FinancialManagement() {
  const services = [
    "Cash flow analysis and management",
    "Financial statement preparation and analysis",
    "Budget development and monitoring",
    "Key performance indicator (KPI) tracking",
    "Risk assessment and management",
    "Investment analysis and planning",
    "Cost reduction strategies",
    "Financial forecasting and projections"
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Improved Performance",
      description: "Make data-driven decisions that improve your business performance and profitability."
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Identify and mitigate financial risks before they impact your business operations."
    },
    {
      icon: Target,
      title: "Strategic Planning",
      description: "Develop and execute financial strategies that align with your business goals."
    },
    {
      icon: BarChart3,
      title: "Better Insights",
      description: "Gain deep insights into your financial performance with detailed analysis and reporting."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="financial-management-title">
                Strategic Financial Management
              </h1>
              <p className="text-xl mb-8 opacity-90" data-testid="financial-management-description">
                We work closely with our clients to implement financial, cash management and risk management strategies that work with your particular needs and help drive business success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-get-started">
                  Get Started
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
                <PieChart className="w-32 h-32 text-primary-foreground opacity-80" />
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
                Comprehensive Financial Management
              </h2>
              <p className="text-lg text-muted-foreground mb-8" data-testid="services-description">
                Our financial management services go beyond basic bookkeeping to provide strategic insights and guidance that help your business thrive. We analyze your financial data to identify opportunities and risks.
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
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Financial analysis and management dashboard" 
                className="w-full rounded-lg shadow-lg"
                data-testid="financial-management-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="benefits-title">
              Transform Your Financial Performance
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="benefits-description">
              Strategic financial management provides the insights and tools you need to optimize your business performance.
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

      {/* Cash Flow Management */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Cash flow analysis charts and graphs" 
                className="w-full rounded-lg shadow-lg"
                data-testid="cashflow-image"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="cashflow-title">
                Master Your Cash Flow
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="cashflow-description-1">
                Cash flow is the lifeblood of your business. Our cash flow management services help you understand your cash position, predict future needs, and optimize your working capital.
              </p>
              <p className="text-lg text-muted-foreground mb-8" data-testid="cashflow-description-2">
                We provide detailed cash flow analysis, forecasting, and recommendations to ensure you always have the liquidity needed to operate and grow your business.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Daily, weekly, and monthly cash flow monitoring</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">13-week rolling cash flow forecasts</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Working capital optimization strategies</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Credit facility planning and management</span>
                </div>
              </div>
              <Button size="lg" data-testid="button-cashflow-help">
                Improve Your Cash Flow
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Reporting */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="reporting-title">
              Comprehensive Financial Reporting
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="reporting-description">
              Get the financial insights you need with detailed reporting and analysis tailored to your business.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow" data-testid="reporting-card-1">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Monthly Financials</h3>
                <p className="text-muted-foreground mb-6">
                  Detailed monthly financial statements with variance analysis and key performance indicators.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Profit & Loss statements</li>
                  <li>• Balance sheets</li>
                  <li>• Cash flow statements</li>
                  <li>• KPI dashboards</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow" data-testid="reporting-card-2">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Budget Analysis</h3>
                <p className="text-muted-foreground mb-6">
                  Budget vs. actual analysis with variance explanations and recommendations for improvement.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Budget development</li>
                  <li>• Variance analysis</li>
                  <li>• Forecasting updates</li>
                  <li>• Performance metrics</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow" data-testid="reporting-card-3">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Strategic Insights</h3>
                <p className="text-muted-foreground mb-6">
                  Forward-looking analysis and strategic recommendations to guide business decisions.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Trend analysis</li>
                  <li>• Market comparisons</li>
                  <li>• Growth opportunities</li>
                  <li>• Risk assessments</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Let our financial management experts help you optimize your business performance and achieve your financial goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-start-today">
                Start Today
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
