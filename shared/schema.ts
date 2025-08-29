import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const restaurants = pgTable("restaurants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  settings: jsonb("settings").default({}),
  metrics: jsonb("metrics").default({}),
  created_at: timestamp("created_at").defaultNow(),
});

export const customers = pgTable("customers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email"),
  phone: text("phone"),
  name: text("name").notNull(),
  device_fingerprint: text("device_fingerprint"),
  profile: jsonb("profile").default({}),
  history: jsonb("history").default([]),
  created_at: timestamp("created_at").defaultNow(),
});

export const dishes = pgTable("dishes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  restaurant_id: varchar("restaurant_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  image_url: text("image_url"),
  stock: integer("stock").default(0),
  is_available: boolean("is_available").default(true),
  ai_tags: jsonb("ai_tags").default([]),
  created_at: timestamp("created_at").defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customer_id: varchar("customer_id").notNull(),
  restaurant_id: varchar("restaurant_id").notNull(),
  date: timestamp("date").notNull(),
  guests: integer("guests").notNull(),
  table_number: integer("table_number"),
  status: text("status").notNull().default("pending"),
  special_requests: text("special_requests"),
  ai_score: decimal("ai_score", { precision: 5, scale: 2 }),
  created_at: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  customer_id: varchar("customer_id").notNull(),
  restaurant_id: varchar("restaurant_id").notNull(),
  items: jsonb("items").notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  ai_recommendations: jsonb("ai_recommendations").default([]),
  created_at: timestamp("created_at").defaultNow(),
});

export const ai_decisions = pgTable("ai_decisions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  module: text("module").notNull(),
  decision_type: text("decision_type").notNull(),
  input_data: jsonb("input_data").notNull(),
  output_decision: jsonb("output_decision").notNull(),
  performance_metrics: jsonb("performance_metrics").default({}),
  restaurant_id: varchar("restaurant_id").notNull(),
  created_at: timestamp("created_at").defaultNow(),
});

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertRestaurantSchema = createInsertSchema(restaurants).pick({
  name: true,
  settings: true,
  metrics: true,
});

export const insertCustomerSchema = createInsertSchema(customers).pick({
  email: true,
  phone: true,
  name: true,
  device_fingerprint: true,
  profile: true,
});

export const insertDishSchema = createInsertSchema(dishes).pick({
  restaurant_id: true,
  name: true,
  description: true,
  price: true,
  category: true,
  image_url: true,
  stock: true,
  is_available: true,
  ai_tags: true,
});

export const insertBookingSchema = createInsertSchema(bookings).pick({
  customer_id: true,
  restaurant_id: true,
  date: true,
  guests: true,
  table_number: true,
  status: true,
  special_requests: true,
});

export const insertOrderSchema = createInsertSchema(orders).pick({
  customer_id: true,
  restaurant_id: true,
  items: true,
  total: true,
  status: true,
});

export const insertAiDecisionSchema = createInsertSchema(ai_decisions).pick({
  module: true,
  decision_type: true,
  input_data: true,
  output_decision: true,
  performance_metrics: true,
  restaurant_id: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Restaurant = typeof restaurants.$inferSelect;
export type InsertRestaurant = z.infer<typeof insertRestaurantSchema>;
export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type Dish = typeof dishes.$inferSelect;
export type InsertDish = z.infer<typeof insertDishSchema>;
export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type AiDecision = typeof ai_decisions.$inferSelect;
export type InsertAiDecision = z.infer<typeof insertAiDecisionSchema>;
