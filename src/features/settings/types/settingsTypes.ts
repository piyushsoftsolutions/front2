// ==================== GENERAL SETTINGS ====================

export interface AppSettings {
  // Company Information
  companyName: string;
  financialYearStart: string;
  
  // Regional Settings
  currency: string;
  dateFormat: string;
  timeZone: string;
  
  // Tax Settings
  taxEnabled: boolean;
  gstEnabled: boolean;
  tdsEnabled: boolean;
}

// ==================== NUMBERING SERIES ====================

export interface NumberingSeries {
  id: string;
  voucherType: string;
  prefix: string;
  startNumber: number;
  currentNumber: number;
  suffix?: string;
  resetPeriod: 'never' | 'yearly' | 'monthly';
}

// ==================== EMAIL SETTINGS ====================

export interface EmailSettings {
  id?: string;
  smtpHost: string;
  smtpPort: number;
  smtpUsername: string;
  smtpPassword: string;
  fromEmail: string;
  fromName: string;
  useTLS: boolean;
  useSSL: boolean;
}

// ==================== PRINT SETTINGS ====================

export interface PrintSettings {
  id?: string;
  paperSize: 'A4' | 'A5' | 'Letter' | 'Custom';
  orientation: 'portrait' | 'landscape';
  marginTop: number;
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
  showCompanyLogo: boolean;
  showGSTIN: boolean;
  showBankDetails: boolean;
  showTermsAndConditions: boolean;
  headerText?: string;
  footerText?: string;
}

// ==================== BACKUP SETTINGS ====================

export interface BackupSettings {
  id?: string;
  autoBackupEnabled: boolean;
  backupFrequency: 'daily' | 'weekly' | 'monthly';
  backupTime: string; // HH:MM format
  backupLocation: string;
  retentionDays: number;
  lastBackupDate?: string;
}

// ==================== SECURITY SETTINGS ====================

export interface SecuritySettings {
  id?: string;
  passwordExpiryDays: number;
  sessionTimeoutMinutes: number;
  maxLoginAttempts: number;
  twoFactorEnabled: boolean;
  requirePasswordChange: boolean;
  minPasswordLength: number;
}

// ==================== NOTIFICATION SETTINGS ====================

export interface NotificationSettings {
  id?: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
  whatsappNotifications: boolean;
  invoiceDueReminders: boolean;
  lowStockAlerts: boolean;
  paymentReceivedNotifications: boolean;
  reminderDaysBefore: number;
}

// ==================== TAX SETTINGS ====================

export interface TaxSettings {
  id?: string;
  defaultGSTRate: number;
  defaultTDSRate: number;
  igstApplicable: boolean;
  reverseChargeApplicable: boolean;
  compositionScheme: boolean;
  gstRegistrationNumber?: string;
  panNumber?: string;
  tanNumber?: string;
}

// ==================== INTEGRATION SETTINGS ====================

export interface IntegrationSettings {
  id?: string;
  tallyIntegration: boolean;
  tallyPort?: number;
  quickbooksIntegration: boolean;
  quickbooksApiKey?: string;
  paymentGatewayEnabled: boolean;
  paymentGatewayProvider?: 'razorpay' | 'paytm' | 'stripe' | 'phonepe';
  paymentGatewayApiKey?: string;
}

// ==================== COMBINED SETTINGS ====================

export interface AllSettings {
  general: AppSettings;
  numberingSeries: NumberingSeries[];
  email?: EmailSettings;
  print?: PrintSettings;
  backup?: BackupSettings;
  security?: SecuritySettings;
  notifications?: NotificationSettings;
  tax?: TaxSettings;
  integrations?: IntegrationSettings;
}

// ==================== SETTINGS CATEGORY ====================

export type SettingsCategory = 
  | 'general' 
  | 'numbering' 
  | 'email' 
  | 'print' 
  | 'backup' 
  | 'security' 
  | 'notifications' 
  | 'tax' 
  | 'integrations';

export interface SettingsCategoryInfo {
  id: SettingsCategory;
  title: string;
  description: string;
  icon: string;
}
