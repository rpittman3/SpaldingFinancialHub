import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import TaxPreparation from "@/pages/TaxPreparation";
import TaxPlanning from "@/pages/TaxPlanning";
import Accounting from "@/pages/Accounting";
import Payroll from "@/pages/Payroll";
import FinancialManagement from "@/pages/FinancialManagement";
import Consulting from "@/pages/Consulting";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import AdminDashboard from "@/pages/AdminDashboard";
import ClientPortal from "@/pages/ClientPortal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AdminNavigation from "@/components/AdminNavigation";
import AdminFooter from "@/components/AdminFooter";
import { ScrollToTop } from "@/components/ScrollToTop";
import { useLocation } from "wouter";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/services/tax-preparation" component={TaxPreparation} />
      <Route path="/services/tax-planning" component={TaxPlanning} />
      <Route path="/services/accounting" component={Accounting} />
      <Route path="/services/payroll" component={Payroll} />
      <Route path="/services/financial-management" component={FinancialManagement} />
      <Route path="/services/consulting" component={Consulting} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/client-portal" component={ClientPortal} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const isAdminRoute = location.startsWith("/admin");
  
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          {isAdminRoute ? <AdminNavigation /> : <Navigation />}
          <main className="flex-grow">
            <Router />
          </main>
          {isAdminRoute ? <AdminFooter /> : <Footer />}
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
