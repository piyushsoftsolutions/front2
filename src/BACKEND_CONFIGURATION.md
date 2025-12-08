# Backend Configuration - Node.js Integration

## ✅ System Reconfigured for Node.js Backend

The entire application has been reconfigured to use your **Node.js backend** at `http://192.168.1.5:3000` instead of Supabase.

---

## 📁 Files Changed

### 1. `/config/api.ts` (NEW)
**Purpose:** Central API configuration file

```typescript
// Backend API Base URL
export const API_BASE_URL = 'http://192.168.1.5:3000';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/auth/login',
  LOGOUT: '/api/auth/logout',
  SESSION: '/api/auth/session',
  
  // Companies
  COMPANIES: '/api/companies',
  COMPANY_BY_ID: (id: string) => `/api/companies/${id}`,
  
  // Divisions
  DIVISIONS: '/api/divisions',
  DIVISION_BY_ID: (id: string) => `/api/divisions/${id}`,
  
  // Customers, Products, Suppliers, Invoices, etc.
  // All endpoints mapped here
};
```

**To change backend URL:** Edit `API_BASE_URL` in this file.

---

### 2. `/services/apiUtils.ts` (UPDATED)
**Purpose:** RTK Query base configuration

```typescript
import { API_BASE_URL } from '../config/api';

export const createAuthBaseQuery = () => {
  return fetchBaseQuery({
    baseUrl: API_BASE_URL,  // Uses your Node.js backend
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('erpToken');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  });
};
```

---

### 3. `/features/auth/api/authApi.ts` (UPDATED)
**Purpose:** Authentication API calls

**Removed:**
- ❌ Supabase-specific code
- ❌ Supabase client imports
- ❌ Supabase session management

**Kept:**
- ✅ Standard REST API calls to your Node.js backend
- ✅ Token storage in localStorage
- ✅ Authorization header management

---

### 4. `/services/syncService.ts` (UPDATED)
**Purpose:** Offline sync with your backend

```typescript
import { API_BASE_URL } from '../config/api';

// All fetch calls now use:
const url = `${API_BASE_URL}/api/companies`;

fetch(url, {
  headers: {
    'Authorization': `Bearer ${this.accessToken}`,
  }
});
```

---

### 5. `/features/auth/components/LoginForm.tsx` (UPDATED)
**Purpose:** Login UI

**Removed:**
- ❌ "Seed Database" button (not needed for Node.js)
- ❌ Supabase-specific initialization

**Kept:**
- ✅ Clean login form
- ✅ Quick fill demo credentials
- ✅ "Connected to Node.js Backend" indicator

---

## 🔌 Required Node.js Backend APIs

Your backend must implement these endpoints:

### **Authentication**
```
POST   /api/auth/login      - Login user, return { user, access_token }
POST   /api/auth/logout     - Logout user
GET    /api/auth/session    - Get current session
POST   /api/auth/signup     - Register new user (optional)
```

### **Companies**
```
GET    /api/companies       - Get all companies
GET    /api/companies/:id   - Get company by ID
POST   /api/companies       - Create company
PUT    /api/companies/:id   - Update company
DELETE /api/companies/:id   - Delete company
```

### **Divisions**
```
GET    /api/divisions       - Get all divisions
GET    /api/divisions/:id   - Get division by ID
POST   /api/divisions       - Create division
PUT    /api/divisions/:id   - Update division
DELETE /api/divisions/:id   - Delete division
```

### **Customers**
```
GET    /api/customers       - Get all customers
GET    /api/customers/:id   - Get customer by ID
POST   /api/customers       - Create customer
PUT    /api/customers/:id   - Update customer
DELETE /api/customers/:id   - Delete customer
```

### **Products**
```
GET    /api/products        - Get all products
GET    /api/products/:id    - Get product by ID
POST   /api/products        - Create product
PUT    /api/products/:id    - Update product
DELETE /api/products/:id    - Delete product
```

