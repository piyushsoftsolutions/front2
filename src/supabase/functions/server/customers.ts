/**
 * Customers Routes
 * Handles CRUD operations for customers
 */

import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const customers = new Hono();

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
 * GET /api/customers
 * Get all customers (with optional search and filters)
 */
customers.get("/", authMiddleware, async (c) => {
  try {
    const search = c.req.query("search") || "";
    const status = c.req.query("status") || "all";
    const page = parseInt(c.req.query("page") || "1");
    const limit = parseInt(c.req.query("limit") || "50");

    // Get all customers from KV store
    const customersData = await kv.getByPrefix("customer:");
    
    let filteredCustomers = customersData;

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filteredCustomers = filteredCustomers.filter((customer: any) =>
        customer.name?.toLowerCase().includes(searchLower) ||
        customer.code?.toLowerCase().includes(searchLower) ||
        customer.email?.toLowerCase().includes(searchLower) ||
        customer.phone?.includes(search) ||
        customer.gstNumber?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by status
    if (status !== "all") {
      const isActive = status === "active";
      filteredCustomers = filteredCustomers.filter(
        (customer: any) => customer.isActive === isActive
      );
    }

    // Sort by name
    filteredCustomers.sort((a: any, b: any) => 
      (a.name || "").localeCompare(b.name || "")
    );

    // Pagination
    const total = filteredCustomers.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex);

    return c.json({
      data: paginatedCustomers,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching customers: ${message}`);
    return c.json({ error: "Failed to fetch customers" }, 500);
  }
});

/**
 * GET /api/customers/:id
 * Get a specific customer by ID
 */
customers.get("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");
    const customer = await kv.get(`customer:${id}`);

    if (!customer) {
      return c.json({ error: "Customer not found" }, 404);
    }

    return c.json({ data: customer });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching customer: ${message}`);
    return c.json({ error: "Failed to fetch customer" }, 500);
  }
});

/**
 * POST /api/customers
 * Create a new customer
 */
customers.post("/", authMiddleware, async (c) => {
  try {
    const user = c.get("user");
    const customerData = await c.req.json();

    // Validate required fields
    if (!customerData.name || !customerData.code) {
      return c.json({ error: "Name and code are required" }, 400);
    }

    // Check if code already exists
    const existingCustomers = await kv.getByPrefix("customer:");
    const codeExists = existingCustomers.some(
      (customer: any) => customer.code === customerData.code
    );

    if (codeExists) {
      return c.json({ error: "Customer code already exists" }, 400);
    }

    // Generate ID
    const id = crypto.randomUUID();
    
    // Create customer object
    const customer = {
      id,
      ...customerData,
      isActive: customerData.isActive ?? true,
      createdBy: user.id,
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };

    // Store in KV
    await kv.set(`customer:${id}`, customer);

    console.log(`Customer created successfully: ${id}`);
    return c.json({ data: customer }, 201);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error creating customer: ${message}`);
    return c.json({ error: "Failed to create customer" }, 500);
  }
});

/**
 * PUT /api/customers/:id
 * Update an existing customer
 */
customers.put("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");
    const updateData = await c.req.json();

    // Get existing customer
    const existingCustomer = await kv.get(`customer:${id}`);
    
    if (!existingCustomer) {
      return c.json({ error: "Customer not found" }, 404);
    }

    // If code is being changed, check uniqueness
    if (updateData.code && updateData.code !== existingCustomer.code) {
      const allCustomers = await kv.getByPrefix("customer:");
      const codeExists = allCustomers.some(
        (customer: any) => customer.code === updateData.code && customer.id !== id
      );

      if (codeExists) {
        return c.json({ error: "Customer code already exists" }, 400);
      }
    }

    // Update customer
    const updatedCustomer = {
      ...existingCustomer,
      ...updateData,
      id, // Ensure ID doesn't change
      createdBy: existingCustomer.createdBy,
      createdDate: existingCustomer.createdDate,
      updatedDate: new Date().toISOString(),
    };

    await kv.set(`customer:${id}`, updatedCustomer);

    console.log(`Customer updated successfully: ${id}`);
    return c.json({ data: updatedCustomer });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error updating customer: ${message}`);
    return c.json({ error: "Failed to update customer" }, 500);
  }
});

/**
 * DELETE /api/customers/:id
 * Delete a customer (soft delete - mark as inactive)
 */
customers.delete("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");

    // Get existing customer
    const existingCustomer = await kv.get(`customer:${id}`);
    
    if (!existingCustomer) {
      return c.json({ error: "Customer not found" }, 404);
    }

    // TODO: Check if customer has transactions before deleting

    // Soft delete - mark as inactive
    const updatedCustomer = {
      ...existingCustomer,
      isActive: false,
      deletedDate: new Date().toISOString(),
    };

    await kv.set(`customer:${id}`, updatedCustomer);

    console.log(`Customer deleted (soft delete): ${id}`);
    return c.json({ message: "Customer deleted successfully" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error deleting customer: ${message}`);
    return c.json({ error: "Failed to delete customer" }, 500);
  }
});

export default customers;
