/**
 * Products Routes
 * Handles CRUD operations for products
 */

import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const products = new Hono();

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
 * GET /api/products
 * Get all products (with optional search and filters)
 */
products.get("/", authMiddleware, async (c) => {
  try {
    const search = c.req.query("search") || "";
    const category = c.req.query("category") || "";
    const status = c.req.query("status") || "all";
    const page = parseInt(c.req.query("page") || "1");
    const limit = parseInt(c.req.query("limit") || "50");

    // Get all products from KV store
    const productsData = await kv.getByPrefix("product:");
    
    let filteredProducts = productsData;

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filteredProducts = filteredProducts.filter((product: any) =>
        product.name?.toLowerCase().includes(searchLower) ||
        product.code?.toLowerCase().includes(searchLower) ||
        product.hsnCode?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by category
    if (category) {
      filteredProducts = filteredProducts.filter(
        (product: any) => product.category === category
      );
    }

    // Filter by status
    if (status !== "all") {
      const isActive = status === "active";
      filteredProducts = filteredProducts.filter(
        (product: any) => product.isActive === isActive
      );
    }

    // Sort by name
    filteredProducts.sort((a: any, b: any) => 
      (a.name || "").localeCompare(b.name || "")
    );

    // Pagination
    const total = filteredProducts.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    return c.json({
      data: paginatedProducts,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching products: ${message}`);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
});

/**
 * GET /api/products/:id
 * Get a specific product by ID
 */
products.get("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");
    const product = await kv.get(`product:${id}`);

    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }

    return c.json({ data: product });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error fetching product: ${message}`);
    return c.json({ error: "Failed to fetch product" }, 500);
  }
});

/**
 * POST /api/products
 * Create a new product
 */
products.post("/", authMiddleware, async (c) => {
  try {
    const user = c.get("user");
    const productData = await c.req.json();

    // Validate required fields
    if (!productData.name || !productData.code) {
      return c.json({ error: "Name and code are required" }, 400);
    }

    // Check if code already exists
    const existingProducts = await kv.getByPrefix("product:");
    const codeExists = existingProducts.some(
      (product: any) => product.code === productData.code
    );

    if (codeExists) {
      return c.json({ error: "Product code already exists" }, 400);
    }

    // Generate ID
    const id = crypto.randomUUID();
    
    // Create product object with enriched fields
    const product = {
      id,
      ...productData,
      // Ensure stock fields are properly set
      stockQuantity: productData.stockQuantity || productData.openingStock || 0,
      currentStock: productData.currentStock || productData.openingStock || productData.stockQuantity || 0,
      minStock: productData.minStock || productData.reorderLevel || 0,
      // Ensure other fields have defaults
      weight: productData.weight || 0,
      weightUnit: productData.weightUnit || 'kg',
      packingUnit: productData.packingUnit || '',
      moq: productData.moq || 1,
      isActive: productData.isActive ?? true,
      createdBy: user.id,
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };

    // Store in KV
    await kv.set(`product:${id}`, product);

    console.log(`Product created successfully: ${id}`);
    return c.json({ data: product }, 201);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error creating product: ${message}`);
    return c.json({ error: "Failed to create product" }, 500);
  }
});

/**
 * PUT /api/products/:id
 * Update an existing product
 */
products.put("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");
    const updateData = await c.req.json();

    // Get existing product
    const existingProduct = await kv.get(`product:${id}`);
    
    if (!existingProduct) {
      return c.json({ error: "Product not found" }, 404);
    }

    // If code is being changed, check uniqueness
    if (updateData.code && updateData.code !== existingProduct.code) {
      const allProducts = await kv.getByPrefix("product:");
      const codeExists = allProducts.some(
        (product: any) => product.code === updateData.code && product.id !== id
      );

      if (codeExists) {
        return c.json({ error: "Product code already exists" }, 400);
      }
    }

    // Update product
    const updatedProduct = {
      ...existingProduct,
      ...updateData,
      id, // Ensure ID doesn't change
      createdBy: existingProduct.createdBy,
      createdDate: existingProduct.createdDate,
      updatedDate: new Date().toISOString(),
    };

    await kv.set(`product:${id}`, updatedProduct);

    console.log(`Product updated successfully: ${id}`);
    return c.json({ data: updatedProduct });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error updating product: ${message}`);
    return c.json({ error: "Failed to update product" }, 500);
  }
});

/**
 * DELETE /api/products/:id
 * Delete a product (soft delete - mark as inactive)
 */
products.delete("/:id", authMiddleware, async (c) => {
  try {
    const id = c.req.param("id");

    // Get existing product
    const existingProduct = await kv.get(`product:${id}`);
    
    if (!existingProduct) {
      return c.json({ error: "Product not found" }, 404);
    }

    // Soft delete - mark as inactive
    const updatedProduct = {
      ...existingProduct,
      isActive: false,
      deletedDate: new Date().toISOString(),
    };

    await kv.set(`product:${id}`, updatedProduct);

    console.log(`Product deleted (soft delete): ${id}`);
    return c.json({ message: "Product deleted successfully" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Error deleting product: ${message}`);
    return c.json({ error: "Failed to delete product" }, 500);
  }
});

export default products;