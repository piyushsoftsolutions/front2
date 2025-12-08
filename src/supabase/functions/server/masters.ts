/**
 * Masters Routes
 * Handles CRUD operations for all master data entities
 * Includes: Accounts, Suppliers, Brokers, Salespersons, Transport, Groups, Categories, Trucks, TDS
 */

import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";
import { seedDatabase } from "./seed.ts";

const masters = new Hono();

// Get Supabase admin client for auth verification
const getSupabaseClient = () => {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );
};

// Middleware to verify authentication
const authMiddleware = async (c: any, next: () => Promise<void>) => {
  const accessToken = c.req.header("Authorization")?.split(" ")[1];
  
  if (!accessToken) {
    return c.json({ error: "Unauthorized - No token provided" }, 401);
  }

  // Allow guest mode
  if (accessToken === "guest-token") {
    c.set("user", { id: "guest-user", email: "guest@demo.local" });
    await next();
    return;
  }

  const supabase = getSupabaseClient();
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);

  if (error || !user) {
    return c.json({ error: "Unauthorized - Invalid token" }, 401);
  }

  c.set("user", user);
  await next();
};

/**
 * Generic CRUD handlers for master data
 */

// GET all items of a type
const getAll = async (c: any, entityType: string) => {
  try {
    const search = c.req.query("search") || "";
    const status = c.req.query("status") || "all";
    const page = parseInt(c.req.query("page") || "1");
    const limit = parseInt(c.req.query("limit") || "50");

    console.log(`Fetching ${entityType}s with status=${status}, search="${search}"`);

    const data = await kv.getByPrefix(`${entityType}:`);
    
    console.log(`Found ${data.length} ${entityType}s from database`);
    
    let filtered = data;

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter((item: any) =>
        item.name?.toLowerCase().includes(searchLower) ||
        item.code?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by status
    if (status !== "all") {
      const isActive = status === "active";
      filtered = filtered.filter((item: any) => item.isActive === isActive);
    }

    console.log(`Filtered to ${filtered.length} ${entityType}s`);

    // Sort by name
    filtered.sort((a: any, b: any) => (a.name || "").localeCompare(b.name || ""));

    // Pagination
    const total = filtered.length;
    const startIndex = (page - 1) * limit;
    const paginatedData = filtered.slice(startIndex, startIndex + limit);

    return c.json({
      data: paginatedData,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(`❌ Error fetching ${entityType}s:`, message, error);
    return c.json({ 
      error: `Failed to fetch ${entityType}s: ${message}`,
      details: error instanceof Error ? error.stack : String(error)
    }, 500);
  }
};

// GET one item by ID
const getOne = async (c: any, entityType: string) => {
  try {
    const id = c.req.param("id");
    const item = await kv.get(`${entityType}:${id}`);

    if (!item) {
      return c.json({ error: `${entityType} not found` }, 404);
    }

    return c.json({ data: item });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching ${entityType}: ${message}`);
    return c.json({ error: `Failed to fetch ${entityType}` }, 500);
  }
};

// CREATE new item
const createOne = async (c: any, entityType: string) => {
  try {
    const user = c.get("user");
    const itemData = await c.req.json();

    // Validate required fields
    if (!itemData.name || !itemData.code) {
      return c.json({ error: "Name and code are required" }, 400);
    }

    // Check if code already exists
    const existing = await kv.getByPrefix(`${entityType}:`);
    const codeExists = existing.some((item: any) => item.code === itemData.code);

    if (codeExists) {
      return c.json({ error: `${entityType} code already exists` }, 400);
    }

    // Generate ID
    const id = crypto.randomUUID();
    
    // Create item
    const item = {
      id,
      ...itemData,
      isActive: itemData.isActive ?? true,
      createdBy: user.id,
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };

    await kv.set(`${entityType}:${id}`, item);

    console.log(`${entityType} created successfully: ${id}`);
    return c.json({ data: item }, 201);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error creating ${entityType}: ${message}`);
    return c.json({ error: `Failed to create ${entityType}` }, 500);
  }
};

// UPDATE existing item
const updateOne = async (c: any, entityType: string) => {
  try {
    const id = c.req.param("id");
    const updateData = await c.req.json();

    const existing = await kv.get(`${entityType}:${id}`);
    
    if (!existing) {
      return c.json({ error: `${entityType} not found` }, 404);
    }

    // If code is being changed, check uniqueness
    if (updateData.code && updateData.code !== existing.code) {
      const all = await kv.getByPrefix(`${entityType}:`);
      const codeExists = all.some(
        (item: any) => item.code === updateData.code && item.id !== id
      );

      if (codeExists) {
        return c.json({ error: `${entityType} code already exists` }, 400);
      }
    }

    // Update item
    const updated = {
      ...existing,
      ...updateData,
      id,
      createdBy: existing.createdBy,
      createdDate: existing.createdDate,
      updatedDate: new Date().toISOString(),
    };

    await kv.set(`${entityType}:${id}`, updated);

    console.log(`${entityType} updated successfully: ${id}`);
    return c.json({ data: updated });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error updating ${entityType}: ${message}`);
    return c.json({ error: `Failed to update ${entityType}` }, 500);
  }
};

// DELETE item (soft delete)
const deleteOne = async (c: any, entityType: string) => {
  try {
    const id = c.req.param("id");

    const existing = await kv.get(`${entityType}:${id}`);
    
    if (!existing) {
      return c.json({ error: `${entityType} not found` }, 404);
    }

    // Soft delete
    const updated = {
      ...existing,
      isActive: false,
      deletedDate: new Date().toISOString(),
    };

    await kv.set(`${entityType}:${id}`, updated);

    console.log(`${entityType} deleted (soft delete): ${id}`);
    return c.json({ message: `${entityType} deleted successfully` });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error deleting ${entityType}: ${message}`);
    return c.json({ error: `Failed to delete ${entityType}` }, 500);
  }
};

// Accounts routes
masters.get("/accounts", authMiddleware, (c) => getAll(c, "account"));
masters.get("/accounts/:id", authMiddleware, (c) => getOne(c, "account"));
masters.post("/accounts", authMiddleware, (c) => createOne(c, "account"));
masters.put("/accounts/:id", authMiddleware, (c) => updateOne(c, "account"));
masters.delete("/accounts/:id", authMiddleware, (c) => deleteOne(c, "account"));

// Suppliers routes
masters.get("/suppliers", authMiddleware, (c) => getAll(c, "supplier"));
masters.get("/suppliers/:id", authMiddleware, (c) => getOne(c, "supplier"));
masters.post("/suppliers", authMiddleware, (c) => createOne(c, "supplier"));
masters.put("/suppliers/:id", authMiddleware, (c) => updateOne(c, "supplier"));
masters.delete("/suppliers/:id", authMiddleware, (c) => deleteOne(c, "supplier"));

// Brokers routes
masters.get("/brokers", authMiddleware, (c) => getAll(c, "broker"));
masters.get("/brokers/:id", authMiddleware, (c) => getOne(c, "broker"));
masters.post("/brokers", authMiddleware, (c) => createOne(c, "broker"));
masters.put("/brokers/:id", authMiddleware, (c) => updateOne(c, "broker"));
masters.delete("/brokers/:id", authMiddleware, (c) => deleteOne(c, "broker"));

// Salespersons routes
masters.get("/salespersons", authMiddleware, (c) => getAll(c, "salesperson"));
masters.get("/salespersons/:id", authMiddleware, (c) => getOne(c, "salesperson"));
masters.post("/salespersons", authMiddleware, (c) => createOne(c, "salesperson"));
masters.put("/salespersons/:id", authMiddleware, (c) => updateOne(c, "salesperson"));
masters.delete("/salespersons/:id", authMiddleware, (c) => deleteOne(c, "salesperson"));

// Transport routes
masters.get("/transport", authMiddleware, (c) => getAll(c, "transport"));
masters.get("/transport/:id", authMiddleware, (c) => getOne(c, "transport"));
masters.post("/transport", authMiddleware, (c) => createOne(c, "transport"));
masters.put("/transport/:id", authMiddleware, (c) => updateOne(c, "transport"));
masters.delete("/transport/:id", authMiddleware, (c) => deleteOne(c, "transport"));

// Groups routes
masters.get("/groups", authMiddleware, (c) => getAll(c, "group"));
masters.get("/groups/:id", authMiddleware, (c) => getOne(c, "group"));
masters.post("/groups", authMiddleware, (c) => createOne(c, "group"));
masters.put("/groups/:id", authMiddleware, (c) => updateOne(c, "group"));
masters.delete("/groups/:id", authMiddleware, (c) => deleteOne(c, "group"));

// Categories routes
masters.get("/categories", authMiddleware, (c) => getAll(c, "category"));
masters.get("/categories/:id", authMiddleware, (c) => getOne(c, "category"));
masters.post("/categories", authMiddleware, (c) => createOne(c, "category"));
masters.put("/categories/:id", authMiddleware, (c) => updateOne(c, "category"));
masters.delete("/categories/:id", authMiddleware, (c) => deleteOne(c, "category"));

// Trucks routes
masters.get("/trucks", authMiddleware, (c) => getAll(c, "truck"));
masters.get("/trucks/:id", authMiddleware, (c) => getOne(c, "truck"));
masters.post("/trucks", authMiddleware, (c) => createOne(c, "truck"));
masters.put("/trucks/:id", authMiddleware, (c) => updateOne(c, "truck"));
masters.delete("/trucks/:id", authMiddleware, (c) => deleteOne(c, "truck"));

// TDS routes
masters.get("/tds", authMiddleware, (c) => getAll(c, "tds"));
masters.get("/tds/:id", authMiddleware, (c) => getOne(c, "tds"));
masters.post("/tds", authMiddleware, (c) => createOne(c, "tds"));
masters.put("/tds/:id", authMiddleware, (c) => updateOne(c, "tds"));
masters.delete("/tds/:id", authMiddleware, (c) => deleteOne(c, "tds"));

// Users routes
masters.get("/users", authMiddleware, (c) => getAll(c, "user"));
masters.get("/users/:id", authMiddleware, (c) => getOne(c, "user"));
masters.post("/users", authMiddleware, (c) => createOne(c, "user"));
masters.put("/users/:id", authMiddleware, (c) => updateOne(c, "user"));
masters.delete("/users/:id", authMiddleware, (c) => deleteOne(c, "user"));

// Projects routes
masters.get("/projects", authMiddleware, (c) => getAll(c, "project"));
masters.get("/projects/:id", authMiddleware, (c) => getOne(c, "project"));
masters.post("/projects", authMiddleware, (c) => createOne(c, "project"));
masters.put("/projects/:id", authMiddleware, (c) => updateOne(c, "project"));
masters.delete("/projects/:id", authMiddleware, (c) => deleteOne(c, "project"));

// Seed database endpoint (for testing) - no auth required
masters.post("/seed", async (c) => {
  try {
    console.log('🌱 Seed endpoint called from masters route');
    const result = await seedDatabase();
    console.log('✅ Seed completed successfully');
    return c.json(result);
  } catch (error: any) {
    console.error('❌ Seed error:', error);
    return c.json({ 
      success: false, 
      error: error.message || 'Failed to seed database' 
    }, 500);
  }
});

export default masters;