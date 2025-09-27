import { Link } from "wouter";
import { Facebook, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <h5 className="text-lg font-semibold text-foreground mb-4" data-testid="footer-company-name">
              Spalding & Partners<br />
              <span className="text-sm font-normal text-muted-foreground">Financial Services, LLC</span>
            </h5>
            <p className="text-muted-foreground text-sm mb-4" data-testid="footer-company-description">
              Financial & Tax Advisors to Successful People. Serving Connecticut for over 18 years.
            </p>
            <div className="flex space-x-3">
              <a 
                href="#" 
                className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="footer-facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="footer-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="footer-twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          {/* Services Links */}
          <div>
            <h6 className="font-semibold text-foreground mb-4" data-testid="footer-services-title">Services</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/tax-preparation">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-tax-preparation">
                    Tax Preparation
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/tax-planning">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-tax-planning">
                    Tax Planning
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/accounting">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-accounting">
                    Accounting/Bookkeeping
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/payroll">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-payroll">
                    Payroll
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/financial-management">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-financial-management">
                    Financial Management
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services/consulting">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-consulting">
                    Consulting
                  </a>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Quick Links */}
          <div>
            <h6 className="font-semibold text-foreground mb-4" data-testid="footer-quicklinks-title">Quick Links</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-about">
                    About Us
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/client-portal">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-client-portal">
                    Client Portal
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-contact">
                    Contact
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/admin">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-admin">
                    Admin Dashboard
                  </a>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h6 className="font-semibold text-foreground mb-4" data-testid="footer-contact-title">Contact</h6>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p data-testid="footer-address">
                452 Jackson Street<br />
                Willimantic, CT 06226
              </p>
              <p data-testid="footer-phone">Phone: (860) 456-1661</p>
              <p data-testid="footer-email">Email: info@sp-financial.com</p>
              <p data-testid="footer-hours">Mon-Fri: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p data-testid="footer-copyright">&copy; 2024 Spalding & Partners Financial Services, LLC. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors" data-testid="footer-privacy">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors" data-testid="footer-terms">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors" data-testid="footer-disclaimer">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
