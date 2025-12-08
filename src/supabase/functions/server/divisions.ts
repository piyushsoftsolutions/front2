/**
 * Divisions Routes
 * Handles CRUD operations for divisions
 */

import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const divisions = new Hono();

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
 * GET /api/divisions
 * Get all divisions (optionally filtered by company)
 */
divisions.get("/", authMiddleware, async (c) => {
  try {
    const companyId = c.req.query("companyId");
    const search = c.req.query("search") || "";
    const status = c.req.query("status") || "all";

    // Get divisions
    let divisionsData;
    if (companyId) {
      divisionsData = await kv.getByPrefix(`division:${companyId}:`);
    } else {
      divisionsData = await kv.getByPrefix("division:");
    }

    let filteredDivisions = divisionsData;

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filteredDivisions = filteredDivisions.filter((division: any) =>
        division.name?.toLowerCase().includes(searchLower) ||
        division.code?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by status
    if (status !== "all") {
      const isActive = status === "active";
      filteredDivisions = filteredDivisions.filter(
        (division: any) => division.isActive === isActive
      );
    }

    // Sort by name
    filteredDivisions.sort((a: any, b: any) => 
      (a.name || "").localeCompare(b.name || "")
    );

    return c.json({
      data: filteredDivisions,
      total: filteredDivisions.length,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching divisions: ${message}`);
    return c.json({ error: "Failed to fetch divisions" }, 500);
  }
});

/**
 * GET /api/divisions/by-company/:companyId
 * Get all divisions for a specific company
 */
divisions.get("/by-company/:companyId", authMiddleware, async (c) => {
  try {
    const companyId = c.req.param("companyId");

    // Verify company exists
    const company = await kv.get(`company:${companyId}`);
    if (!company) {
      return c.json({ error: "Company not found" }, 404);
    }

    // Get divisions for this company
    const divisionsData = await kv.getByPrefix(`division:${companyId}:`);

    // Filter active divisions
    const activeDivisions = divisionsData.filter(
      (division: any) => division.isActive !== false
    );

    // Sort by name
    activeDivisions.sort((a: any, b: any) => 
      (a.name || "").localeCompare(b.name || "")
    );

    return c.json({
      data: activeDivisions,
      total: activeDivisions.length,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching divisions by company: ${message}`);
    return c.json({ error: "Failed to fetch divisions" }, 500);
  }
});

/**
 * GET /api/divisions/:id
 * Get a specific division by ID
 */
divisions.get("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");

    // Search all divisions for this ID
    const allDivisions = await kv.getByPrefix("division:");
    const division = allDivisions.find((div: any) => div.id === id);

    if (!division) {
      return c.json({ error: "Division not found" }, 404);
    }

    return c.json({ data: division });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching division: ${message}`);
    return c.json({ error: "Failed to fetch division" }, 500);
  }
});

/**
 * POST /api/divisions
 * Create a new division
 */
divisions.post("/", authMiddleware, async (c) => {
  try {
    const user = c.get("user");
    const divisionData = await c.req.json();

    // Validate required fields
    if (!divisionData.name || !divisionData.code || !divisionData.companyId) {
      return c.json({ 
        error: "Name, code, and companyId are required" 
      }, 400);
    }

    // Verify company exists
    const company = await kv.get(`company:${divisionData.companyId}`);
    if (!company) {
      return c.json({ error: "Company not found" }, 404);
    }

    // Check if code already exists within company
    const existingDivisions = await kv.getByPrefix(
      `division:${divisionData.companyId}:`
    );
    const codeExists = existingDivisions.some(
      (division: any) => division.code === divisionData.code
    );

    if (codeExists) {
      return c.json({ error: "Division code already exists in this company" }, 400);
    }

    // Generate ID
    const id = crypto.randomUUID();
    
    // Create division object
    const division = {
      id,
      ...divisionData,
      isActive: divisionData.isActive ?? true,
      createdBy: user.id,
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };

    // Store in KV with company prefix
    await kv.set(`division:${divisionData.companyId}:${id}`, division);

    console.log(`Division created successfully: ${id}`);
    return c.json({ data: division }, 201);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error creating division: ${message}`);
    return c.json({ error: "Failed to create division" }, 500);
  }
});

/**
 * PUT /api/divisions/:id
 * Update an existing division
 */
divisions.put("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");
    const updateData = await c.req.json();

    // Find the division
    const allDivisions = await kv.getByPrefix("division:");
    const existingDivision = allDivisions.find((div: any) => div.id === id);
    
    if (!existingDivision) {
      return c.json({ error: "Division not found" }, 404);
    }

    const companyId = existingDivision.companyId;

    // If code is being changed, check uniqueness within company
    if (updateData.code && updateData.code !== existingDivision.code) {
      const companyDivisions = await kv.getByPrefix(`division:${companyId}:`);
      const codeExists = companyDivisions.some(
        (division: any) => division.code === updateData.code && division.id !== id
      );

      if (codeExists) {
        return c.json({ error: "Division code already exists in this company" }, 400);
      }
    }

    // Update division
    const updatedDivision = {
      ...existingDivision,
      ...updateData,
      id, // Ensure ID doesn't change
      companyId, // Ensure company doesn't change
      createdBy: existingDivision.createdBy,
      createdDate: existingDivision.createdDate,
      updatedDate: new Date().toISOString(),
    };

    await kv.set(`division:${companyId}:${id}`, updatedDivision);

    console.log(`Division updated successfully: ${id}`);
    return c.json({ data: updatedDivision });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error updating division: ${message}`);
    return c.json({ error: "Failed to update division" }, 500);
  }
});

/**
 * DELETE /api/divisions/:id
 * Delete a division (soft delete - mark as inactive)
 */
divisions.delete("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");

    // Find the division
    const allDivisions = await kv.getByPrefix("division:");
    const existingDivision = allDivisions.find((div: any) => div.id === id);
    
    if (!existingDivision) {
      return c.json({ error: "Division not found" }, 404);
    }

    const companyId = existingDivision.companyId;

    // TODO: Check if division has transactions before deleting
    // For now, just do soft delete

    // Soft delete - mark as inactive
    const updatedDivision = {
      ...existingDivision,
      isActive: false,
      deletedDate: new Date().toISOString(),
    };

    await kv.set(`division:${companyId}:${id}`, updatedDivision);

    console.log(`Division deleted (soft delete): ${id}`);
    return c.json({ message: "Division deleted successfully" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error deleting division: ${message}`);
    return c.json({ error: "Failed to delete division" }, 500);
  }
});

export default divisions;
