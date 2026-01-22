var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/app.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  cargoSizeEnum: () => cargoSizeEnum,
  insertOrderSchema: () => insertOrderSchema,
  insertTruckSchema: () => insertTruckSchema,
  insertUserSchema: () => insertUserSchema,
  orderStatusEnum: () => orderStatusEnum,
  orders: () => orders,
  trucks: () => trucks,
  userTypeEnum: () => userTypeEnum,
  users: () => users
});
import { pgTable, text, serial, integer, boolean, timestamp, doublePrecision, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var userTypeEnum = pgEnum("user_type", ["customer", "driver"]);
var users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name"),
  phone: text("phone"),
  userType: userTypeEnum("user_type").notNull().default("customer"),
  rating: doublePrecision("rating").default(0),
  isOnline: boolean("is_online").default(false),
  createdAt: timestamp("created_at").defaultNow()
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  fullName: true,
  phone: true,
  userType: true
});
var orderStatusEnum = pgEnum("order_status", ["pending", "accepted", "in_progress", "completed", "cancelled"]);
var cargoSizeEnum = pgEnum("cargo_size", ["small", "medium", "large"]);
var orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id").notNull().references(() => users.id),
  driverId: integer("driver_id").references(() => users.id),
  pickupLocation: text("pickup_location").notNull(),
  dropoffLocation: text("dropoff_location").notNull(),
  cargoDescription: text("cargo_description").notNull(),
  cargoSize: cargoSizeEnum("cargo_size").notNull().default("medium"),
  price: integer("price").notNull(),
  distance: integer("distance").notNull(),
  status: orderStatusEnum("status").notNull().default("pending"),
  scheduledDate: timestamp("scheduled_date").notNull(),
  completedDate: timestamp("completed_date"),
  createdAt: timestamp("created_at").defaultNow(),
  customerName: text("customer_name"),
  customerPhone: text("customer_phone"),
  driverName: text("driver_name"),
  driverPhone: text("driver_phone")
});
var insertOrderSchema = createInsertSchema(orders).pick({
  customerId: true,
  pickupLocation: true,
  dropoffLocation: true,
  cargoDescription: true,
  cargoSize: true,
  scheduledDate: true
});
var trucks = pgTable("trucks", {
  id: serial("id").primaryKey(),
  driverId: integer("driver_id").notNull().references(() => users.id),
  model: text("model").notNull(),
  licensePlate: text("license_plate").notNull(),
  capacity: integer("capacity").notNull(),
  year: integer("year").notNull(),
  createdAt: timestamp("created_at").defaultNow()
});
var insertTruckSchema = createInsertSchema(trucks).pick({
  driverId: true,
  model: true,
  licensePlate: true,
  capacity: true,
  year: true
});

// server/db.ts
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
neonConfig.webSocketConstructor = ws;
var pool = process.env.DATABASE_URL ? new Pool({ connectionString: process.env.DATABASE_URL }) : null;
var db = pool ? drizzle({ client: pool, schema: schema_exports }) : null;

