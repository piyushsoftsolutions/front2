import { Hono } from "npm:hono";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Numbering series interface
interface NumberingSeries {
  id: string;
  description: string;
  book: string;
  type: 'Auto' | 'Manual';
  startNo: number;
  endNo: number;
  currentNo: number;
  restart: 'Daily' | 'Monthly' | 'Yearly' | 'Never';
  lockDate?: string;
  active: boolean;
  division: string;
  items: 'With Packing' | 'Without Packing' | 'Both';
  cashCredit: 'Cash Only' | 'Credit Only' | 'Both';
  moduleType: string; // e.g., 'purchase-order', 'sales-invoice', etc.
}

// Document type configurations (fallback if no series configured)
const documentTypes = {
  'purchase-order': { prefix: 'PO', length: 6 },
  'sales-order': { prefix: 'SO', length: 6 },
  'invoice': { prefix: 'INV', length: 6 },
  'purchase': { prefix: 'PI', length: 6 },
  'sales-invoice': { prefix: 'SI', length: 6 },
  'purchase-return': { prefix: 'PR', length: 6 },
  'sales-return': { prefix: 'SR', length: 6 },
  'material-receipt': { prefix: 'MR', length: 6 },
  'outward-challan': { prefix: 'OC', length: 6 },
  'vehicle-in': { prefix: 'VI', length: 6 },
  'payment': { prefix: 'PMT', length: 6 },
  'receipt': { prefix: 'RCP', length: 6 },
  'journal': { prefix: 'JV', length: 6 },
  'contra': { prefix: 'CON', length: 6 },
  'credit-note': { prefix: 'CN', length: 6 },
  'debit-note': { prefix: 'DN', length: 6 },
  'quotation': { prefix: 'QT', length: 6 },
  'proforma': { prefix: 'PF', length: 6 },
  'expense': { prefix: 'EXP', length: 6 },
};

/**
 * Get all numbering configurations
 * GET /numbering/config
 */
app.get("/config", (c) => {
  return c.json({
    success: true,
    data: documentTypes,
  });
});

/**
 * Get all numbering series
 * GET /numbering/series
 * Query params:
 *   - moduleType (optional): Filter by module type
 *   - divisionId (optional): Filter by division
 */
app.get("/series", async (c) => {
  try {
    const moduleType = c.req.query("moduleType");
    const divisionId = c.req.query("divisionId");
    
    // Get all series from KV store
    const allSeries = await kv.getByPrefix("numbering:series:");
    const series: NumberingSeries[] = allSeries.map((s: any) => JSON.parse(s));
    
    // Filter by moduleType and divisionId if provided
    let filteredSeries = series.filter(s => s.active);
    
    if (moduleType) {
      filteredSeries = filteredSeries.filter(s => s.moduleType === moduleType);
    }
    
    if (divisionId) {
      filteredSeries = filteredSeries.filter(s => s.division === divisionId || s.division === 'all');
    }
    
    return c.json({
      success: true,
      data: filteredSeries,
    });
  } catch (error: any) {
    console.error("Error fetching numbering series:", error);
    return c.json({ 
      success: false, 
      error: error.message || "Failed to fetch numbering series" 
    }, 500);
  }
});

/**
 * Create or update a numbering series
 * POST /numbering/series
 * Body: NumberingSeries object
 */
app.post("/series", async (c) => {
  try {
    const series: NumberingSeries = await c.req.json();
    
    if (!series.id) {
      series.id = `series_${Date.now()}`;
    }
    
    const key = `numbering:series:${series.id}`;
    await kv.set(key, JSON.stringify(series));
    
    return c.json({
      success: true,
      message: "Numbering series saved successfully",
      data: series,
    });
  } catch (error: any) {
    console.error("Error saving numbering series:", error);
    return c.json({ 
      success: false, 
      error: error.message || "Failed to save numbering series" 
    }, 500);
  }
});

/**
 * Delete a numbering series
 * DELETE /numbering/series/:id
 */
