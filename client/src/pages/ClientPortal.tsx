import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, FileText, Clock, Download, Upload, Bell } from "lucide-react";
import { format } from "date-fns";
import type { Deadline, Resource } from "@shared/schema";

export default function ClientPortal() {
  const [clientEmail, setClientEmail] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Fetch real data from API - always call hooks before any conditional returns
  const { data: deadlines = [], isLoading: deadlinesLoading } = useQuery({
    queryKey: ["/api/deadlines"],
    enabled: isAuthenticated,
  });

  const { data: apiResources = [], isLoading: resourcesLoading } = useQuery({
    queryKey: ["/api/resources"],
    queryFn: async () => {
      const response = await fetch("/api/resources?public=true");
      if (!response.ok) return [];
      return response.json();
    },
    enabled: isAuthenticated,
  });

  const { toast } = useToast();

  // Secure download mutation
  const downloadMutation = useMutation({
    mutationFn: async (resourceId: string) => {
      const response = await fetch(`/api/resources/${resourceId}/download`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Download failed");
      }
      return response.blob();
    },
    onSuccess: (blob, resourceId) => {
      // Find the resource to get its title for filename
      const resource = apiResources.find(r => r.id === resourceId);
      const filename = resource?.title || `resource-${resourceId}`;
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast({
        title: "Download Complete",
        description: "File has been downloaded successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Download Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Mock authentication for demo purposes
  const handleLogin = () => {
    if (clientEmail) {
      setIsAuthenticated(true);
    }
  };

  // For demo, we'll show a login form first
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader>
            <CardTitle className="text-center" data-testid="portal-login-title">Client Portal Login</CardTitle>
            <p className="text-center text-muted-foreground" data-testid="portal-login-description">
              Enter your email address to access your client dashboard
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="your.email@example.com"
                data-testid="input-client-email"
              />
            </div>
            <Button onClick={handleLogin} className="w-full" data-testid="button-login">
              Access Portal
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              For demo purposes, enter any email address to continue
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Demo message for when no real resources are available  
  const mockResources: Resource[] = [];

  const handleDownload = (resourceId: string) => {
    downloadMutation.mutate(resourceId);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold" data-testid="portal-welcome-title">
                Welcome to Your Client Portal
              </h1>
              <p className="text-primary-foreground/80" data-testid="portal-client-email">
                {clientEmail}
              </p>
            </div>
            <Button variant="secondary" onClick={() => setIsAuthenticated(false)} data-testid="button-logout">
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card data-testid="stats-active-tasks">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Tasks</p>
                  <p className="text-2xl font-bold">{deadlinesLoading ? "--" : deadlines.filter(d => !d.completed).length}</p>
                </div>
                <Clock className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stats-upcoming">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Upcoming Deadlines</p>
                  <p className="text-2xl font-bold">
                    {deadlinesLoading ? "--" : deadlines.filter(d => !d.completed && new Date(d.dueDate) > new Date()).length}
                  </p>
                </div>
                <Bell className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stats-resources">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Available Resources</p>
                  <p className="text-2xl font-bold">{apiResources.length}</p>
                </div>
                <FileText className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="deadlines" className="space-y-6">
          <TabsList>
            <TabsTrigger value="deadlines" data-testid="tab-deadlines">My Deadlines</TabsTrigger>
            <TabsTrigger value="resources" data-testid="tab-resources">Resources</TabsTrigger>
            <TabsTrigger value="documents" data-testid="tab-documents">My Documents</TabsTrigger>
          </TabsList>

          {/* Deadlines Tab */}
          <TabsContent value="deadlines" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center" data-testid="deadlines-title">
                  <Calendar className="w-5 h-5 mr-2" />
                  Your Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent>
                {deadlinesLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="text-muted-foreground mt-2">Loading deadlines...</p>
                  </div>
                ) : deadlines.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Deadlines</h3>
                    <p className="text-muted-foreground">You have no upcoming deadlines at this time.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {deadlines.map((deadline) => (
                      <div 
                        key={deadline.id} 
                        className="flex items-center justify-between p-4 border rounded-lg"
                        data-testid={`deadline-item-${deadline.id}`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-medium">{deadline.title}</h3>
                            <Badge className={getPriorityColor(deadline.priority)}>
                              {deadline.priority} priority
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">
                            {deadline.description}
                          </p>
                          <p className="text-sm font-medium">
                            Due: {format(new Date(deadline.dueDate), "MMMM dd, yyyy")}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={deadline.completed ? "default" : "secondary"}>
                            {deadline.completed ? "Completed" : "Pending"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center" data-testid="resources-title">
                  <FileText className="w-5 h-5 mr-2" />
                  Available Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                {apiResources.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Resources Available</h3>
                    <p className="text-muted-foreground">Public resources will appear here when uploaded by your financial advisor.</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {apiResources.map((resource) => (
                      <Card key={resource.id} className="hover:shadow-md transition-shadow" data-testid={`resource-item-${resource.id}`}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="font-medium">{resource.title}</h3>
                            <Badge variant="outline">{resource.category}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">
                            {resource.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                              {resource.fileSize}
                            </span>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleDownload(resource.id)}
                              disabled={downloadMutation.isPending}
                              data-testid={`button-download-${resource.id}`}
                            >
                              <Download className="w-4 h-4 mr-2" />
                              {downloadMutation.isPending ? "Downloading..." : "Download"}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center" data-testid="documents-title">
                  <Upload className="w-5 h-5 mr-2" />
                  Document Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Upload Your Documents</h3>
                  <p className="text-muted-foreground mb-6">
                    Securely upload tax documents, receipts, and other files for your accountant to review.
                  </p>
                  <Button data-testid="button-upload-documents">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Documents
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Communication Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle data-testid="communication-title">Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-2">Contact Your Accountant</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Have questions about your taxes or need assistance? Reach out to your dedicated accounting team.
                </p>
                <Button variant="outline" data-testid="button-contact-accountant">
                  Send Message
                </Button>
              </div>
              <div>
                <h3 className="font-medium mb-2">Schedule a Meeting</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Book a consultation to discuss your financial goals and tax strategies.
                </p>
                <Button variant="outline" data-testid="button-schedule-meeting">
                  Schedule Meeting
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