### **Other Entities**
- Suppliers: `/api/suppliers`
- Invoices: `/api/invoices`
- Purchases: `/api/purchases`
- Expenses: `/api/expenses`
- Accounts: `/api/accounts`
- Groups: `/api/groups`
- Categories: `/api/categories`
- Brokers: `/api/brokers`
- Salespersons: `/api/salespersons`
- Transport: `/api/transport`
- Trucks: `/api/trucks`
- TDS: `/api/tds`
- Projects: `/api/projects`
- Cities: `/api/cities`

---

## 📋 Expected Response Formats

### **Login Response**
```json
{
  "user": {
    "id": "user-1",
    "username": "admin",
    "email": "admin@shreemangal.com",
    "name": "Admin User",
    "role": "Administrator",
    "isActive": true,
    "companies": ["COMP-001", "COMP-002"],
    "divisions": ["DIV-001", "DIV-002"],
    "phone": "+91 98765 43210",
    "permissions": [],
    "passwordLastChanged": "2024-01-15",
    "securityQuestion": "What is your favorite color?"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### **List Response (Companies, Customers, etc.)**
```json
{
  "success": true,
  "data": [
    {
      "id": "COMP-001",
      "code": "SMIC",
      "name": "Shree Mangal Industries",
      "isActive": true,
      ...
    }
  ],
  "total": 10
}
```

**Alternative format (also supported):**
```json
{
  "data": [ ... ]  // Without success/total wrapper
}
```

**Or just array:**
```json
[ ... ]  // Direct array response
```

### **Single Item Response**
```json
{
  "success": true,
  "data": {
    "id": "COMP-001",
    "code": "SMIC",
    "name": "Shree Mangal Industries",
    ...
  }
}
```

### **Error Response**
```json
{
  "error": "Invalid credentials",
  "message": "Email or password is incorrect"
}
```

---

## 🔒 Authentication Flow

```
1. User enters credentials
   ↓
2. POST /api/auth/login
   { email, password }
   ↓
3. Backend validates credentials
   ↓
4. Backend returns:
   { user: {...}, access_token: "..." }
   ↓
5. Frontend stores:
   localStorage.setItem('erpToken', access_token)
   localStorage.setItem('erpSession', JSON.stringify({ user, access_token }))
   ↓
6. All subsequent requests include:
   Authorization: Bearer ${access_token}
```

---

## 🔧 Changing Backend URL

To change the backend URL (e.g., from local IP to production):

**Edit `/config/api.ts`:**
```typescript
// Development
export const API_BASE_URL = 'http://192.168.1.5:3000';

// Or Production
// export const API_BASE_URL = 'https://api.shreemangal.com';

// Or localhost
// export const API_BASE_URL = 'http://localhost:3000';
```

That's it! All API calls will automatically use the new URL.

---

## 🧪 Testing the Integration

### 1. **Start Your Node.js Backend**
```bash
cd your-backend-folder
npm start
# Should run on http://192.168.1.5:3000
```

### 2. **Test Login Endpoint**
```bash
curl -X POST http://192.168.1.5:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@shreemangal.com","password":"admin123"}'
```

Expected response:
```json
{
  "user": { ... },
  "access_token": "..."
}
```

### 3. **Test Protected Endpoint**
```bash
curl http://192.168.1.5:3000/api/companies \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Expected response:
```json
{
  "data": [ ... ]
}
```

---

## 🚨 Troubleshooting 401 Errors

If you're seeing `❌ Sync failed: Error: Failed to fetch companies: 401`:

### **Step 1: Check Backend is Running**
```bash
# Terminal 1 - Start your Node.js backend
cd your-backend-folder
npm start

# Should show:
# Server running on http://192.168.1.5:3000
```

### **Step 2: Test Health Endpoint**
```bash
curl http://192.168.1.5:3000/api/health

# Expected response:
# {"status":"ok","message":"Backend is running"}
```