app.delete("/series/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const key = `numbering:series:${id}`;
    
    await kv.del(key);
    
    return c.json({
      success: true,
      message: "Numbering series deleted successfully",
    });
  } catch (error: any) {
    console.error("Error deleting numbering series:", error);
    return c.json({ 
      success: false, 
      error: error.message || "Failed to delete numbering series" 
    }, 500);
  }
});

/**
 * Get next number based on series configuration
 * GET /numbering/series/next
 * Query params:
 *   - seriesId: The series ID to use
 */
app.get("/series/next", async (c) => {
  try {
    const seriesId = c.req.query("seriesId");
    
    if (!seriesId) {
      return c.json({
        success: false,
        error: "Series ID is required",
      }, 400);
    }
    
    // Get series configuration
    const seriesKey = `numbering:series:${seriesId}`;
    const seriesData = await kv.get(seriesKey);
    
    if (!seriesData) {
      return c.json({
        success: false,
        error: "Numbering series not found",
      }, 404);
    }
    
    const series: NumberingSeries = JSON.parse(seriesData);
    
    if (!series.active) {
      return c.json({
        success: false,
        error: "Numbering series is not active",
      }, 400);
    }
    
    if (series.type === 'Manual') {
      return c.json({
        success: true,
        data: {
          type: 'Manual',
          book: series.book,
          message: 'Manual entry required',
        },
      });
    }
    
    // Check if we need to restart numbering
    const shouldRestart = checkRestart(series);
    if (shouldRestart) {
      series.currentNo = series.startNo;
    } else {
      series.currentNo += 1;
    }
    
    // Check if we've exceeded the end number
    if (series.currentNo > series.endNo) {
      return c.json({
        success: false,
        error: `Numbering series exhausted. Maximum number ${series.endNo} reached.`,
      }, 400);
    }
    
    // Format the number
    const formattedNumber = `${series.book}-${series.currentNo.toString().padStart(6, '0')}`;
    
    // Update the series
    await kv.set(seriesKey, JSON.stringify(series));
    
    return c.json({
      success: true,
      data: {
        number: formattedNumber,
        sequence: series.currentNo,
        book: series.book,
        type: 'Auto',
        seriesId: series.id,
        description: series.description,
      },
    });
  } catch (error: any) {
    console.error("Error generating next number from series:", error);
    return c.json({ 
      success: false, 
      error: error.message || "Failed to generate number" 
    }, 500);
  }
});

/**
 * Helper function to check if numbering should restart
 */
function checkRestart(series: NumberingSeries): boolean {
  if (series.restart === 'Never') return false;
  
  const now = new Date();
  const lockDate = series.lockDate ? new Date(series.lockDate) : null;
  
  if (!lockDate) return false;
  
  switch (series.restart) {
    case 'Daily':
      return now.getDate() !== lockDate.getDate() ||
             now.getMonth() !== lockDate.getMonth() ||
             now.getFullYear() !== lockDate.getFullYear();
    
    case 'Monthly':
      return now.getMonth() !== lockDate.getMonth() ||
             now.getFullYear() !== lockDate.getFullYear();
    
    case 'Yearly':
      // Check if financial year has changed
      const nowFY = getCurrentFinancialYear();
      const lockFY = getFinancialYearForDate(lockDate);
      return nowFY !== lockFY;
    
    default:
      return false;
  }
}

/**
 * Helper function to get financial year for a specific date
 */
function getFinancialYearForDate(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth();
  
  if (month < 3) {
    return `${year - 1}-${year.toString().slice(-2)}`;
  } else {
    return `${year}-${(year + 1).toString().slice(-2)}`;
  }
}

/**
 * Helper function to get current financial year
 */
function getCurrentFinancialYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-11
  
  // Financial year starts in April (month 3)
  if (month < 3) {
    // Jan-Mar: Previous year to current year
    return `${year - 1}-${year.toString().slice(-2)}`;
  } else {
    // Apr-Dec: Current year to next year
    return `${year}-${(year + 1).toString().slice(-2)}`;
  }
}

