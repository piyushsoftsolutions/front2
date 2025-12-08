/**
 * Transactions Routes
 * Handles CRUD operations for transaction entities
 * Includes: Sales Orders, Purchase Orders, Sales Returns, Purchase Returns, Delivery Challans, Material Receipts
 */

import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const transactions = new Hono();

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
 * Generic CRUD handlers for transaction data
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
        item.orderNumber?.toLowerCase().includes(searchLower) ||
        item.customerName?.toLowerCase().includes(searchLower) ||
        item.supplierName?.toLowerCase().includes(searchLower) ||
        item.documentNumber?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by status
    if (status !== "all") {
      filtered = filtered.filter((item: any) => item.status === status);
    }

    console.log(`Filtered to ${filtered.length} ${entityType}s`);

    // Sort by date (newest first)
    filtered.sort((a: any, b: any) => {
      const dateA = new Date(a.date || a.createdAt || 0);
      const dateB = new Date(b.date || b.createdAt || 0);
      return dateB.getTime() - dateA.getTime();
    });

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
    console.log(`Fetching ${entityType} with id: ${id}`);
    
    const data = await kv.get(`${entityType}:${id}`);
    
    if (!data) {
      console.log(`${entityType} not found: ${id}`);
      return c.json({ error: `${entityType} not found` }, 404);
    }
    
    console.log(`Found ${entityType}:`, id);
    return c.json({ data });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(`❌ Error fetching ${entityType}:`, message);
    return c.json({ 
      error: `Failed to fetch ${entityType}: ${message}` 
    }, 500);
  }
};

// CREATE one item
const createOne = async (c: any, entityType: string) => {
  try {
    const body = await c.req.json();
    console.log(`Creating ${entityType}:`, body);
    
    const id = body.id || `${entityType.toUpperCase()}-${Date.now()}`;
    const timestamp = new Date().toISOString();
    
    const data = {
      ...body,
      id,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    
    await kv.set(`${entityType}:${id}`, data);
    console.log(`✓ Created ${entityType}:`, id);
    
    return c.json({ data }, 201);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(`❌ Error creating ${entityType}:`, message);
    return c.json({ 
      error: `Failed to create ${entityType}: ${message}` 
    }, 500);
  }
};

// UPDATE one item
const updateOne = async (c: any, entityType: string) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    console.log(`Updating ${entityType} ${id}:`, body);
    
    const existing = await kv.get(`${entityType}:${id}`);
    
    if (!existing) {
      console.log(`${entityType} not found for update: ${id}`);
      return c.json({ error: `${entityType} not found` }, 404);
    }
    
    const data = {
      ...existing,
      ...body,
      id,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`${entityType}:${id}`, data);
    console.log(`✓ Updated ${entityType}:`, id);
    
    return c.json({ data });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(`❌ Error updating ${entityType}:`, message);
    return c.json({ 
      error: `Failed to update ${entityType}: ${message}` 
    }, 500);
  }
};

// DELETE one item
const deleteOne = async (c: any, entityType: string) => {
  try {
    const id = c.req.param("id");
    console.log(`Deleting ${entityType}: ${id}`);
    
    const existing = await kv.get(`${entityType}:${id}`);
    
    if (!existing) {
      console.log(`${entityType} not found for deletion: ${id}`);
      return c.json({ error: `${entityType} not found` }, 404);
    }
    
    await kv.del(`${entityType}:${id}`);
    console.log(`✓ Deleted ${entityType}:`, id);
    
    return c.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error(`❌ Error deleting ${entityType}:`, message);
    return c.json({ 
      error: `Failed to delete ${entityType}: ${message}` 
    }, 500);
  }
};

// ===================================
// SALES ORDERS ROUTES
// ===================================
transactions.get("/sales-orders", authMiddleware, (c) => getAll(c, "sales-order"));
transactions.get("/sales-orders/:id", authMiddleware, (c) => getOne(c, "sales-order"));
transactions.post("/sales-orders", authMiddleware, (c) => createOne(c, "sales-order"));
transactions.put("/sales-orders/:id", authMiddleware, (c) => updateOne(c, "sales-order"));
transactions.delete("/sales-orders/:id", authMiddleware, (c) => deleteOne(c, "sales-order"));

// ===================================
// PURCHASE ORDERS ROUTES
// ===================================
transactions.get("/purchase-orders", authMiddleware, (c) => getAll(c, "purchase-order"));
transactions.get("/purchase-orders/:id", authMiddleware, (c) => getOne(c, "purchase-order"));
transactions.post("/purchase-orders", authMiddleware, (c) => createOne(c, "purchase-order"));
transactions.put("/purchase-orders/:id", authMiddleware, (c) => updateOne(c, "purchase-order"));
transactions.delete("/purchase-orders/:id", authMiddleware, (c) => deleteOne(c, "purchase-order"));

