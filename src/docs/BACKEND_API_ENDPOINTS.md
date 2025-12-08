# Backend API Endpoints for Company Settings

## 📡 Required Backend Endpoints

To fully integrate the company settings with your Node.js backend, implement these endpoints:

---

## 🏢 Company Settings Endpoints

### **GET /api/settings/company**

Get company settings from database.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "companyName": "SmartKhata Solutions Pvt Ltd",
  "tradeName": "SmartKhata",
  "registrationNumber": "REG123456",
  "email": "info@smartkhata.com",
  "phone": "+91 11 2345 6789",
  "mobile": "+91 98765 43210",
  "website": "www.smartkhata.com",
  "address": "123 Business Street, Suite 100",
  "address2": "Near Central Park",
  "city": "New Delhi",
  "state": "Delhi",
  "zipCode": "110001",
  "country": "India",
  "gstin": "07ABCDE1234F1Z5",
  "pan": "ABCDE1234F",
  "tan": "DELE12345F",
  "cin": "U74999DL2020PTC123456",
  "bankName": "HDFC Bank Limited",
  "accountNumber": "50200012345678",
  "ifscCode": "HDFC0001234",
  "branch": "Connaught Place, New Delhi",
  "accountType": "Current Account",
  "micrCode": "110240123",
  "taxId": "",
  "vatNumber": "",
  "swiftCode": "",
  "businessType": "Private Limited",
  "industry": "",
  "yearEstablished": "",
  "numberOfEmployees": "",
  "logoUrl": "",
  "financialYearStart": "2024-04-01",
  "financialYearEnd": "2025-03-31",
  "isoNumber": "ISO 9001:2015",
  "msmeNumber": "MSME-DL-01-0123456",
  "udyamNumber": "UDYAM-DL-01-0123456",
  "iecCode": ""
}
```

---

### **PUT /api/settings/company**

Update company settings in database.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "companyName": "Updated Company Name",
  "email": "newemail@company.com",
  "phone": "+91 9876543210",
  "address": "New Address",
  "city": "Mumbai",
  "state": "Maharashtra",
  "zipCode": "400001",
  "country": "India",
  "gstin": "27ABCDE1234F1Z5",
  "pan": "ABCDE1234F",
  "bankName": "HDFC Bank",
  "accountNumber": "1234567890",
  "ifscCode": "HDFC0001234",
  "logoUrl": "data:image/png;base64,...",
  ...
}
```

**Response:**
```json
{
  "companyName": "Updated Company Name",
  "email": "newemail@company.com",
  ...
}
```

---

## 💻 Node.js/Express Implementation Example

```javascript
// routes/settings.js
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');

// Database model (adjust based on your ORM - Sequelize, Mongoose, etc.)
const CompanySettings = require('../models/CompanySettings');

// GET company settings
router.get('/company', authenticateToken, async (req, res) => {
  try {
    // Find settings for the authenticated user's company
    const settings = await CompanySettings.findOne({
      where: { userId: req.user.id }
    });

    if (!settings) {
      // Return default settings if none exist
      return res.json({
        companyName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'India',
      });
    }

    res.json(settings);
  } catch (error) {
    console.error('Error fetching company settings:', error);
    res.status(500).json({ error: 'Failed to fetch company settings' });
  }
});

// PUT/UPDATE company settings
router.put('/company', authenticateToken, async (req, res) => {
  try {
    const settingsData = req.body;

    // Find or create settings
    let settings = await CompanySettings.findOne({
      where: { userId: req.user.id }
    });

    if (settings) {
      // Update existing settings
      await settings.update(settingsData);
    } else {
      // Create new settings
      settings = await CompanySettings.create({
        ...settingsData,
        userId: req.user.id,
      });
    }

    res.json(settings);
  } catch (error) {
    console.error('Error saving company settings:', error);
    res.status(500).json({ error: 'Failed to save company settings' });
  }
});

module.exports = router;
```

---

## 🗄️ Database Schema

### **CompanySettings Table**

```sql
CREATE TABLE company_settings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  
  -- Basic Information
  company_name VARCHAR(255) NOT NULL,
  trade_name VARCHAR(255),
  registration_number VARCHAR(100),
  
  -- Tax Information
  tax_id VARCHAR(50),
  vat_number VARCHAR(50),
  gstin VARCHAR(15),
  pan VARCHAR(10),
  tan VARCHAR(10),
  cin VARCHAR(21),
  
  -- Contact Information
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  mobile VARCHAR(20),
  fax VARCHAR(20),
  website VARCHAR(255),
  
  -- Address
  address TEXT,
  address2 TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  zip_code VARCHAR(10),
  country VARCHAR(100) DEFAULT 'India',
  
  -- Bank Details
  bank_name VARCHAR(255),
  account_number VARCHAR(50),
  ifsc_code VARCHAR(11),
  swift_code VARCHAR(11),
  branch VARCHAR(255),
  account_type VARCHAR(50),
  micr_code VARCHAR(9),
  
  -- Business Details
  business_type VARCHAR(100),
  industry VARCHAR(100),
  year_established VARCHAR(4),
  number_of_employees VARCHAR(50),
  
  -- Logo
  logo_url TEXT,
  
  -- Financial Year
  financial_year_start DATE,
  financial_year_end DATE,
  
  -- Certifications
  iso_number VARCHAR(100),
  msme_number VARCHAR(100),
  udyam_number VARCHAR(100),
  iec_code VARCHAR(100),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE(user_id)
);
```

