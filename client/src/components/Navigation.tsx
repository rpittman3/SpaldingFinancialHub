import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Mail, User } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  const NavLinks = ({ mobile = false, onClose = () => {} }) => (
    <div className={`${mobile ? "flex flex-col space-y-4" : "hidden lg:flex items-center space-x-8"}`}>
      <Link href="/">
        <a 
          className={`${isActive("/") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium`}
          onClick={onClose}
          data-testid="nav-home"
        >
          Home
        </a>
      </Link>
      <Link href="/services">
        <a 
          className={`${isActive("/services") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium`}
          onClick={onClose}
          data-testid="nav-services"
        >
          Services
        </a>
      </Link>
      <Link href="/about">
        <a 
          className={`${isActive("/about") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium`}
          onClick={onClose}
          data-testid="nav-about"
        >
          About Us
        </a>
      </Link>
      <Link href="/contact">
        <a 
          className={`${isActive("/contact") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium`}
          onClick={onClose}
          data-testid="nav-contact"
        >
          Contact
        </a>
      </Link>
      <Link href="/client-portal">
        <a 
          className={`${isActive("/client-portal") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium`}
          onClick={onClose}
          data-testid="nav-client-portal"
        >
          Client Portal
        </a>
      </Link>
      <Link href="/admin">
        <a 
          className={`${isActive("/admin") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium`}
          onClick={onClose}
          data-testid="nav-admin"
        >
          Admin
        </a>
      </Link>
    </div>
  );

  return (
    <header className="bg-card shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top contact bar */}
        <div className="flex justify-between items-center py-2 text-sm text-muted-foreground border-b border-border">
          <div className="flex items-center space-x-4">
            <span className="flex items-center" data-testid="header-phone">
              <Phone className="w-4 h-4 mr-2" />
              (860) 555-0123
            </span>
            <span className="flex items-center" data-testid="header-email">
              <Mail className="w-4 h-4 mr-2" />
              info@sp-financial.com
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/client-portal">
              <a className="hover:text-primary transition-colors flex items-center" data-testid="header-portal-link">
                <User className="w-4 h-4 mr-1" />
                Client Portal
              </a>
            </Link>
            <Button size="sm" className="text-sm" data-testid="button-consultation">
              Free Consultation
            </Button>
          </div>
        </div>
        
        {/* Main navigation */}
        <nav className="flex justify-between items-center py-4">
          <Link href="/">
            <a className="flex items-center" data-testid="logo-link">
              <h1 className="text-2xl font-bold text-primary">
                Spalding & Partners
                <span className="block text-sm font-normal text-muted-foreground">Financial Services, LLC</span>
              </h1>
            </a>
          </Link>
          
          <NavLinks />
          
          {/* Mobile menu button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-mobile-menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="mt-6">
                <NavLinks mobile onClose={() => setIsOpen(false)} />
              </nav>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </header>
  );
}
