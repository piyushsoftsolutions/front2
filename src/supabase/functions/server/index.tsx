import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import auth from "./auth.ts";
import companies from "./companies.ts";
import divisions from "./divisions.ts";
import customers from "./customers.ts";
import products from "./products.ts";
import masters from "./masters.ts";
import numbering from "./numbering.ts";
import transactions from "./transactions.ts";
import { seedDatabase } from "./seed.ts";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "apikey"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

// Health check endpoint
app.get("/make-server-422fadbf/health", (c) => {
  return c.json({ status: "ok" });
});

// Seed database endpoint (for testing)
app.post("/make-server-422fadbf/api/seed", async (c) => {
  try {
    const result = await seedDatabase();
    return c.json(result);
  } catch (error: any) {
    console.error('Seed error:', error);
    return c.json({ 
      success: false, 
      error: error.message || 'Failed to seed database' 
    }, 500);
  }
});

// Mount route handlers
app.route("/make-server-422fadbf/api/auth", auth);
app.route("/make-server-422fadbf/api/companies", companies);
app.route("/make-server-422fadbf/api/divisions", divisions);
app.route("/make-server-422fadbf/api/customers", customers);
app.route("/make-server-422fadbf/api/products", products);
app.route("/make-server-422fadbf/api/numbering", numbering);
app.route("/make-server-422fadbf/api", transactions);
app.route("/make-server-422fadbf/api", masters);

// 404 handler
app.notFound((c) => {
  return c.json({ error: "Not Found" }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error(`Server error: ${err.message}`);
  return c.json({ error: "Internal Server Error" }, 500);
});

Deno.serve(app.fetch);