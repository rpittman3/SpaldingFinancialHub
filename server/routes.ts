import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { ObjectStorageService, ObjectNotFoundError } from "./objectStorage";
import { ObjectPermission } from "./objectAcl";
import { 
  insertClientSchema, 
  insertDeadlineSchema, 
  insertResourceSchema, 
  insertContactSubmissionSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.status(201).json(submission);
    } catch (error) {
      console.error("Error creating contact submission:", error);
      res.status(400).json({ error: "Invalid submission data" });
    }
  });

  app.get("/api/contact-submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Client management
  app.post("/api/clients", async (req, res) => {
    try {
      const validatedData = insertClientSchema.parse(req.body);
      const client = await storage.createClient(validatedData);
      res.status(201).json(client);
    } catch (error) {
      console.error("Error creating client:", error);
      res.status(400).json({ error: "Invalid client data" });
    }
  });

  app.get("/api/clients", async (req, res) => {
    try {
      const clients = await storage.getAllClients();
      res.json(clients);
    } catch (error) {
      console.error("Error fetching clients:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/clients/:id", async (req, res) => {
    try {
      const client = await storage.getClient(req.params.id);
      if (!client) {
        return res.status(404).json({ error: "Client not found" });
      }
      res.json(client);
    } catch (error) {
      console.error("Error fetching client:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.put("/api/clients/:id", async (req, res) => {
    try {
      const validatedData = insertClientSchema.partial().parse(req.body);
      const client = await storage.updateClient(req.params.id, validatedData);
      if (!client) {
        return res.status(404).json({ error: "Client not found" });
      }
      res.json(client);
    } catch (error) {
      console.error("Error updating client:", error);
      res.status(400).json({ error: "Invalid client data" });
    }
  });

  app.delete("/api/clients/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteClient(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Client not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting client:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Deadline management
  app.post("/api/deadlines", async (req, res) => {
    try {
      const validatedData = insertDeadlineSchema.parse(req.body);
      const deadline = await storage.createDeadline(validatedData);
      res.status(201).json(deadline);
    } catch (error) {
      console.error("Error creating deadline:", error);
      res.status(400).json({ error: "Invalid deadline data" });
    }
  });

  app.get("/api/deadlines", async (req, res) => {
    try {
      const deadlines = await storage.getAllDeadlines();
      res.json(deadlines);
    } catch (error) {
      console.error("Error fetching deadlines:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/deadlines/upcoming", async (req, res) => {
    try {
      const days = req.query.days ? parseInt(req.query.days as string) : 30;
      const deadlines = await storage.getUpcomingDeadlines(days);
      res.json(deadlines);
    } catch (error) {
      console.error("Error fetching upcoming deadlines:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/clients/:clientId/deadlines", async (req, res) => {
    try {
      const deadlines = await storage.getDeadlinesByClient(req.params.clientId);
      res.json(deadlines);
    } catch (error) {
      console.error("Error fetching client deadlines:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.put("/api/deadlines/:id", async (req, res) => {
    try {
      const validatedData = insertDeadlineSchema.partial().parse(req.body);
      const deadline = await storage.updateDeadline(req.params.id, validatedData);
      if (!deadline) {
        return res.status(404).json({ error: "Deadline not found" });
      }
      res.json(deadline);
    } catch (error) {
      console.error("Error updating deadline:", error);
      res.status(400).json({ error: "Invalid deadline data" });
    }
  });

  app.delete("/api/deadlines/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteDeadline(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Deadline not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting deadline:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Resource management
  app.post("/api/resources/upload", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    const uploadURL = await objectStorageService.getObjectEntityUploadURL();
    res.json({ uploadURL });
  });

  app.post("/api/resources", async (req, res) => {
    try {
      const validatedData = insertResourceSchema.parse(req.body);
      
      // Handle file path normalization if uploaded via object storage
      if (validatedData.filePath.startsWith("https://storage.googleapis.com/")) {
        const objectStorageService = new ObjectStorageService();
        validatedData.filePath = objectStorageService.normalizeObjectEntityPath(validatedData.filePath);
      }

      const resource = await storage.createResource(validatedData);
      res.status(201).json(resource);
    } catch (error) {
      console.error("Error creating resource:", error);
      res.status(400).json({ error: "Invalid resource data" });
    }
  });

  app.get("/api/resources", async (req, res) => {
    try {
      const category = req.query.category as string;
      const isPublic = req.query.public === "true";
      
      let resources;
      if (category) {
        resources = await storage.getResourcesByCategory(category);
      } else if (isPublic) {
        resources = await storage.getPublicResources();
      } else {
        resources = await storage.getAllResources();
      }
      
      res.json(resources);
    } catch (error) {
      console.error("Error fetching resources:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/resources/:id", async (req, res) => {
    try {
      const resource = await storage.getResource(req.params.id);
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json(resource);
    } catch (error) {
      console.error("Error fetching resource:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Secure download endpoint for resources
  app.get("/api/resources/:id/download", async (req, res) => {
    try {
      const resource = await storage.getResource(req.params.id);
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      
      // Only allow downloads of public resources in client portal
      if (!resource.isPublic) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      // Use the secure object storage service to serve the file
      const objectStorageService = new ObjectStorageService();
      const objectFile = await objectStorageService.getObjectEntityFile(`/objects/${resource.filePath}`);
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error downloading resource:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.status(404).json({ error: "File not found" });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.put("/api/resources/:id", async (req, res) => {
    try {
      const validatedData = insertResourceSchema.partial().parse(req.body);
      const resource = await storage.updateResource(req.params.id, validatedData);
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json(resource);
    } catch (error) {
      console.error("Error updating resource:", error);
      res.status(400).json({ error: "Invalid resource data" });
    }
  });

  app.delete("/api/resources/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteResource(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting resource:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Serve resource files
  app.get("/objects/:objectPath(*)", async (req, res) => {
    const objectStorageService = new ObjectStorageService();
    try {
      const objectFile = await objectStorageService.getObjectEntityFile(req.path);
      objectStorageService.downloadObject(objectFile, res);
    } catch (error) {
      console.error("Error accessing object:", error);
      if (error instanceof ObjectNotFoundError) {
        return res.sendStatus(404);
      }
      return res.sendStatus(500);
    }
  });

  // Serve public assets
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    const objectStorageService = new ObjectStorageService();
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
