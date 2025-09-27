import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ObjectUploader } from "@/components/ObjectUploader";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  Calendar as CalendarIcon, 
  FileText, 
  Upload, 
  Plus, 
  Edit, 
  Trash2,
  Download,
  Clock,
  AlertTriangle
} from "lucide-react";
import { format } from "date-fns";
import { 
  insertClientSchema, 
  insertDeadlineSchema, 
  insertResourceSchema,
  type Client, 
  type Deadline, 
  type Resource,
  type InsertClient,
  type InsertDeadline,
  type InsertResource
} from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import type { UploadResult } from "@uppy/core";

export default function AdminDashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isClientDialogOpen, setIsClientDialogOpen] = useState(false);
  const [isDeadlineDialogOpen, setIsDeadlineDialogOpen] = useState(false);
  const [isResourceDialogOpen, setIsResourceDialogOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [editingDeadline, setEditingDeadline] = useState<Deadline | null>(null);

  // Queries
  const { data: clients = [], isLoading: clientsLoading } = useQuery({
    queryKey: ["/api/clients"],
  });

  const { data: deadlines = [], isLoading: deadlinesLoading } = useQuery({
    queryKey: ["/api/deadlines"],
  });

  const { data: upcomingDeadlines = [] } = useQuery({
    queryKey: ["/api/deadlines/upcoming"],
  });

  const { data: resources = [], isLoading: resourcesLoading } = useQuery({
    queryKey: ["/api/resources"],
  });

  const { data: contactSubmissions = [] } = useQuery({
    queryKey: ["/api/contact-submissions"],
  });

  // Forms
  const clientForm = useForm<InsertClient>({
    resolver: zodResolver(insertClientSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      businessName: "",
    },
  });

  const deadlineForm = useForm<InsertDeadline>({
    resolver: zodResolver(insertDeadlineSchema),
    defaultValues: {
      clientId: "",
      title: "",
      description: "",
      dueDate: new Date(),
      priority: "medium",
      category: "",
      completed: false,
    },
  });

  const resourceForm = useForm<InsertResource>({
    resolver: zodResolver(insertResourceSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      fileName: "",
      filePath: "",
      fileSize: "",
      isPublic: false,
    },
  });

  // Mutations
  const createClientMutation = useMutation({
    mutationFn: async (data: InsertClient) => {
      const response = await apiRequest("POST", "/api/clients", data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Client created successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
      setIsClientDialogOpen(false);
      clientForm.reset();
    },
  });

  const updateClientMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertClient> }) => {
      const response = await apiRequest("PUT", `/api/clients/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Client updated successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
      setIsClientDialogOpen(false);
      setEditingClient(null);
      clientForm.reset();
    },
  });

  const deleteClientMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/clients/${id}`);
    },
    onSuccess: () => {
      toast({ title: "Client deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/clients"] });
    },
  });

  const createDeadlineMutation = useMutation({
    mutationFn: async (data: InsertDeadline) => {
      const response = await apiRequest("POST", "/api/deadlines", data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Deadline created successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines"] });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines/upcoming"] });
      setIsDeadlineDialogOpen(false);
      deadlineForm.reset();
    },
  });

  const updateDeadlineMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertDeadline> }) => {
      const response = await apiRequest("PUT", `/api/deadlines/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Deadline updated successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines"] });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines/upcoming"] });
      setIsDeadlineDialogOpen(false);
      setEditingDeadline(null);
      deadlineForm.reset();
    },
  });

  const deleteDeadlineMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/deadlines/${id}`);
    },
    onSuccess: () => {
      toast({ title: "Deadline deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines"] });
      queryClient.invalidateQueries({ queryKey: ["/api/deadlines/upcoming"] });
    },
  });

  const createResourceMutation = useMutation({
    mutationFn: async (data: InsertResource) => {
      const response = await apiRequest("POST", "/api/resources", data);
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Resource uploaded successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/resources"] });
      setIsResourceDialogOpen(false);
      resourceForm.reset();
    },
  });

  // Handlers
  const handleClientSubmit = (data: InsertClient) => {
    if (editingClient) {
      updateClientMutation.mutate({ id: editingClient.id, data });
    } else {
      createClientMutation.mutate(data);
    }
  };

  const handleDeadlineSubmit = (data: InsertDeadline) => {
    if (editingDeadline) {
      updateDeadlineMutation.mutate({ id: editingDeadline.id, data });
    } else {
      createDeadlineMutation.mutate(data);
    }
  };

  const handleResourceSubmit = (data: InsertResource) => {
    createResourceMutation.mutate(data);
  };

  const handleFileUpload = async () => {
    try {
      const response = await apiRequest("POST", "/api/resources/upload");
      const { uploadURL } = await response.json();
      return { method: "PUT" as const, url: uploadURL };
    } catch (error) {
      toast({
        title: "Upload Error",
        description: "Failed to get upload URL",
        variant: "destructive",
      });
      throw error;
    }
  };

  const handleUploadComplete = (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful.length > 0) {
      const file = result.successful[0];
      resourceForm.setValue("fileName", file.name);
      resourceForm.setValue("filePath", file.uploadURL || "");
      resourceForm.setValue("fileSize", file.size ? `${Math.round(file.size / 1024)} KB` : "");
      toast({ title: "File uploaded successfully" });
    }
  };

  const openEditClient = (client: Client) => {
    setEditingClient(client);
    clientForm.reset({
      firstName: client.firstName,
      lastName: client.lastName,
      email: client.email,
      phone: client.phone || "",
      businessName: client.businessName || "",
    });
    setIsClientDialogOpen(true);
  };

  const openEditDeadline = (deadline: Deadline) => {
    setEditingDeadline(deadline);
    deadlineForm.reset({
      clientId: deadline.clientId,
      title: deadline.title,
      description: deadline.description || "",
      dueDate: new Date(deadline.dueDate),
      priority: deadline.priority,
      category: deadline.category,
      completed: deadline.completed,
    });
    setIsDeadlineDialogOpen(true);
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
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground" data-testid="admin-dashboard-title">
          Admin Dashboard
        </h1>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card data-testid="stats-clients">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Clients</p>
                <p className="text-2xl font-bold">{clients.length}</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stats-deadlines">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Deadlines</p>
                <p className="text-2xl font-bold">{deadlines.filter(d => !d.completed).length}</p>
              </div>
              <CalendarIcon className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stats-upcoming">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Upcoming (30 days)</p>
                <p className="text-2xl font-bold">{upcomingDeadlines.length}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="stats-resources">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Resources</p>
                <p className="text-2xl font-bold">{resources.length}</p>
              </div>
              <FileText className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="deadlines" className="space-y-6">
        <TabsList>
          <TabsTrigger value="deadlines" data-testid="tab-deadlines">Deadlines</TabsTrigger>
          <TabsTrigger value="clients" data-testid="tab-clients">Clients</TabsTrigger>
          <TabsTrigger value="resources" data-testid="tab-resources">Resources</TabsTrigger>
          <TabsTrigger value="contacts" data-testid="tab-contacts">Contact Submissions</TabsTrigger>
        </TabsList>

        {/* Deadlines Tab */}
        <TabsContent value="deadlines" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold" data-testid="deadlines-title">Deadline Management</h2>
            <Dialog open={isDeadlineDialogOpen} onOpenChange={setIsDeadlineDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-deadline">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Deadline
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingDeadline ? "Edit Deadline" : "Add New Deadline"}</DialogTitle>
                </DialogHeader>
                <Form {...deadlineForm}>
                  <form onSubmit={deadlineForm.handleSubmit(handleDeadlineSubmit)} className="space-y-4">
                    <FormField
                      control={deadlineForm.control}
                      name="clientId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Client</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a client" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {clients.map((client: Client) => (
                                <SelectItem key={client.id} value={client.id}>
                                  {client.firstName} {client.lastName}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={deadlineForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={deadlineForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={deadlineForm.control}
                      name="dueDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Due Date</FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              {...field}
                              value={field.value ? new Date(field.value).toISOString().split('T')[0] : ''}
                              onChange={(e) => field.onChange(new Date(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={deadlineForm.control}
                        name="priority"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Priority</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={deadlineForm.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="tax">Tax</SelectItem>
                                <SelectItem value="bookkeeping">Bookkeeping</SelectItem>
                                <SelectItem value="payroll">Payroll</SelectItem>
                                <SelectItem value="consulting">Consulting</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      {editingDeadline ? "Update Deadline" : "Create Deadline"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                  Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingDeadlines.slice(0, 5).map((deadline: Deadline) => {
                    const client = clients.find((c: Client) => c.id === deadline.clientId);
                    return (
                      <div key={deadline.id} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <p className="font-medium">{deadline.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {client?.firstName} {client?.lastName} • {format(new Date(deadline.dueDate), "MMM dd, yyyy")}
                          </p>
                        </div>
                        <Badge className={getPriorityColor(deadline.priority)}>
                          {deadline.priority}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Calendar View</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Deadlines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {deadlines.map((deadline: Deadline) => {
                  const client = clients.find((c: Client) => c.id === deadline.clientId);
                  return (
                    <div key={deadline.id} className="flex items-center justify-between p-4 border rounded" data-testid={`deadline-item-${deadline.id}`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <p className="font-medium">{deadline.title}</p>
                          <Badge className={getPriorityColor(deadline.priority)}>
                            {deadline.priority}
                          </Badge>
                          <Badge variant={deadline.completed ? "default" : "secondary"}>
                            {deadline.completed ? "Completed" : "Active"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {client?.firstName} {client?.lastName} • Due: {format(new Date(deadline.dueDate), "MMM dd, yyyy")}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => openEditDeadline(deadline)} data-testid={`button-edit-deadline-${deadline.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => deleteDeadlineMutation.mutate(deadline.id)} data-testid={`button-delete-deadline-${deadline.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Clients Tab */}
        <TabsContent value="clients" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold" data-testid="clients-title">Client Management</h2>
            <Dialog open={isClientDialogOpen} onOpenChange={setIsClientDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-client">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Client
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingClient ? "Edit Client" : "Add New Client"}</DialogTitle>
                </DialogHeader>
                <Form {...clientForm}>
                  <form onSubmit={clientForm.handleSubmit(handleClientSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={clientForm.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={clientForm.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={clientForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={clientForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={clientForm.control}
                      name="businessName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Name</FormLabel>
                          <FormControl>
                            <Input {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full">
                      {editingClient ? "Update Client" : "Create Client"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {clients.map((client: Client) => (
                  <div key={client.id} className="flex items-center justify-between p-4 border rounded" data-testid={`client-item-${client.id}`}>
                    <div>
                      <p className="font-medium">{client.firstName} {client.lastName}</p>
                      <p className="text-sm text-muted-foreground">{client.email}</p>
                      {client.businessName && <p className="text-sm text-muted-foreground">{client.businessName}</p>}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => openEditClient(client)} data-testid={`button-edit-client-${client.id}`}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => deleteClientMutation.mutate(client.id)} data-testid={`button-delete-client-${client.id}`}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold" data-testid="resources-title">Resource Management</h2>
            <Dialog open={isResourceDialogOpen} onOpenChange={setIsResourceDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-resource">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Resource
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Upload New Resource</DialogTitle>
                </DialogHeader>
                <Form {...resourceForm}>
                  <form onSubmit={resourceForm.handleSubmit(handleResourceSubmit)} className="space-y-4">
                    <FormField
                      control={resourceForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={resourceForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={resourceForm.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="tax-forms">Tax Forms</SelectItem>
                              <SelectItem value="guides">Guides</SelectItem>
                              <SelectItem value="checklists">Checklists</SelectItem>
                              <SelectItem value="templates">Templates</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="space-y-4">
                      <ObjectUploader
                        onGetUploadParameters={handleFileUpload}
                        onComplete={handleUploadComplete}
                        maxNumberOfFiles={1}
                        maxFileSize={10 * 1024 * 1024} // 10MB
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Select File
                      </ObjectUploader>
                      {resourceForm.watch("fileName") && (
                        <p className="text-sm text-muted-foreground">
                          Selected: {resourceForm.watch("fileName")}
                        </p>
                      )}
                    </div>
                    <Button type="submit" className="w-full" disabled={!resourceForm.watch("fileName")}>
                      Upload Resource
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {resources.map((resource: Resource) => (
                  <div key={resource.id} className="flex items-center justify-between p-4 border rounded" data-testid={`resource-item-${resource.id}`}>
                    <div>
                      <p className="font-medium">{resource.title}</p>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                      <div className="flex gap-2 mt-1">
                        <Badge variant="outline">{resource.category}</Badge>
                        <Badge variant={resource.isPublic ? "default" : "secondary"}>
                          {resource.isPublic ? "Public" : "Private"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" asChild data-testid={`button-download-resource-${resource.id}`}>
                        <a href={resource.filePath} target="_blank" rel="noopener noreferrer">
                          <Download className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contact Submissions Tab */}
        <TabsContent value="contacts" className="space-y-6">
          <h2 className="text-2xl font-semibold" data-testid="contacts-title">Contact Submissions</h2>
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {contactSubmissions.map((submission: any) => (
                  <div key={submission.id} className="p-4 border rounded" data-testid={`contact-item-${submission.id}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{submission.firstName} {submission.lastName}</p>
                        <p className="text-sm text-muted-foreground">{submission.email}</p>
                        {submission.phone && <p className="text-sm text-muted-foreground">{submission.phone}</p>}
                        {submission.serviceInterest && (
                          <Badge variant="outline" className="mt-1">{submission.serviceInterest}</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(submission.submittedAt), "MMM dd, yyyy HH:mm")}
                      </p>
                    </div>
                    {submission.message && (
                      <p className="mt-3 text-sm text-muted-foreground">{submission.message}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
