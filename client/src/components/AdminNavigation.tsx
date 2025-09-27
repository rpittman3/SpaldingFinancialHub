import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, FileText, Users, Calendar, Mail } from "lucide-react";

export default function AdminNavigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/admin" && location === "/admin") return true;
    if (path !== "/admin" && location.startsWith(path)) return true;
    return false;
  };

  const AdminNavLinks = ({ mobile = false, onClose = () => {} }) => (
    <div className={`${mobile ? "flex flex-col space-y-4" : "hidden lg:flex items-center space-x-8"}`}>
      <Link href="/admin">
        <a 
          className={`${isActive("/admin") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium`}
          onClick={onClose}
          data-testid="nav-dashboard"
        >
          Dashboard
        </a>
      </Link>
      <span 
        className={`${location.includes("deadlines") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium cursor-pointer`}
        onClick={() => {
          // Scroll to deadlines tab
          const deadlinesTab = document.querySelector('[data-testid="tab-deadlines"]');
          if (deadlinesTab) {
            (deadlinesTab as HTMLElement).click();
          }
          onClose();
        }}
        data-testid="nav-deadlines"
      >
        Deadlines
      </span>
      <span 
        className={`${location.includes("clients") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium cursor-pointer`}
        onClick={() => {
          // Scroll to clients tab
          const clientsTab = document.querySelector('[data-testid="tab-clients"]');
          if (clientsTab) {
            (clientsTab as HTMLElement).click();
          }
          onClose();
        }}
        data-testid="nav-clients"
      >
        Clients
      </span>
      <span 
        className={`${location.includes("resources") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium cursor-pointer`}
        onClick={() => {
          // Scroll to resources tab
          const resourcesTab = document.querySelector('[data-testid="tab-resources"]');
          if (resourcesTab) {
            (resourcesTab as HTMLElement).click();
          }
          onClose();
        }}
        data-testid="nav-resources"
      >
        Resources
      </span>
      <span 
        className={`${location.includes("contacts") ? "text-primary" : "text-foreground"} hover:text-primary transition-colors font-medium cursor-pointer`}
        onClick={() => {
          // Scroll to contacts tab
          const contactsTab = document.querySelector('[data-testid="tab-contacts"]');
          if (contactsTab) {
            (contactsTab as HTMLElement).click();
          }
          onClose();
        }}
        data-testid="nav-contacts"
      >
        Messages
      </span>
    </div>
  );

  return (
    <header className="bg-card shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin header bar */}
        <div className="flex justify-between items-center py-2 text-sm text-muted-foreground border-b border-border">
          <div className="flex items-center space-x-4">
            <span className="flex items-center font-medium text-accent" data-testid="admin-badge">
              Admin Panel
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/">
              <a className="hover:text-primary transition-colors flex items-center" data-testid="back-to-site">
                <LogOut className="w-4 h-4 mr-1" />
                Back to Site
              </a>
            </Link>
          </div>
        </div>
        
        {/* Main navigation */}
        <nav className="flex justify-between items-center py-4">
          <Link href="/admin">
            <a className="flex items-center" data-testid="admin-logo">
              <h1 className="text-2xl font-bold text-accent">
                Admin Dashboard
                <span className="block text-sm font-normal text-muted-foreground">Spalding & Partners Financial Services</span>
              </h1>
            </a>
          </Link>
          
          <AdminNavLinks />
          
          {/* Mobile menu button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-mobile-menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="mt-6">
                <AdminNavLinks mobile onClose={() => setIsOpen(false)} />
              </nav>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </header>
  );
}