/**
 * Simple numbering (fallback) - Get next number for a document type
 * GET /numbering/next/:type
 * Query params: 
 *   - companyId (optional): Company ID for company-specific numbering
 *   - divisionId (optional): Division ID for division-specific numbering
 *   - financialYear (optional): Financial year (e.g., "2024-25")
 */
app.get("/next/:type", async (c) => {
  try {
    const type = c.req.param("type");
    const companyId = c.req.query("companyId") || "default";
    const divisionId = c.req.query("divisionId") || "default";
    const financialYear = c.req.query("financialYear") || getCurrentFinancialYear();

    if (!documentTypes[type]) {
      return c.json({ 
        success: false, 
        error: `Invalid document type: ${type}` 
      }, 400);
    }

    const config = documentTypes[type];
    const key = `numbering:${type}:${companyId}:${divisionId}:${financialYear}`;
    
    // Get current number
    const current = await kv.get(key);
    const currentNumber = current ? parseInt(current) : 0;
    const nextNumber = currentNumber + 1;
    
    // Update the number in database
    await kv.set(key, nextNumber.toString());
    
    // Format the number
    const formattedNumber = `${config.prefix}-${nextNumber.toString().padStart(config.length, '0')}`;
    
    return c.json({
      success: true,
      data: {
        number: formattedNumber,
        sequence: nextNumber,
        prefix: config.prefix,
        type,
        companyId,
        divisionId,
        financialYear,
      },
    });
  } catch (error: any) {
    console.error("Error generating next number:", error);
    return c.json({ 
      success: false, 
      error: error.message || "Failed to generate number" 
    }, 500);
  }
});

/**
 * Get current number for a document type (without incrementing)
 * GET /numbering/current/:type
 */
app.get("/current/:type", async (c) => {
  try {
    const type = c.req.param("type");
    const companyId = c.req.query("companyId") || "default";
    const divisionId = c.req.query("divisionId") || "default";
    const financialYear = c.req.query("financialYear") || getCurrentFinancialYear();

    if (!documentTypes[type]) {
      return c.json({ 
        success: false, 
        error: `Invalid document type: ${type}` 
      }, 400);
    }

    const config = documentTypes[type];
    const key = `numbering:${type}:${companyId}:${divisionId}:${financialYear}`;
    
    const current = await kv.get(key);
    const currentNumber = current ? parseInt(current) : 0;
    
    const formattedNumber = currentNumber > 0 
      ? `${config.prefix}-${currentNumber.toString().padStart(config.length, '0')}`
      : null;
    
    return c.json({
      success: true,
      data: {
        number: formattedNumber,
        sequence: currentNumber,
        prefix: config.prefix,
        type,
      },
    });
  } catch (error: any) {
    console.error("Error getting current number:", error);
    return c.json({ 
      success: false, 
      error: error.message || "Failed to get current number" 
    }, 500);
  }
});

/**
 * Set/Reset number for a document type
 * POST /numbering/set/:type
 * Body: { number: number, companyId?, divisionId?, financialYear? }
 */
app.post("/set/:type", async (c) => {
  try {
    const type = c.req.param("type");
    const body = await c.req.json();
    const { number, companyId = "default", divisionId = "default", financialYear = getCurrentFinancialYear() } = body;

    if (!documentTypes[type]) {
      return c.json({ 
        success: false, 
        error: `Invalid document type: ${type}` 
      }, 400);
    }

    if (typeof number !== "number" || number < 0) {
      return c.json({ 
        success: false, 
        error: "Number must be a positive integer" 
      }, 400);
    }

    const key = `numbering:${type}:${companyId}:${divisionId}:${financialYear}`;
    await kv.set(key, number.toString());
    
    return c.json({
      success: true,
      message: `Number sequence set to ${number} for ${type}`,
      data: { type, number, companyId, divisionId, financialYear },
    });
  } catch (error: any) {
    console.error("Error setting number:", error);
    return c.json({ 
      success: false, 
      error: error.message || "Failed to set number" 
    }, 500);
  }
});

export default app;