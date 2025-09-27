import { Link } from "wouter";

export default function AdminFooter() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Admin Info */}
          <div className="md:col-span-1">
            <h5 className="text-lg font-semibold text-accent mb-4" data-testid="admin-footer-title">
              Admin Dashboard
            </h5>
            <p className="text-muted-foreground text-sm mb-4" data-testid="admin-footer-description">
              Administrative panel for managing clients, deadlines, resources, and communications.
            </p>
          </div>
          
          {/* Quick Admin Links */}
          <div>
            <h6 className="font-semibold text-foreground mb-4" data-testid="admin-quicklinks-title">Quick Actions</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <span 
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer" 
                  onClick={() => {
                    const deadlinesTab = document.querySelector('[data-testid="tab-deadlines"]');
                    if (deadlinesTab) (deadlinesTab as HTMLElement).click();
                  }}
                  data-testid="admin-footer-deadlines"
                >
                  Manage Deadlines
                </span>
              </li>
              <li>
                <span 
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer" 
                  onClick={() => {
                    const clientsTab = document.querySelector('[data-testid="tab-clients"]');
                    if (clientsTab) (clientsTab as HTMLElement).click();
                  }}
                  data-testid="admin-footer-clients"
                >
                  Manage Clients
                </span>
              </li>
              <li>
                <span 
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer" 
                  onClick={() => {
                    const resourcesTab = document.querySelector('[data-testid="tab-resources"]');
                    if (resourcesTab) (resourcesTab as HTMLElement).click();
                  }}
                  data-testid="admin-footer-resources"
                >
                  Manage Resources
                </span>
              </li>
              <li>
                <span 
                  className="text-muted-foreground hover:text-primary transition-colors cursor-pointer" 
                  onClick={() => {
                    const messagesTab = document.querySelector('[data-testid="tab-messages"]');
                    if (messagesTab) (messagesTab as HTMLElement).click();
                  }}
                  data-testid="admin-footer-messages"
                >
                  View Messages
                </span>
              </li>
            </ul>
          </div>
          
          {/* System Info */}
          <div>
            <h6 className="font-semibold text-foreground mb-4" data-testid="admin-system-title">System</h6>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="admin-footer-back-to-site">
                    Back to Main Site
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/client-portal">
                  <a className="text-muted-foreground hover:text-primary transition-colors" data-testid="admin-footer-client-portal">
                    Client Portal
                  </a>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p data-testid="admin-footer-copyright">&copy; 2024 Spalding & Partners Financial Services, LLC - Admin Panel</p>
          <p className="mt-2 md:mt-0" data-testid="admin-footer-note">
            Administrative access only
          </p>
        </div>
      </div>
    </footer>
  );
}