If this fails, your backend is not accessible. Check:
- Is the backend running?
- Is the IP address correct?
- Is port 3000 open?
- Is firewall blocking the port?

### **Step 3: Test Login Endpoint**
```bash
curl -X POST http://192.168.1.5:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@shreemangal.com","password":"admin123"}'

# Expected response:
# {
#   "user": { ... },
#   "access_token": "eyJhbGci..."
# }
```

If this fails with 401:
- User doesn't exist in database
- Password is incorrect
- Backend login endpoint not implemented

### **Step 4: Test Protected Endpoint**
```bash
# First login to get token
TOKEN=$(curl -s -X POST http://192.168.1.5:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@shreemangal.com","password":"admin123"}' \
  | jq -r '.access_token')

# Then test companies endpoint
curl http://192.168.1.5:3000/api/companies \
  -H "Authorization: Bearer $TOKEN"

# Expected response:
# { "success": true, "data": [...] }
```

If this fails with 401:
- JWT middleware not working
- Token format incorrect
- Token expired

### **Step 5: Check Browser Console**
Open browser DevTools (F12) and check console for:

```
✅ Success:
🔑 User logged in - enabling sync
🔑 Sync service: Auth token set
🔄 Starting sync...
✓ No pending changes to push
⬇️ Pulling changes from server...
✓ Pulled 5 companies from server
✅ Sync completed successfully

❌ Error:
🔒 Cannot sync - not authenticated
🔒 companies requires authentication - skipping
❌ Sync failed: Error: Failed to fetch companies: 401
```

### **Step 6: Frontend Connection Test**
The login page now shows a "Backend Connection Test" component that will:
- ✅ Show "Connected" if backend is reachable
- ❌ Show "Offline" if backend is not reachable
- ⚠️ Show "Error" with details if something is wrong

---

## 🎯 Quick Backend Setup (Express.js Example)

If you haven't set up your backend yet, here's a minimal example:

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'your-secret-key-here';

// Middleware
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

// Mock user database
const users = [
  {
    id: 'user-1',
    email: 'admin@shreemangal.com',
    password: 'admin123', // In production, use bcrypt!
    name: 'Admin User',
    role: 'Administrator',
    username: 'admin',
    isActive: true,
    companies: ['COMP-001'],
    divisions: ['DIV-001'],
    passwordLastChanged: '2024-01-15',
    securityQuestion: 'What is your favorite color?'
  }
];

// Mock data
const companies = [
  {
    id: 'COMP-001',
    code: 'SMIC',
    name: 'Shree Mangal Industries Corporation',
    displayName: 'Shree Mangal Industries',
    type: 'Manufacturing',
    isActive: true
  }
];

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const token = jwt.sign({ userId: user.id }, SECRET_KEY, { expiresIn: '24h' });
  
  const { password: _, ...userWithoutPassword } = user;
  
  res.json({
    user: userWithoutPassword,
    access_token: token
  });
});

// Auth middleware
const authenticate = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Protected endpoints
app.get('/api/companies', authenticate, (req, res) => {
  res.json({ success: true, data: companies });
});

app.get('/api/divisions', authenticate, (req, res) => {
  res.json({ success: true, data: [] });
});

app.get('/api/customers', authenticate, (req, res) => {
  res.json({ success: true, data: [] });
});

