import {
  User, InsertUser,
  Order, InsertOrder,
  Truck, InsertTruck,
  users, orders, trucks
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";
import session from "express-session";
import MemoryStore from "memorystore";

const SessionStore = MemoryStore(session);

export interface IStorage {
  sessionStore: session.Store;

  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Order operations
  createOrder(order: InsertOrder & { price: number, distance: number }): Promise<Order>;
  getOrdersByCustomerId(customerId: number): Promise<Order[]>;
  getOrdersByDriverId(driverId: number): Promise<Order[]>;
  getAvailableOrders(): Promise<Order[]>;
  getOrder(id: number): Promise<Order | undefined>;
  acceptOrder(orderId: number, driverId: number): Promise<Order>;
  rejectOrder(orderId: number, driverId: number): Promise<void>;
  completeOrder(orderId: number): Promise<Order>;
  getActiveOrderByDriverId(driverId: number): Promise<Order | null>;

  // Truck operations
  createTruck(truck: InsertTruck): Promise<Truck>;
  getTrucksByDriverId(driverId: number): Promise<Truck[]>;

  // Driver operations
  updateDriverStatus(driverId: number, isOnline: boolean): Promise<User>;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new SessionStore({
      checkPeriod: 86400000
    });
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    if (!db) return undefined;
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!db) return undefined;
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    if (!db) throw new Error("Database not connected");
    const [user] = await db
      .insert(users)
      .values({ ...insertUser, rating: 0, isOnline: false, createdAt: new Date() })
      .returning();
    return user;
  }

  // Order operations
  async createOrder(orderData: InsertOrder & { price: number, distance: number }): Promise<Order> {
    if (!db) throw new Error("Database not connected");
    const customer = await this.getUser(orderData.customerId);

    const [order] = await db
      .insert(orders)
      .values({
        ...orderData,
        driverId: null,
        status: "pending",
        completedDate: null,
        customerName: customer?.fullName || "",
        customerPhone: customer?.phone || "",
        driverName: null,
        driverPhone: null,
        createdAt: new Date(),
      })
      .returning();

    return order;
  }

  async getOrdersByCustomerId(customerId: number): Promise<Order[]> {
    if (!db) return [];
    return await db.select().from(orders).where(eq(orders.customerId, customerId));
  }

  async getOrdersByDriverId(driverId: number): Promise<Order[]> {
    if (!db) return [];
    return await db.select().from(orders).where(eq(orders.driverId, driverId));
  }

  async getAvailableOrders(): Promise<Order[]> {
    if (!db) return [];
    return await db.select().from(orders).where(eq(orders.status, "pending"));
  }

  async getOrder(id: number): Promise<Order | undefined> {
    if (!db) return undefined;
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async acceptOrder(orderId: number, driverId: number): Promise<Order> {
    if (!db) throw new Error("Database not connected");
    const driver = await this.getUser(driverId);

    const [updatedOrder] = await db
      .update(orders)
      .set({
        driverId,
        status: "accepted",
        driverName: driver?.fullName || null,
        driverPhone: driver?.phone || null,
      })
      .where(eq(orders.id, orderId))
      .returning();

    if (!updatedOrder) throw new Error("Order not found");
    return updatedOrder;
  }

  async rejectOrder(_orderId: number, _driverId: number): Promise<void> { }

  async completeOrder(orderId: number): Promise<Order> {
    if (!db) throw new Error("Database not connected");
    const [updatedOrder] = await db
      .update(orders)
      .set({
        status: "completed",
        completedDate: new Date(),
      })
      .where(eq(orders.id, orderId))
      .returning();

    if (!updatedOrder) throw new Error("Order not found");
    return updatedOrder;
  }

  async getActiveOrderByDriverId(driverId: number): Promise<Order | null> {
    if (!db) return null;
    const [order] = await db
      .select()
      .from(orders)
      .where(and(eq(orders.driverId, driverId), eq(orders.status, "accepted")));
    return order || null;
  }

  // Truck operations
  async createTruck(truckData: InsertTruck): Promise<Truck> {
    if (!db) throw new Error("Database not connected");
    const [truck] = await db
      .insert(trucks)
      .values({ ...truckData, createdAt: new Date() })
      .returning();
    return truck;
  }

  async getTrucksByDriverId(driverId: number): Promise<Truck[]> {
    if (!db) return [];
    return await db.select().from(trucks).where(eq(trucks.driverId, driverId));
  }

  // Driver operations
  async updateDriverStatus(driverId: number, isOnline: boolean): Promise<User> {
    if (!db) throw new Error("Database not connected");
    const [updatedDriver] = await db
      .update(users)
      .set({ isOnline })
      .where(eq(users.id, driverId))
      .returning();

    if (!updatedDriver) throw new Error("Driver not found");
    return updatedDriver;
  }
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private orders: Map<number, Order>;
  private trucks: Map<number, Truck>;
  sessionStore: session.Store;
  private currentUserId: number;
  private currentOrderId: number;
  private currentTruckId: number;

  constructor() {
    this.users = new Map();
    this.orders = new Map();
    this.trucks = new Map();
    this.currentUserId = 1;
    this.currentOrderId = 1;
    this.currentTruckId = 1;
    this.sessionStore = new SessionStore({
      checkPeriod: 86400000
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = {
      ...insertUser,
      id,
      userType: insertUser.userType || "customer",
      fullName: insertUser.fullName || null,
      phone: insertUser.phone || null,
      rating: 0,
      isOnline: false,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async createOrder(orderData: InsertOrder & { price: number, distance: number }): Promise<Order> {
    const id = this.currentOrderId++;
    const customer = await this.getUser(orderData.customerId);
    const order: Order = {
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
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrdersByCustomerId(customerId: number): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.customerId === customerId
    );
  }

  async getOrdersByDriverId(driverId: number): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.driverId === driverId
    );
  }

  async getAvailableOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.status === "pending"
    );
  }

  async getOrder(id: number): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async acceptOrder(orderId: number, driverId: number): Promise<Order> {
    const order = this.orders.get(orderId);
    const driver = this.users.get(driverId);
    if (!order || !driver) throw new Error("Order or driver not found");

    const updatedOrder = {
      ...order,
      driverId,
      status: "accepted" as const,
      driverName: driver.fullName,
      driverPhone: driver.phone
    };
    this.orders.set(orderId, updatedOrder);
    return updatedOrder;
  }

  async rejectOrder(_orderId: number, _driverId: number): Promise<void> { }

  async completeOrder(orderId: number): Promise<Order> {
    const order = this.orders.get(orderId);
    if (!order) throw new Error("Order not found");

    const updatedOrder = {
      ...order,
      status: "completed" as const,
      completedDate: new Date()
    };
    this.orders.set(orderId, updatedOrder);
    return updatedOrder;
  }

  async getActiveOrderByDriverId(driverId: number): Promise<Order | null> {
    return Array.from(this.orders.values()).find(
      (order) => order.driverId === driverId && order.status === "accepted"
    ) || null;
  }

  async createTruck(truckData: InsertTruck): Promise<Truck> {
    const id = this.currentTruckId++;
    const truck: Truck = { ...truckData, id, createdAt: new Date() };
    this.trucks.set(id, truck);
    return truck;
  }

  async getTrucksByDriverId(driverId: number): Promise<Truck[]> {
    return Array.from(this.trucks.values()).filter(
      (truck) => truck.driverId === driverId
    );
  }

  async updateDriverStatus(driverId: number, isOnline: boolean): Promise<User> {
    const user = this.users.get(driverId);
    if (!user) throw new Error("Driver not found");
    const updatedUser = { ...user, isOnline };
    this.users.set(driverId, updatedUser);
    return updatedUser;
  }
}

export const storage = process.env.DATABASE_URL
  ? new DatabaseStorage()
  : new MemStorage();