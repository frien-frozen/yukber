import { pgTable, text, serial, integer, boolean, timestamp, doublePrecision, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userTypeEnum = pgEnum("user_type", ["customer", "driver"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name"),
  phone: text("phone"),
  userType: userTypeEnum("user_type").notNull().default("customer"),
  rating: doublePrecision("rating").default(0),
  isOnline: boolean("is_online").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  fullName: true,
  phone: true,
  userType: true,
});

export const orderStatusEnum = pgEnum("order_status", ["pending", "accepted", "in_progress", "completed", "cancelled"]);
export const cargoSizeEnum = pgEnum("cargo_size", ["small", "medium", "large"]);

export const orders = pgTable("orders", {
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
  driverPhone: text("driver_phone"),
});

export const insertOrderSchema = createInsertSchema(orders).pick({
  customerId: true,
  pickupLocation: true,
  dropoffLocation: true,
  cargoDescription: true,
  cargoSize: true,
  scheduledDate: true,
});

export const trucks = pgTable("trucks", {
  id: serial("id").primaryKey(),
  driverId: integer("driver_id").notNull().references(() => users.id),
  model: text("model").notNull(),
  licensePlate: text("license_plate").notNull(),
  capacity: integer("capacity").notNull(),
  year: integer("year").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTruckSchema = createInsertSchema(trucks).pick({
  driverId: true,
  model: true,
  licensePlate: true,
  capacity: true,
  year: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export type InsertTruck = z.infer<typeof insertTruckSchema>;
export type Truck = typeof trucks.$inferSelect;
