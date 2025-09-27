import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Award, Users, Clock } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  const values = [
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

  const achievements = [
    {
      icon: Clock,
      title: "18+ Years in Connecticut",
      description: "Serving the Connecticut business community with reliable financial services since our founding."
    },
    {
      icon: Users,
      title: "Hundreds of Clients Served",
      description: "From small startups to established businesses, we've helped clients across various industries."
    },
    {
      icon: Award,
      title: "Professional Excellence",
      description: "Committed to maintaining the highest standards of professional competence and ethics."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-title">
              About Spalding & Partners
            </h1>
            <p className="text-xl max-w-3xl mx-auto opacity-90" data-testid="about-subtitle">
              Financial & Tax Advisors to Successful People. Built on a foundation of discipline, integrity, and unwavering commitment to client success.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="overview-title">
                Over 18 Years of Excellence in Connecticut
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="overview-description-1">
                Spalding & Partners Financial Services, LLC is a full service accounting firm located in Connecticut serving the area's accounting needs for over 18 years. We specialize in small business financial management, tax preparation and Chief Financial Officer consulting services.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed" data-testid="overview-description-2">
                Our firm provides service in a timely, confidential and professional manner. We believe that financial empowerment through education is key to your success, whether you're an individual or a business owner.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed" data-testid="overview-description-3">
                Our knowledge of small business practice, tax law and economic impacts ensure that our clients receive the best service. By serving clients in key financial and accounting positions, we create value by increasing their cash flow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" data-testid="button-contact-us">
                    Contact Us Today
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" data-testid="button-our-services">
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Modern financial services office with professional accountants at work" 
                className="w-full rounded-lg shadow-lg"
                data-testid="overview-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="values-title">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="values-description">
              These fundamental principles guide everything we do and ensure we deliver exceptional service to every client.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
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

      {/* Achievements */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="achievements-title">
              Our Track Record
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="achievements-description">
              A proven history of delivering exceptional financial services and building lasting client relationships.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow" data-testid={`achievement-card-${index}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <achievement.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4" data-testid={`achievement-title-${index}`}>
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`achievement-description-${index}`}>
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Financial consultation and planning session" 
                className="w-full rounded-lg shadow-lg"
                data-testid="approach-image"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6" data-testid="approach-title">
                Our Client-Focused Approach
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="approach-description-1">
                We believe that every client deserves personalized attention and customized solutions. Our approach is built on understanding your unique situation and developing strategies that align with your specific goals.
              </p>
              <p className="text-lg text-muted-foreground mb-8" data-testid="approach-description-2">
                By maintaining a small, dedicated team, we ensure that you receive the personal attention you deserve while benefiting from our collective expertise and experience.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Personalized service tailored to your needs</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Proactive communication and regular updates</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Educational approach to financial empowerment</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Long-term relationship building</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="cta-title">
            Ready to Experience the Difference?
          </h2>
          <p className="text-lg text-muted-foreground mb-8" data-testid="cta-description">
            Discover how our commitment to discipline, integrity, and client success can benefit your business. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-get-started">
                Get Started Today
              </Button>
            </Link>
            <Button size="lg" variant="outline" data-testid="button-schedule-consultation">
              Schedule Free Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
