import { 
  type Client, 
  type InsertClient,
  type Deadline,
  type InsertDeadline,
  type Resource,
  type InsertResource,
  type ContactSubmission,
  type InsertContactSubmission
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Client methods
  getClient(id: string): Promise<Client | undefined>;
  getClientByEmail(email: string): Promise<Client | undefined>;
  getAllClients(): Promise<Client[]>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<InsertClient>): Promise<Client | undefined>;
  deleteClient(id: string): Promise<boolean>;

  // Deadline methods
  getDeadline(id: string): Promise<Deadline | undefined>;
  getDeadlinesByClient(clientId: string): Promise<Deadline[]>;
  getAllDeadlines(): Promise<Deadline[]>;
  getUpcomingDeadlines(days?: number): Promise<Deadline[]>;
  createDeadline(deadline: InsertDeadline): Promise<Deadline>;
  updateDeadline(id: string, deadline: Partial<InsertDeadline>): Promise<Deadline | undefined>;
  deleteDeadline(id: string): Promise<boolean>;

  // Resource methods
  getResource(id: string): Promise<Resource | undefined>;
  getAllResources(): Promise<Resource[]>;
  getResourcesByCategory(category: string): Promise<Resource[]>;
  getPublicResources(): Promise<Resource[]>;
  createResource(resource: InsertResource): Promise<Resource>;
  updateResource(id: string, resource: Partial<InsertResource>): Promise<Resource | undefined>;
  deleteResource(id: string): Promise<boolean>;

  // Contact submission methods
  getContactSubmission(id: string): Promise<ContactSubmission | undefined>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
}

export class MemStorage implements IStorage {
  private clients: Map<string, Client>;
  private deadlines: Map<string, Deadline>;
  private resources: Map<string, Resource>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.clients = new Map();
    this.deadlines = new Map();
    this.resources = new Map();
    this.contactSubmissions = new Map();
  }

  // Client methods
  async getClient(id: string): Promise<Client | undefined> {
    return this.clients.get(id);
  }

  async getClientByEmail(email: string): Promise<Client | undefined> {
    return Array.from(this.clients.values()).find(client => client.email === email);
  }

  async getAllClients(): Promise<Client[]> {
    return Array.from(this.clients.values());
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const id = randomUUID();
    const client: Client = {
      ...insertClient,
      id,
      phone: insertClient.phone ?? null,
      businessName: insertClient.businessName ?? null,
      createdAt: new Date(),
    };
    this.clients.set(id, client);
    return client;
  }

  async updateClient(id: string, clientUpdate: Partial<InsertClient>): Promise<Client | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    
    const updatedClient = { ...client, ...clientUpdate };
    this.clients.set(id, updatedClient);
    return updatedClient;
  }

  async deleteClient(id: string): Promise<boolean> {
    return this.clients.delete(id);
  }

  // Deadline methods
  async getDeadline(id: string): Promise<Deadline | undefined> {
    return this.deadlines.get(id);
  }

  async getDeadlinesByClient(clientId: string): Promise<Deadline[]> {
    return Array.from(this.deadlines.values()).filter(deadline => deadline.clientId === clientId);
  }

  async getAllDeadlines(): Promise<Deadline[]> {
    return Array.from(this.deadlines.values());
  }

  async getUpcomingDeadlines(days = 30): Promise<Deadline[]> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() + days);
    
    return Array.from(this.deadlines.values()).filter(deadline => 
      deadline.dueDate <= cutoffDate && !deadline.completed
    ).sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  }

  async createDeadline(insertDeadline: InsertDeadline): Promise<Deadline> {
    const id = randomUUID();
    const deadline: Deadline = {
      ...insertDeadline,
      id,
      description: insertDeadline.description ?? null,
      completed: insertDeadline.completed ?? null,
      priority: insertDeadline.priority || "medium",
      createdAt: new Date(),
    };
    this.deadlines.set(id, deadline);
    return deadline;
  }

  async updateDeadline(id: string, deadlineUpdate: Partial<InsertDeadline>): Promise<Deadline | undefined> {
    const deadline = this.deadlines.get(id);
    if (!deadline) return undefined;
    
    const updatedDeadline = { ...deadline, ...deadlineUpdate };
    this.deadlines.set(id, updatedDeadline);
    return updatedDeadline;
  }

  async deleteDeadline(id: string): Promise<boolean> {
    return this.deadlines.delete(id);
  }

  // Resource methods
  async getResource(id: string): Promise<Resource | undefined> {
    return this.resources.get(id);
  }

  async getAllResources(): Promise<Resource[]> {
    return Array.from(this.resources.values());
  }

  async getResourcesByCategory(category: string): Promise<Resource[]> {
    return Array.from(this.resources.values()).filter(resource => resource.category === category);
  }

  async getPublicResources(): Promise<Resource[]> {
    return Array.from(this.resources.values()).filter(resource => resource.isPublic);
  }

  async createResource(insertResource: InsertResource): Promise<Resource> {
    const id = randomUUID();
    const resource: Resource = {
      ...insertResource,
      id,
      description: insertResource.description ?? null,
      fileSize: insertResource.fileSize ?? null,
      isPublic: insertResource.isPublic ?? null,
      uploadedAt: new Date(),
    };
    this.resources.set(id, resource);
    return resource;
  }

  async updateResource(id: string, resourceUpdate: Partial<InsertResource>): Promise<Resource | undefined> {
    const resource = this.resources.get(id);
    if (!resource) return undefined;
    
    const updatedResource = { ...resource, ...resourceUpdate };
    this.resources.set(id, updatedResource);
    return updatedResource;
  }

  async deleteResource(id: string): Promise<boolean> {
    return this.resources.delete(id);
  }

  // Contact submission methods
  async getContactSubmission(id: string): Promise<ContactSubmission | undefined> {
    return this.contactSubmissions.get(id);
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      ...insertSubmission,
      id,
      phone: insertSubmission.phone ?? null,
      serviceInterest: insertSubmission.serviceInterest ?? null,
      message: insertSubmission.message ?? null,
      submittedAt: new Date(),
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }
}

export const storage = new MemStorage();
