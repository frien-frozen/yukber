import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import * as z from "zod";
import { insertUserSchema, insertOrderSchema, insertTruckSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import session from "express-session";
import MemoryStore from "memorystore";

// Extend session type
declare module "express-session" {
  interface SessionData {
    userId: number;
    userType: string;
  }
}

// Authentication middleware
const requireAuth = (req: any, res: any, next: any) => {
  console.log("Auth middleware - Session ID:", req.sessionID);
  console.log("Auth middleware - Session data:", { userId: req.session.userId, userType: req.session.userType });
  
  if (!req.session.userId) {
    console.log("No userId in session, returning 401");
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
};

// User type check middleware
const requireUserType = (userType: string) => (req: any, res: any, next: any) => {
  if (req.session.userType !== userType) {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Session setup
  const SessionStore = MemoryStore(session);
  app.use(
    session({
      cookie: { 
        maxAge: 86400000, // 24 hours
        httpOnly: true,
        secure: false, // Set to true in production with HTTPS
        sameSite: 'lax'
      },
      store: new SessionStore({
        checkPeriod: 86400000 // prune expired entries every 24h
      }),
      resave: true, // Force session save on each request
      secret: "yukber-secret-key",
      saveUninitialized: false,
      rolling: true, // Reset expiration on each request
    })
  );

  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if username (phone number) already exists with the same userType
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser && existingUser.userType === userData.userType) {
        return res.status(400).json({ 
          message: userData.userType === "driver" 
            ? "Haydovchi sifatida ro'yxatdan o'tgansiz" 
            : "Mijoz sifatida ro'yxatdan o'tgansiz" 
        });
      }
      
      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
      
      // Create user
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });
      
      // Set session
      req.session.userId = user.id;
      req.session.userType = user.userType;
      
      // Return user data (without password)
      const { password, ...userWithoutPassword } = user;
      res.status(201).json(userWithoutPassword);
    } catch (error) {
      console.error("Error registering user:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      // Validate required fields
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }
      
      // Find user
      const user = await storage.getUserByUsername(username);
      if (!user) {
        console.log("User not found:", username);
        return res.status(401).json({ message: "Login yoki parol noto'g'ri" });
      }
      
      // Compare password
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        console.log("Password mismatch for user:", username);
        return res.status(401).json({ message: "Login yoki parol noto'g'ri" });
      }
      
      // Set session with proper error handling
      req.session.userId = user.id;
      req.session.userType = user.userType;
      
      console.log("Login successful for user:", username, "UserType:", user.userType);
      console.log("Session ID:", req.sessionID);
      
      // Save session explicitly with callback
      req.session.save((err) => {
        if (err) {
          console.error("Session save error:", err);
          return res.status(500).json({ message: "Session creation failed" });
        }
        
        console.log("Session saved successfully");
        
        // Return user data (without password)
        const { password: _, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
      });
      
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", requireAuth, async (req: any, res) => {
    try {
      console.log("Auth check - Session data:", { userId: req.session.userId, userType: req.session.userType });
      
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        console.log("User not found in storage for ID:", req.session.userId);
        return res.status(404).json({ message: "User not found" });
      }
      
      // Return user data (without password)
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Order routes
  app.post("/api/orders", requireAuth, requireUserType("customer"), async (req: any, res) => {
    try {
      const orderData = {
        ...req.body,
        customerId: req.session.userId,
      };
      
      // Generate price and distance (in a real app, this would be calculated based on distance)
      const distance = Math.floor(Math.random() * 50) + 5; // 5-55 km
      const price = distance * 10000; // 10,000 UZS per km
      
      const order = await storage.createOrder({
        ...orderData,
        price,
        distance,
      });
      
      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/orders", requireAuth, requireUserType("customer"), async (req: any, res) => {
    try {
      const orders = await storage.getOrdersByCustomerId(req.session.userId);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/orders/available", requireAuth, requireUserType("driver"), async (req, res) => {
    try {
      const availableOrders = await storage.getAvailableOrders();
      res.json(availableOrders);
    } catch (error) {
      console.error("Error fetching available orders:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/orders/respond", requireAuth, requireUserType("driver"), async (req: any, res) => {
    try {
      const { orderId, accept } = req.body;
      
      if (accept) {
        const order = await storage.acceptOrder(orderId, req.session.userId);
        res.json(order);
      } else {
        await storage.rejectOrder(orderId, req.session.userId);
        res.json({ message: "Order rejected" });
      }
    } catch (error) {
      console.error("Error responding to order:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/orders/active", requireAuth, requireUserType("driver"), async (req: any, res) => {
    try {
      const activeOrder = await storage.getActiveOrderByDriverId(req.session.userId);
      res.json(activeOrder);
    } catch (error) {
      console.error("Error fetching active order:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Driver routes
  app.post("/api/driver/status", requireAuth, requireUserType("driver"), async (req: any, res) => {
    try {
      const { online } = req.body;
      const driver = await storage.updateDriverStatus(req.session.userId, online);
      res.json(driver);
    } catch (error) {
      console.error("Error updating driver status:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Create HTTP server
  const httpServer = createServer(app);

  return httpServer;
}