// ===================================
// SALES RETURNS ROUTES
// ===================================
transactions.get("/sales-returns", authMiddleware, (c) => getAll(c, "sales-return"));
transactions.get("/sales-returns/:id", authMiddleware, (c) => getOne(c, "sales-return"));
transactions.post("/sales-returns", authMiddleware, (c) => createOne(c, "sales-return"));
transactions.put("/sales-returns/:id", authMiddleware, (c) => updateOne(c, "sales-return"));
transactions.delete("/sales-returns/:id", authMiddleware, (c) => deleteOne(c, "sales-return"));

// ===================================
// PURCHASE RETURNS ROUTES
// ===================================
transactions.get("/purchase-returns", authMiddleware, (c) => getAll(c, "purchase-return"));
transactions.get("/purchase-returns/:id", authMiddleware, (c) => getOne(c, "purchase-return"));
transactions.post("/purchase-returns", authMiddleware, (c) => createOne(c, "purchase-return"));
transactions.put("/purchase-returns/:id", authMiddleware, (c) => updateOne(c, "purchase-return"));
transactions.delete("/purchase-returns/:id", authMiddleware, (c) => deleteOne(c, "purchase-return"));

// ===================================
// DELIVERY CHALLANS ROUTES
// ===================================
transactions.get("/outward-challan", authMiddleware, (c) => getAll(c, "delivery-challan"));
transactions.get("/outward-challan/:id", authMiddleware, (c) => getOne(c, "delivery-challan"));
transactions.post("/outward-challan", authMiddleware, (c) => createOne(c, "delivery-challan"));
transactions.put("/outward-challan/:id", authMiddleware, (c) => updateOne(c, "delivery-challan"));
transactions.delete("/outward-challan/:id", authMiddleware, (c) => deleteOne(c, "delivery-challan"));

// ===================================
// MATERIAL RECEIPTS ROUTES
// ===================================
transactions.get("/inward-challan", authMiddleware, (c) => getAll(c, "material-receipt"));
transactions.get("/inward-challan/:id", authMiddleware, (c) => getOne(c, "material-receipt"));
transactions.post("/inward-challan", authMiddleware, (c) => createOne(c, "material-receipt"));
transactions.put("/inward-challan/:id", authMiddleware, (c) => updateOne(c, "material-receipt"));
transactions.delete("/inward-challan/:id", authMiddleware, (c) => deleteOne(c, "material-receipt"));

// ===================================
// INVOICES ROUTES
// ===================================
transactions.get("/invoices", authMiddleware, (c) => getAll(c, "invoice"));
transactions.get("/invoices/:id", authMiddleware, (c) => getOne(c, "invoice"));
transactions.post("/invoices", authMiddleware, (c) => createOne(c, "invoice"));
transactions.put("/invoices/:id", authMiddleware, (c) => updateOne(c, "invoice"));
transactions.delete("/invoices/:id", authMiddleware, (c) => deleteOne(c, "invoice"));

// ===================================
// PURCHASES ROUTES
// ===================================
transactions.get("/purchases", authMiddleware, (c) => getAll(c, "purchase"));
transactions.get("/purchases/:id", authMiddleware, (c) => getOne(c, "purchase"));
transactions.post("/purchases", authMiddleware, (c) => createOne(c, "purchase"));
transactions.put("/purchases/:id", authMiddleware, (c) => updateOne(c, "purchase"));
transactions.delete("/purchases/:id", authMiddleware, (c) => deleteOne(c, "purchase"));

// ===================================
// VOUCHERS ROUTES
// ===================================
transactions.get("/vouchers", authMiddleware, (c) => getAll(c, "voucher"));
transactions.get("/vouchers/:id", authMiddleware, (c) => getOne(c, "voucher"));
transactions.post("/vouchers", authMiddleware, (c) => createOne(c, "voucher"));
transactions.put("/vouchers/:id", authMiddleware, (c) => updateOne(c, "voucher"));
transactions.delete("/vouchers/:id", authMiddleware, (c) => deleteOne(c, "voucher"));

// ===================================
// EXPORT INVOICES ROUTES
// ===================================
transactions.get("/export-invoices", authMiddleware, (c) => getAll(c, "export-invoice"));
transactions.get("/export-invoices/:id", authMiddleware, (c) => getOne(c, "export-invoice"));
transactions.post("/export-invoices", authMiddleware, (c) => createOne(c, "export-invoice"));
transactions.put("/export-invoices/:id", authMiddleware, (c) => updateOne(c, "export-invoice"));
transactions.delete("/export-invoices/:id", authMiddleware, (c) => deleteOne(c, "export-invoice"));

// ===================================
// IMPORT PURCHASES ROUTES
// ===================================
transactions.get("/import-purchases", authMiddleware, (c) => getAll(c, "import-purchase"));
transactions.get("/import-purchases/:id", authMiddleware, (c) => getOne(c, "import-purchase"));
transactions.post("/import-purchases", authMiddleware, (c) => createOne(c, "import-purchase"));
transactions.put("/import-purchases/:id", authMiddleware, (c) => updateOne(c, "import-purchase"));
transactions.delete("/import-purchases/:id", authMiddleware, (c) => deleteOne(c, "import-purchase"));

export default transactions;