app.get('/api/products', authenticate, (req, res) => {
  res.json({ success: true, data: [] });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Backend running on http://192.168.1.5:${PORT}`);
  console.log(`✅ Health check: http://192.168.1.5:${PORT}/api/health`);
});
```

**To run:**
```bash
npm install express cors jsonwebtoken
node server.js
```

---

## 🚀 Quick Start Guide

1. **Ensure your Node.js backend is running**
   ```bash
   # Backend should be accessible at http://192.168.1.5:3000
   ```

2. **Open the frontend application**
   - Navigate to login page
   - You'll see "Connected to Node.js Backend"

3. **Login with your credentials**
   - Enter email and password from your database
   - OR use demo credentials if they exist in your backend

4. **Check console for connection status**
   ```
   🔑 User logged in - enabling sync
   🔑 Sync service: Auth token set
   🔄 Starting sync...
   ✓ Pulled 5 companies from server
   ✓ Pulled 3 divisions from server
   ✅ Sync completed successfully
   ```

---

## 🛠️ Backend Middleware Requirements

### **CORS Configuration**
Your backend must enable CORS:

```javascript
// Express.js example
const cors = require('cors');
app.use(cors({
  origin: '*', // Or specific origin like 'http://localhost:5173'
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

### **Health Check Endpoint**
Add a health check endpoint for connection testing:

```javascript
// Express.js example
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});
```

### **JWT Authentication**
Protect routes with JWT middleware:

```javascript
// Example middleware
function authenticateToken(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
}

// Use on protected routes
app.get('/api/companies', authenticateToken, getCompanies);
```

---

## 📝 Complete Request/Response Examples

### **Login Request**
```http
POST http://192.168.1.5:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@shreemangal.com",
  "password": "admin123"
}
```

### **Login Response**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "user": {
    "id": "user-1",
    "username": "admin",
    "email": "admin@shreemangal.com",
    "name": "Admin User",
    "role": "Administrator",
    "isActive": true,
    "companies": ["COMP-001"],
    "divisions": ["DIV-001"],
    "phone": "+91 98765 43210",
    "permissions": [],
    "passwordLastChanged": "2024-01-15",
    "securityQuestion": "What is your favorite color?"
  },
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyLTEiLCJpYXQiOjE3MDk4MjAwMDB9.abc123..."
}
```

### **Get Companies Request**
```http
GET http://192.168.1.5:3000/api/companies
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### **Get Companies Response**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "success": true,
  "data": [
    {
      "id": "COMP-001",
      "code": "SMIC",
      "name": "Shree Mangal Industries Corporation",
      "displayName": "Shree Mangal Industries",
      "type": "Manufacturing",
      "address": "Plot No. 45, Industrial Area Phase-II",
      "city": "Ahmedabad",
      "state": "Gujarat",
      "pincode": "380015",
      "phone": "+91 79 2656 7890",
      "email": "info@shreemangal.com",
      "gstNumber": "24AABCS1234C1Z5",
      "panNumber": "AABCS1234C",
      "isActive": true,
      "createdAt": "2024-01-15T00:00:00.000Z",
      "updatedAt": "2024-01-25T00:00:00.000Z"
    }
  ],
  "total": 1
}
```

### **Create Company Request**
```http
POST http://192.168.1.5:3000/api/companies
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "code": "TEST",
  "name": "Test Company",
  "displayName": "Test Company Ltd",
  "type": "Trading",
  "address": "123 Test Street",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "phone": "+91 22 1234 5678",
  "email": "test@test.com",
  "gstNumber": "27AABCT1234C1Z5",
  "panNumber": "AABCT1234C",
  "isActive": true
}
```

### **Create Company Response**
```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "success": true,
  "data": {
    "id": "COMP-004",
    "code": "TEST",
    "name": "Test Company",
    ...
  }
}
```

---

## ⚡ Offline Mode

The application will automatically:

1. **Store data locally** in IndexedDB when online
2. **Work offline** using cached data
3. **Queue changes** made while offline
4. **Auto-sync** changes when connection restored

**Sync happens:**
- Every 30 seconds (auto)
- When connection restored
- When user clicks "Sync Now"
- After login (2 seconds delay)

---

## 🎯 Summary

✅ **Removed:** All Supabase integration  
✅ **Added:** Node.js backend integration at `http://192.168.1.5:3000`  
✅ **Configured:** All API calls to use your backend  
✅ **Ready:** Login, sync, and offline mode all configured  

**To change backend URL:** Edit `/config/api.ts` → `API_BASE_URL`

Your system is now fully integrated with your Node.js backend! 🚀