---

## 🔧 Mongoose Schema (MongoDB)

```javascript
const mongoose = require('mongoose');

const companySettingsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  
  // Basic Information
  companyName: { type: String, required: true },
  tradeName: String,
  registrationNumber: String,
  
  // Tax Information
  taxId: String,
  vatNumber: String,
  gstin: String,
  pan: String,
  tan: String,
  cin: String,
  
  // Contact Information
  email: { type: String, required: true },
  phone: { type: String, required: true },
  mobile: String,
  fax: String,
  website: String,
  
  // Address
  address: String,
  address2: String,
  city: String,
  state: String,
  zipCode: String,
  country: { type: String, default: 'India' },
  
  // Bank Details
  bankName: String,
  accountNumber: String,
  ifscCode: String,
  swiftCode: String,
  branch: String,
  accountType: String,
  micrCode: String,
  
  // Business Details
  businessType: String,
  industry: String,
  yearEstablished: String,
  numberOfEmployees: String,
  
  // Logo
  logoUrl: String,
  
  // Financial Year
  financialYearStart: Date,
  financialYearEnd: Date,
  
  // Certifications
  isoNumber: String,
  msmeNumber: String,
  udyamNumber: String,
  iecCode: String,
}, {
  timestamps: true,
});

module.exports = mongoose.model('CompanySettings', companySettingsSchema);
```

---

## 🚀 How the Integration Works

### **Frontend → Backend Flow:**

```
User fills form in Settings → Company tab
        ↓
Clicks "Save Changes"
        ↓
Frontend validates (name, email, phone required)
        ↓
Frontend calls: updateCompanySettings(data).unwrap()
        ↓
RTK Query sends: PUT http://localhost:3001/api/settings/company
        ↓
Backend receives request with auth token
        ↓
Backend validates token
        ↓
Backend saves to database (MySQL/PostgreSQL/MongoDB)
        ↓
Backend returns saved data
        ↓
Frontend shows: "Company settings saved successfully to database!"
        ↓
Frontend also saves to localStorage (for offline access)
```

### **Fallback Behavior (Backend Unavailable):**

```
Frontend tries backend first
        ↓
Backend connection fails (offline/server down)
        ↓
Frontend catches error
        ↓
Saves to localStorage only
        ↓
Shows warning: "Saved locally. Backend connection unavailable."
        ↓
When backend comes online, data can be synced
```

---

## ✅ Testing the Endpoints

### **Using cURL:**

```bash
# Get company settings
curl -X GET http://localhost:3001/api/settings/company \
  -H "Authorization: Bearer YOUR_TOKEN"

# Update company settings
curl -X PUT http://localhost:3001/api/settings/company \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "Test Company",
    "email": "test@company.com",
    "phone": "+91 9876543210"
  }'
```

### **Using Postman:**

1. **GET Request:**
   - URL: `http://localhost:3001/api/settings/company`
   - Method: GET
   - Headers: `Authorization: Bearer <token>`

2. **PUT Request:**
   - URL: `http://localhost:3001/api/settings/company`
   - Method: PUT
   - Headers: 
     - `Authorization: Bearer <token>`
     - `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "companyName": "Updated Company",
       "email": "new@email.com",
       "phone": "+91 1234567890"
     }
     ```

---

## 🔐 Security Considerations

1. **Authentication Required** - All endpoints must verify JWT token
2. **User Isolation** - Each user can only access their own company settings
3. **Input Validation** - Validate all inputs on backend
4. **SQL Injection Prevention** - Use parameterized queries
5. **File Size Limits** - Limit logo upload size (5MB max)
6. **Rate Limiting** - Prevent abuse with rate limiting

---

## 📊 Frontend API Configuration

The frontend is already configured to use:

**Environment Variable:**
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

**Or falls back to:**
```javascript
process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'
```

Make sure your backend is running on the configured port!

---

## ✨ Summary

**To complete the integration:**

1. ✅ Frontend code is ready (already done)
2. ⏳ Implement backend endpoints (GET & PUT `/api/settings/company`)
3. ⏳ Create database table/collection
4. ⏳ Add authentication middleware
5. ⏳ Test with Postman/cURL

Once backend is implemented, the company settings will:
- ✅ Save to database
- ✅ Also cache in localStorage
- ✅ Work offline with localStorage
- ✅ Auto-sync when backend is available
- ✅ Appear on printed invoices
- ✅ Used throughout the application

**Current State:** Frontend saves to localStorage and tries backend. If backend is not available, it falls back gracefully with a warning message.
