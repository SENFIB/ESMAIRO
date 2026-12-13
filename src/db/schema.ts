import { integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 180 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  locale: varchar("locale", { length: 8 }).notNull().default("fa"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * Tracks email requests (Persian email-only order/contact flow) and enforces
 * a strict limit of 1 email per 24 hours per sender email and per IP address.
 */
export const orderEmailRequests = pgTable("order_email_requests", {
  id: serial("id").primaryKey(),
  senderEmail: varchar("sender_email", { length: 180 }).notNull(),
  ipHash: varchar("ip_hash", { length: 64 }).notNull(),
  itemsJson: text("items_json").notNull().default("[]"),
  locale: varchar("locale", { length: 8 }).notNull().default("fa"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/**
 * Admin-managed live overrides for template prices (Toman and USDT independently).
 */
export const templatePriceOverrides = pgTable("template_price_overrides", {
  slug: varchar("slug", { length: 160 }).primaryKey(),
  usdt: integer("usdt").notNull(),
  toman: integer("toman").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
