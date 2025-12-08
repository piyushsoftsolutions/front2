/**
 * File Parser Utilities
 * Supports: CSV, Excel, JSON, XML
 */

import * as XLSX from 'xlsx';

export class FileParser {
  /**
   * Parse CSV file
   */
  static async parseCSV(file: File): Promise<Record<string, any>[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string;
          const rows = text.split('\n').filter(row => row.trim());
          
          if (rows.length === 0) {
            reject(new Error('Empty CSV file'));
            return;
          }
          
          // Parse header
          const headers = this.parseCSVRow(rows[0]);
          
          // Parse data rows
          const data = rows.slice(1).map((row, index) => {
            const values = this.parseCSVRow(row);
            const record: Record<string, any> = {};
            
            headers.forEach((header, i) => {
              record[header] = values[i] || '';
            });
            
            return record;
          });
          
          resolve(data);
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read CSV file'));
      reader.readAsText(file);
    });
  }
  
  /**
   * Parse CSV row handling quotes and commas
   */
  private static parseCSVRow(row: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    
    result.push(current.trim());
    return result;
  }
  
  /**
   * Parse Excel file (XLSX, XLS)
   */
  static async parseExcel(file: File): Promise<Record<string, any>[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = e.target?.result;
          const workbook = XLSX.read(data, { type: 'binary' });
          
          // Get first sheet
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          
          // Convert to JSON
          const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            raw: false, // Get formatted values
            defval: '', // Default value for empty cells
          });
          
          resolve(jsonData as Record<string, any>[]);
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read Excel file'));
      reader.readAsBinaryString(file);
    });
  }
  
  /**
   * Parse JSON file
   */
  static async parseJSON(file: File): Promise<Record<string, any>[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string;
          const data = JSON.parse(text);
          
          // Handle both array and object with data property
          if (Array.isArray(data)) {
            resolve(data);
          } else if (data.data && Array.isArray(data.data)) {
            resolve(data.data);
          } else {
            reject(new Error('Invalid JSON format. Expected array of objects.'));
          }
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read JSON file'));
      reader.readAsText(file);
    });
  }
  
  /**
   * Parse XML file
   */
  static async parseXML(file: File): Promise<Record<string, any>[]> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string;
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(text, 'text/xml');
          
          // Check for parsing errors
          const parseError = xmlDoc.querySelector('parsererror');
          if (parseError) {
            reject(new Error('Invalid XML format'));
            return;
          }
          
          // Convert XML to JSON
          const data = this.xmlToJson(xmlDoc);
          resolve(data);
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read XML file'));
      reader.readAsText(file);
    });
  }
  
  /**
   * Convert XML DOM to JSON array
   */
  private static xmlToJson(xml: Document): Record<string, any>[] {
    const result: Record<string, any>[] = [];
    
    // Find the root collection element (e.g., <customers>, <invoices>)
    const root = xml.documentElement;
    const items = root.children;
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const record: Record<string, any> = {};
      
      // Get all child elements
      for (let j = 0; j < item.children.length; j++) {
        const field = item.children[j];
        record[field.tagName] = field.textContent || '';
      }
      
      result.push(record);
    }
    
    return result;
  }
  
  /**
   * Detect file format from extension
   */
  static detectFormat(filename: string): string {
    const ext = filename.split('.').pop()?.toLowerCase();
    
    switch (ext) {
      case 'csv':
        return 'csv';
      case 'xlsx':
      case 'xls':
        return 'xlsx';
      case 'json':
        return 'json';
      case 'xml':
        return 'xml';
      default:
        return 'unknown';
    }
  }
  
  /**
   * Parse file based on format
   */
  static async parseFile(file: File): Promise<Record<string, any>[]> {
    const format = this.detectFormat(file.name);
    
    switch (format) {
      case 'csv':
        return this.parseCSV(file);
      case 'xlsx':
        return this.parseExcel(file);
      case 'json':
        return this.parseJSON(file);
      case 'xml':
        return this.parseXML(file);
      default:
        throw new Error(`Unsupported file format: ${format}`);
    }
  }
  
  /**
   * Export data to CSV
   */
  static exportToCSV(data: Record<string, any>[], filename: string): void {
    if (data.length === 0) {
      throw new Error('No data to export');
    }
    
    // Get headers from first object
    const headers = Object.keys(data[0]);
    
    // Create CSV content
    const csvRows = [
      headers.join(','), // Header row
      ...data.map(row => 
        headers.map(header => {
          const value = row[header] ?? '';
          // Escape quotes and wrap in quotes if contains comma
          const escaped = String(value).replace(/"/g, '""');
          return escaped.includes(',') ? `"${escaped}"` : escaped;
        }).join(',')
      )
    ];
    
    const csvContent = csvRows.join('\n');
    
    // Download file
    this.downloadFile(csvContent, filename, 'text/csv');
  }
  
  /**
   * Export data to Excel
   */
  static exportToExcel(data: Record<string, any>[], filename: string): void {
    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
    
    // Generate Excel file
    XLSX.writeFile(workbook, filename);
  }
  
  /**
   * Export data to JSON
   */
  static exportToJSON(data: Record<string, any>[], filename: string): void {
    const jsonContent = JSON.stringify(data, null, 2);
    this.downloadFile(jsonContent, filename, 'application/json');
  }
  
  /**
   * Download file helper
   */
  private static downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}
