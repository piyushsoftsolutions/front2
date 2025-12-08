/**
 * Companies Routes
 * Handles CRUD operations for companies
 */

import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const companies = new Hono();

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

  // Store user in context for later use
  c.set("user", user);
  await next();
};

/**
 * GET /api/companies
 * Get all companies (with optional search)
 */
companies.get("/", authMiddleware, async (c) => {
  try {
    const search = c.req.query("search") || "";
    const status = c.req.query("status") || "all";

    // Get all companies from KV store
    const companiesData = await kv.getByPrefix("company:");
    
    let filteredCompanies = companiesData;

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filteredCompanies = filteredCompanies.filter((company: any) =>
        company.name?.toLowerCase().includes(searchLower) ||
        company.code?.toLowerCase().includes(searchLower) ||
        company.gstNumber?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by status
    if (status !== "all") {
      const isActive = status === "active";
      filteredCompanies = filteredCompanies.filter(
        (company: any) => company.isActive === isActive
      );
    }

    // Sort by name
    filteredCompanies.sort((a: any, b: any) => 
      (a.name || "").localeCompare(b.name || "")
    );

    return c.json({
      data: filteredCompanies,
      total: filteredCompanies.length,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching companies: ${message}`);
    return c.json({ error: "Failed to fetch companies" }, 500);
  }
});

/**
 * GET /api/companies/:id
 * Get a specific company by ID
 */
companies.get("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");
    const company = await kv.get(`company:${id}`);

    if (!company) {
      return c.json({ error: "Company not found" }, 404);
    }

    return c.json({ data: company });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching company: ${message}`);
    return c.json({ error: "Failed to fetch company" }, 500);
  }
});

/**
 * POST /api/companies
 * Create a new company
 */
companies.post("/", authMiddleware, async (c) => {
  try {
    const user = c.get("user");
    const companyData = await c.req.json();

    // Validate required fields
    if (!companyData.name || !companyData.code) {
      return c.json({ error: "Name and code are required" }, 400);
    }

    // Check if code already exists
    const existingCompanies = await kv.getByPrefix("company:");
    const codeExists = existingCompanies.some(
      (company: any) => company.code === companyData.code
    );

    if (codeExists) {
      return c.json({ error: "Company code already exists" }, 400);
    }

    // Generate ID
    const id = crypto.randomUUID();
    
    // Create company object
    const company = {
      id,
      ...companyData,
      isActive: companyData.isActive ?? true,
      createdBy: user.id,
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };

    // Store in KV
    await kv.set(`company:${id}`, company);

    console.log(`Company created successfully: ${id}`);
    return c.json({ data: company }, 201);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error creating company: ${message}`);
    return c.json({ error: "Failed to create company" }, 500);
  }
});

/**
 * PUT /api/companies/:id
 * Update an existing company
 */
companies.put("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");
    const updateData = await c.req.json();

    // Get existing company
    const existingCompany = await kv.get(`company:${id}`);
    
    if (!existingCompany) {
      return c.json({ error: "Company not found" }, 404);
    }

    // If code is being changed, check uniqueness
    if (updateData.code && updateData.code !== existingCompany.code) {
      const allCompanies = await kv.getByPrefix("company:");
      const codeExists = allCompanies.some(
        (company: any) => company.code === updateData.code && company.id !== id
      );

      if (codeExists) {
        return c.json({ error: "Company code already exists" }, 400);
      }
    }

    // Update company
    const updatedCompany = {
      ...existingCompany,
      ...updateData,
      id, // Ensure ID doesn't change
      createdBy: existingCompany.createdBy, // Preserve creator
      createdDate: existingCompany.createdDate, // Preserve creation date
      updatedDate: new Date().toISOString(),
    };

    await kv.set(`company:${id}`, updatedCompany);

    console.log(`Company updated successfully: ${id}`);
    return c.json({ data: updatedCompany });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error updating company: ${message}`);
    return c.json({ error: "Failed to update company" }, 500);
  }
});

/**
 * DELETE /api/companies/:id
 * Delete a company (soft delete - mark as inactive)
 */
companies.delete("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");

    // Get existing company
    const existingCompany = await kv.get(`company:${id}`);
    
    if (!existingCompany) {
      return c.json({ error: "Company not found" }, 404);
    }

    // Check if company has divisions
    const divisions = await kv.getByPrefix(`division:${id}:`);
    if (divisions.length > 0) {
      return c.json({ 
        error: "Cannot delete company with existing divisions. Delete divisions first." 
      }, 400);
    }

    // Soft delete - mark as inactive
    const updatedCompany = {
      ...existingCompany,
      isActive: false,
      deletedDate: new Date().toISOString(),
    };

    await kv.set(`company:${id}`, updatedCompany);

    console.log(`Company deleted (soft delete): ${id}`);
    return c.json({ message: "Company deleted successfully" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error deleting company: ${message}`);
    return c.json({ error: "Failed to delete company" }, 500);
  }
});

export default companies;