// server/storage.ts
import { eq, and } from "drizzle-orm";
import session from "express-session";
import MemoryStore from "memorystore";
var SessionStore = MemoryStore(session);
var DatabaseStorage = class {
  sessionStore;
  constructor() {
    this.sessionStore = new SessionStore({
      checkPeriod: 864e5
    });
  }
  // User operations
  async getUser(id) {
    if (!db) return void 0;
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || void 0;
  }
  async getUserByUsername(username) {
    if (!db) return void 0;
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || void 0;
  }
  async createUser(insertUser) {
    if (!db) throw new Error("Database not connected");
    const [user] = await db.insert(users).values({ ...insertUser, rating: 0, isOnline: false, createdAt: /* @__PURE__ */ new Date() }).returning();
    return user;
  }
  // Order operations
  async createOrder(orderData) {
    if (!db) throw new Error("Database not connected");
    const customer = await this.getUser(orderData.customerId);
    const [order] = await db.insert(orders).values({
      ...orderData,
      driverId: null,
      status: "pending",
      completedDate: null,
      customerName: customer?.fullName || "",
      customerPhone: customer?.phone || "",
      driverName: null,
      driverPhone: null,
      createdAt: /* @__PURE__ */ new Date()
    }).returning();
    return order;
  }
  async getOrdersByCustomerId(customerId) {
    if (!db) return [];
    return await db.select().from(orders).where(eq(orders.customerId, customerId));
  }
  async getOrdersByDriverId(driverId) {
    if (!db) return [];
    return await db.select().from(orders).where(eq(orders.driverId, driverId));
  }
  async getAvailableOrders() {
    if (!db) return [];
    return await db.select().from(orders).where(eq(orders.status, "pending"));
  }
  async getOrder(id) {
    if (!db) return void 0;
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || void 0;
  }
  async acceptOrder(orderId, driverId) {
    if (!db) throw new Error("Database not connected");
    const driver = await this.getUser(driverId);
    const [updatedOrder] = await db.update(orders).set({
      driverId,
      status: "accepted",
      driverName: driver?.fullName || null,
      driverPhone: driver?.phone || null
    }).where(eq(orders.id, orderId)).returning();
    if (!updatedOrder) throw new Error("Order not found");
    return updatedOrder;
  }
  async rejectOrder(_orderId, _driverId) {
  }
  async completeOrder(orderId) {
    if (!db) throw new Error("Database not connected");
    const [updatedOrder] = await db.update(orders).set({
      status: "completed",
      completedDate: /* @__PURE__ */ new Date()
    }).where(eq(orders.id, orderId)).returning();
    if (!updatedOrder) throw new Error("Order not found");
    return updatedOrder;
  }
  async getActiveOrderByDriverId(driverId) {
    if (!db) return null;
    const [order] = await db.select().from(orders).where(and(eq(orders.driverId, driverId), eq(orders.status, "accepted")));
    return order || null;
  }
  // Truck operations
  async createTruck(truckData) {
    if (!db) throw new Error("Database not connected");
    const [truck] = await db.insert(trucks).values({ ...truckData, createdAt: /* @__PURE__ */ new Date() }).returning();
    return truck;
  }
  async getTrucksByDriverId(driverId) {
    if (!db) return [];
    return await db.select().from(trucks).where(eq(trucks.driverId, driverId));
  }
  // Driver operations
  async updateDriverStatus(driverId, isOnline) {
    if (!db) throw new Error("Database not connected");
    const [updatedDriver] = await db.update(users).set({ isOnline }).where(eq(users.id, driverId)).returning();
    if (!updatedDriver) throw new Error("Driver not found");
    return updatedDriver;
  }
};
var MemStorage = class {
  users;
  orders;
  trucks;
  sessionStore;
  currentUserId;
  currentOrderId;
  currentTruckId;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.orders = /* @__PURE__ */ new Map();
    this.trucks = /* @__PURE__ */ new Map();
    this.currentUserId = 1;
    this.currentOrderId = 1;
    this.currentTruckId = 1;
    this.sessionStore = new SessionStore({
      checkPeriod: 864e5
    });
  }
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async createUser(insertUser) {
    const id = this.currentUserId++;
    const user = {
      ...insertUser,
      id,
      userType: insertUser.userType || "customer",
      fullName: insertUser.fullName || null,
      phone: insertUser.phone || null,
      rating: 0,
      isOnline: false,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.users.set(id, user);
    return user;
  }
  async createOrder(orderData) {
    const id = this.currentOrderId++;
    const customer = await this.getUser(orderData.customerId);
    const order = {
      ...orderData,
      id,
      driverId: null,
      status: "pending",
      cargoSize: orderData.cargoSize || "medium",
      completedDate: null,
      customerName: customer?.fullName || "",
      customerPhone: customer?.phone || "",
      driverName: null,
      driverPhone: null,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.orders.set(id, order);
    return order;
  }
  async getOrdersByCustomerId(customerId) {
    return Array.from(this.orders.values()).filter(
      (order) => order.customerId === customerId
    );
  }
  async getOrdersByDriverId(driverId) {
    return Array.from(this.orders.values()).filter(
      (order) => order.driverId === driverId
    );
  }
  async getAvailableOrders() {
    return Array.from(this.orders.values()).filter(
      (order) => order.status === "pending"
    );
  }
  async getOrder(id) {
    return this.orders.get(id);
  }
  async acceptOrder(orderId, driverId) {
    const order = this.orders.get(orderId);
    const driver = this.users.get(driverId);
    if (!order || !driver) throw new Error("Order or driver not found");
    const updatedOrder = {
      ...order,
      driverId,
      status: "accepted",
      driverName: driver.fullName,
      driverPhone: driver.phone
    };
    this.orders.set(orderId, updatedOrder);
    return updatedOrder;
  }
  async rejectOrder(_orderId, _driverId) {
  }
  async completeOrder(orderId) {
    const order = this.orders.get(orderId);
    if (!order) throw new Error("Order not found");
    const updatedOrder = {
      ...order,
      status: "completed",
      completedDate: /* @__PURE__ */ new Date()
    };
    this.orders.set(orderId, updatedOrder);
    return updatedOrder;
  }
  async getActiveOrderByDriverId(driverId) {
    return Array.from(this.orders.values()).find(
      (order) => order.driverId === driverId && order.status === "accepted"
    ) || null;
  }
  async createTruck(truckData) {
    const id = this.currentTruckId++;
    const truck = { ...truckData, id, createdAt: /* @__PURE__ */ new Date() };
    this.trucks.set(id, truck);
    return truck;
  }
  async getTrucksByDriverId(driverId) {
    return Array.from(this.trucks.values()).filter(
      (truck) => truck.driverId === driverId
    );
  }
  async updateDriverStatus(driverId, isOnline) {
    const user = this.users.get(driverId);
    if (!user) throw new Error("Driver not found");
    const updatedUser = { ...user, isOnline };
    this.users.set(driverId, updatedUser);
    return updatedUser;
  }
};
var storage = process.env.DATABASE_URL ? new DatabaseStorage() : new MemStorage();

// server/routes.ts
import * as z from "zod";
import bcrypt from "bcrypt";
import session2 from "express-session";
import MemoryStore2 from "memorystore";
var requireAuth = (req, res, next) => {
  console.log("Auth middleware - Session ID:", req.sessionID);
  console.log("Auth middleware - Session data:", { userId: req.session.userId, userType: req.session.userType });
  if (!req.session.userId) {
    console.log("No userId in session, returning 401");
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
};
var requireUserType = (userType) => (req, res, next) => {
  if (req.session.userType !== userType) {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
};
async function registerRoutes(app) {
  const SessionStore2 = MemoryStore2(session2);
  app.use(
    session2({
      cookie: {
        maxAge: 864e5,
        // 24 hours
        httpOnly: true,
        secure: false,
        // Set to true in production with HTTPS
        sameSite: "lax"
      },
      store: new SessionStore2({
        checkPeriod: 864e5
        // prune expired entries every 24h
      }),
      resave: true,
      // Force session save on each request
      secret: "yukber-secret-key",
      saveUninitialized: false,
      rolling: true
      // Reset expiration on each request
    })
  );
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser && existingUser.userType === userData.userType) {
        return res.status(400).json({
          message: userData.userType === "driver" ? "Haydovchi sifatida ro'yxatdan o'tgansiz" : "Mijoz sifatida ro'yxatdan o'tgansiz"
        });
      }
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword
      });
      req.session.userId = user.id;
      req.session.userType = user.userType;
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
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }
      const user = await storage.getUserByUsername(username);
      if (!user) {
        console.log("User not found:", username);
        return res.status(401).json({ message: "Login yoki parol noto'g'ri" });
      }
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        console.log("Password mismatch for user:", username);
        return res.status(401).json({ message: "Login yoki parol noto'g'ri" });
      }
      req.session.userId = user.id;
      req.session.userType = user.userType;
      console.log("Login successful for user:", username, "UserType:", user.userType);
      console.log("Session ID:", req.sessionID);
      req.session.save((err) => {
        if (err) {
          console.error("Session save error:", err);
          return res.status(500).json({ message: "Session creation failed" });
        }
        console.log("Session saved successfully");
        const { password: _, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
      });
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });
  app.get("/api/auth/me", requireAuth, async (req, res) => {
    try {
      console.log("Auth check - Session data:", { userId: req.session.userId, userType: req.session.userType });
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        console.log("User not found in storage for ID:", req.session.userId);
        return res.status(404).json({ message: "User not found" });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  app.post("/api/orders", requireAuth, requireUserType("customer"), async (req, res) => {
    try {
      const orderData = {
        ...req.body,
        customerId: req.session.userId
      };
      const distance = Math.floor(Math.random() * 50) + 5;
      const price = distance * 1e4;
      const order = await storage.createOrder({
        ...orderData,
        price,
        distance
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
  app.get("/api/orders", requireAuth, requireUserType("customer"), async (req, res) => {
    try {
      const orders2 = await storage.getOrdersByCustomerId(req.session.userId);
      res.json(orders2);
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
  app.post("/api/orders/respond", requireAuth, requireUserType("driver"), async (req, res) => {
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
  app.get("/api/orders/active", requireAuth, requireUserType("driver"), async (req, res) => {
    try {
      const activeOrder = await storage.getActiveOrderByDriverId(req.session.userId);
      res.json(activeOrder);
    } catch (error) {
      console.error("Error fetching active order:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  app.post("/api/driver/status", requireAuth, requireUserType("driver"), async (req, res) => {
    try {
      const { online } = req.body;
      const driver = await storage.updateDriverStatus(req.session.userId, online);
      res.json(driver);
    } catch (error) {
      console.error("Error updating driver status:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });
  const httpServer = createServer(app);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app.use(express.static(distPath));
  app.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/app.ts
async function createApp() {
  const app = express2();
  app.use(express2.json());
  app.use(express2.urlencoded({ extended: false }));
  app.use((req, res, next) => {
    const start = Date.now();
    const path3 = req.path;
    let capturedJsonResponse = void 0;
    const originalResJson = res.json;
    res.json = function(bodyJson, ...args) {
      capturedJsonResponse = bodyJson;
      return originalResJson.apply(res, [bodyJson, ...args]);
    };
    res.on("finish", () => {
      const duration = Date.now() - start;
      if (path3.startsWith("/api")) {
        let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
        if (capturedJsonResponse) {
          logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
        }
        if (logLine.length > 80) {
          logLine = logLine.slice(0, 79) + "\u2026";
        }
        log(logLine);
      }
    });
    next();
  });
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else if (!process.env.VERCEL) {
    serveStatic(app);
  }
  return { app, server };
}

// server/index.ts
(async () => {
  const { server } = await createApp();
  const port = 5001;
  server.listen({
    port,
    host: "0.0.0.0"
  }, () => {
    log(`serving on port ${port}`);
  });
})();
