import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { MainLayout } from '../components/layouts/MainLayout';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/Login/LoginPage';
import { CompanySelectionPage } from '../pages/CompanySelection/CompanySelectionPage';
import { DivisionSelectionPage } from '../pages/DivisionSelection/DivisionSelectionPage';
import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import AdminDebug from '../pages/AdminDebug';
import { DeliveryScheduleFeatureDemo } from '../components/DeliveryScheduleFeatureDemo';
import { ConsolidatedReportDemo } from '../components/ConsolidatedReportDemo';
import { CustomersPage } from '../pages/Customers/CustomersPage';
import { CustomerEntryPage } from '../pages/Customers/CustomerEntryPage';
import { ProductsPage } from '../pages/Products/ProductsPage';
import { ProductEntryPage } from '../pages/Products/ProductEntryPage';
import { InvoicesPage } from '../pages/Invoices/InvoicesPage';
import { InvoiceEntryPage } from '../pages/Invoices/InvoiceEntryPage';
import { PurchasesPage } from '../pages/Purchases/PurchasesPage';
import { PurchaseEntryPage } from '../pages/Purchases/PurchaseEntryPage';
import { ExpensesPage } from '../pages/Expenses/ExpensesPage';
import { ExpenseEntryPage } from '../pages/Expenses/ExpenseEntryPage';
import { VouchersPage } from '../pages/Vouchers/VouchersPage';
import { VoucherEntryPage } from '../pages/Vouchers/VoucherEntryPage';
import { ReportsPage } from '../pages/Reports/ReportsPage';
import { SettingsPage } from '../pages/Settings/SettingsPage';
// TDS Management
import { TDSManagementPage } from '../pages/TDS/TDSManagementPage';
// GST Management
import { GSTManagementPage } from '../pages/GST/GSTManagementPage';
// Income Tax Management
import { IncomeTaxManagementPage } from '../pages/IncomeTax/IncomeTaxManagementPage';
// Import/Export Compliance
import { ImportExportCompliance } from '../pages/ImportExportCompliance';
// LC Management
import { LCManagement } from '../pages/LCManagement';
// Bank Limit & Stock Compliance
import { BankLimitCompliance } from '../pages/BankLimitCompliance';
// Compliance Reports
import { ComplianceReports } from '../pages/ComplianceReports';
// Sales & Invoicing
import { SalesOrdersPage } from '../pages/SalesOrders/SalesOrdersPage';
import { SalesOrderEntryPage } from '../pages/SalesOrders/SalesOrderEntryPage';
import { SalesOrderToInvoice } from '../features/sales-orders/pages/SalesOrderToInvoice';
import { SalesReturnsPage } from '../pages/SalesReturns/SalesReturnsPage';
import { SalesReturnEntryPage } from '../pages/SalesReturns/SalesReturnEntryPage';
import { OutwardChallanPage } from '../pages/OutwardChallan/OutwardChallanPage';
import { OutwardChallanEntryPage } from '../pages/OutwardChallan/OutwardChallanEntryPage';
// Purchase
import { VehicleInPage } from '../pages/VehicleIn/VehicleInPage';
import { VehicleInEntryPage } from '../pages/VehicleIn/VehicleInEntryPage';
import { PurchaseOrdersPage } from '../pages/PurchaseOrders/PurchaseOrdersPage';
import { PurchaseOrderEntryPage } from '../pages/PurchaseOrders/PurchaseOrderEntryPage';
import { PurchaseReturnsPage } from '../pages/PurchaseReturns/PurchaseReturnsPage';
import { PurchaseReturnEntryPage } from '../pages/PurchaseReturns/PurchaseReturnEntryPage';
import { MaterialReceiptPage } from '../pages/MaterialReceipt/MaterialReceiptPage';
import { MaterialReceiptEntryPage } from '../pages/MaterialReceipt/MaterialReceiptEntryPage';
import { QCInspectionPage } from '../pages/QCInspection/QCInspectionPage';
import { QCInspectionEntryPage } from '../pages/QCInspection/QCInspectionEntryPage';
// Projects
import { ProjectsPage } from '../pages/Projects/ProjectsPage';
import { ProjectEntryPage } from '../pages/Projects/ProjectEntryPage';
// Other
import { DebitCreditNotesPage } from '../pages/DebitCreditNotes/DebitCreditNotesPage';
import { CreditNoteEntryPage } from '../pages/DebitCreditNotes/CreditNoteEntryPage';
import { DebitNoteEntryPage } from '../pages/DebitCreditNotes/DebitNoteEntryPage';
// Masters
import { CompanyMasterPage } from '../pages/Masters/CompanyMasterPage';
import { CompanyEntryPage } from '../pages/Masters/CompanyEntryPage';
import { DivisionMasterPage } from '../pages/Masters/DivisionMasterPage';
import { DivisionEntryPage } from '../pages/Masters/DivisionEntryPage';
import { AccountsPage } from '../pages/Masters/AccountsPage';
import { AccountEntryPage } from '../pages/Masters/AccountEntryPage';
import { SuppliersPage } from '../pages/Masters/SuppliersPage';
import { SupplierEntryPage } from '../pages/Masters/SupplierEntryPage';
import { CitiesPage } from '../pages/Masters/CitiesPage';
import { CityEntryPage } from '../pages/Masters/CityEntryPage';
import { BrokersPage } from '../pages/Masters/BrokersPage';
import { BrokerEntryPage } from '../pages/Masters/BrokerEntryPage';
import { SalespersonsPage } from '../pages/Masters/SalespersonsPage';
import { SalespersonEntryPage } from '../pages/Masters/SalespersonEntryPage';
import { TransportPage } from '../pages/Masters/TransportPage';
import { TransportEntryPage } from '../pages/Masters/TransportEntryPage';
import { GroupsPage } from '../pages/Masters/GroupsPage';
import { GroupEntryPage } from '../pages/Masters/GroupEntryPage';
import { CategoriesPage } from '../pages/Masters/CategoriesPage';
import { CategoryEntryPage } from '../pages/Masters/CategoryEntryPage';
import { TrucksPage } from '../pages/Masters/TrucksPage';
import { TruckEntryPage } from '../pages/Masters/TruckEntryPage';
import { TDSPage } from '../pages/Masters/TDSPage';
import { TDSEntryPage } from '../pages/Masters/TDSEntryPage';
import { GSTPage } from '../pages/Masters/GSTPage';
import { GSTEntryPage } from '../pages/Masters/GSTEntryPage';
import { UsersPage } from '../pages/Masters/UsersPage';
import { UserEntryPage } from '../pages/Masters/UserEntryPage';
// Production
import ProductionsPage from '../pages/Production/ProductionsPage';
import ProductionEntryPage from '../pages/Production/ProductionEntryPage';
import ProductionMISReports from '../features/production/pages/ProductionMISReports';
// Garment Production
import GarmentProductionDashboard from '../features/garment-production/pages/GarmentProductionDashboard';
import CuttingPlanEntry from '../features/garment-production/pages/CuttingPlanEntry';
import GarmentProductionEntry from '../features/garment-production/pages/GarmentProductionEntry';
import ProductionOperationEntry from '../features/garment-production/pages/ProductionOperationEntry';
import GarmentMISReports from '../features/garment-production/pages/GarmentMISReports';
// Petty Cash
import PettyCashPage from '../pages/PettyCash/PettyCashPage';
import PettyCashEntryPage from '../pages/PettyCash/PettyCashEntryPage';
// Bank Reconciliation
import { BankReconciliationPage } from '../pages/BankReconciliation/BankReconciliationPage';
import { BankReconciliationEntryPage } from '../pages/BankReconciliation/BankReconciliationEntryPage';
// Custom Reports
import { CustomReportsPage } from '../pages/CustomReports/CustomReportsPage';
// Financial Overview Report
import { FinancialOverviewPage } from '../pages/reports/FinancialOverviewPage';
// GST Example/Documentation
import { GSTBreakdownExample } from '../examples/GSTBreakdownExample';
// Help System
import { HelpDemo } from '../pages/HelpDemo';
import { HelpCenter } from '../components/HelpCenter';
import { VideoHelpCenter } from '../features/video/pages/VideoHelpCenter';
import { VideoPage } from '../features/video/pages/VideoPage';

// Authorization System
import AuthorizationDemoPage from '../pages/Authorization/AuthorizationDemoPage';
import MakerPage from '../pages/Authorization/MakerPage';
import CheckerPage from '../pages/Authorization/CheckerPage';
import AdminAuthorizationPage from '../pages/Authorization/AdminAuthorizationPage';
import AuditLogPage from '../pages/Authorization/AuditLogPage';
import ExceptionReportPage from '../pages/Authorization/ExceptionReportPage';
import NotificationsPage from '../pages/Authorization/NotificationsPage';
import SeriesAuthorizationPage from '../pages/Authorization/SeriesAuthorizationPage';

// Support & Data Migration
import { SupportPage } from '../features/support-tickets/SupportPage';
import { DataMigrationPage } from '../features/data-migration/DataMigrationPage';

// Ticket Management & Audit Trail
import TicketManagement from '../pages/TicketManagement';
import AuditTrail from '../pages/AuditTrail';
import AdminPortal from '../pages/AdminPortal';

// Send Documents
import SendDocumentDemo from '../pages/SendDocumentDemo';

// Layout wrapper component
function ProtectedLayout() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <Outlet />
      </MainLayout>
    </ProtectedRoute>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Landing Page - Public */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Auth routes - no MainLayout */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/select-company" element={
        <ProtectedRoute>
          <CompanySelectionPage />
        </ProtectedRoute>
      } />
      <Route path="/select-division" element={
        <ProtectedRoute>
          <DivisionSelectionPage />
        </ProtectedRoute>
      } />
      
      {/* Protected routes with MainLayout via Outlet */}
      <Route element={<ProtectedLayout />}>
        {/* Main Pages */}
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* Admin Debug */}
        <Route path="/admin/debug" element={<AdminDebug />} />
        
        {/* Delivery Schedule Demo */}
        <Route path="/delivery-schedule-demo" element={<DeliveryScheduleFeatureDemo />} />
        
        {/* Consolidated Reporting Demo */}
        <Route path="/consolidated-report-demo" element={<ConsolidatedReportDemo />} />
        
        {/* Customers */}
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/customers/new" element={<CustomerEntryPage />} />
        <Route path="/customers/:id/edit" element={<CustomerEntryPage />} />
        
        {/* Products */}
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/new" element={<ProductEntryPage />} />
        <Route path="/products/:id/edit" element={<ProductEntryPage />} />
        
        {/* Expenses */}
        <Route path="/expenses" element={<ExpensesPage />} />
        <Route path="/expenses/new" element={<ExpenseEntryPage />} />
        <Route path="/expenses/:id/edit" element={<ExpenseEntryPage />} />
        
        {/* Reports & Settings */}
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/tds-management" element={<TDSManagementPage />} />
        <Route path="/gst-management" element={<GSTManagementPage />} />
        <Route path="/income-tax-management" element={<IncomeTaxManagementPage />} />
        <Route path="/import-export-compliance" element={<ImportExportCompliance />} />
        <Route path="/lc-management" element={<LCManagement />} />
        <Route path="/bank-limit-compliance" element={<BankLimitCompliance />} />
        <Route path="/compliance-reports" element={<ComplianceReports />} />
        <Route path="/settings" element={<SettingsPage />} />
        
        {/* TDS Management */}
        <Route path="/tds-management" element={<TDSManagementPage />} />
        
        {/* Sales & Invoicing */}
        <Route path="/invoices" element={<InvoicesPage />} />
        <Route path="/invoices/new" element={<InvoiceEntryPage />} />
        <Route path="/invoices/:id/edit" element={<InvoiceEntryPage />} />
        
        <Route path="/sales-orders" element={<SalesOrdersPage />} />
        <Route path="/sales-orders/entry" element={<SalesOrderEntryPage />} />
        <Route path="/sales-orders/entry/:id" element={<SalesOrderEntryPage />} />
        <Route path="/sales-orders/to-invoice" element={<SalesOrderToInvoice />} />
        
        <Route path="/sales-returns" element={<SalesReturnsPage />} />
        <Route path="/sales-returns/new" element={<SalesReturnEntryPage />} />
        <Route path="/sales-returns/:id/edit" element={<SalesReturnEntryPage />} />
        
        <Route path="/outward-challan" element={<OutwardChallanPage />} />
        <Route path="/outward-challan/new" element={<OutwardChallanEntryPage />} />
        <Route path="/outward-challan/:id/edit" element={<OutwardChallanEntryPage />} />
        
        {/* Purchase */}
        <Route path="/vehicle-in" element={<VehicleInPage />} />
        <Route path="/vehicle-in/new" element={<VehicleInEntryPage />} />
        <Route path="/vehicle-in/:id/edit" element={<VehicleInEntryPage />} />
        
        <Route path="/purchase-orders" element={<PurchaseOrdersPage />} />
        <Route path="/purchase-orders/new" element={<PurchaseOrderEntryPage />} />
        <Route path="/purchase-orders/:id/edit" element={<PurchaseOrderEntryPage />} />
        
        <Route path="/purchases" element={<PurchasesPage />} />
        <Route path="/purchases/new" element={<PurchaseEntryPage />} />
        <Route path="/purchases/:id/edit" element={<PurchaseEntryPage />} />
        
        <Route path="/purchase-returns" element={<PurchaseReturnsPage />} />
        <Route path="/purchase-returns/new" element={<PurchaseReturnEntryPage />} />
        <Route path="/purchase-returns/:id/edit" element={<PurchaseReturnEntryPage />} />
        
        <Route path="/material-receipt" element={<MaterialReceiptPage />} />
        <Route path="/material-receipt/new" element={<MaterialReceiptEntryPage />} />
        <Route path="/material-receipt/:id/edit" element={<MaterialReceiptEntryPage />} />
        
        <Route path="/qc-inspection" element={<QCInspectionPage />} />
        <Route path="/qc-inspection/new" element={<QCInspectionEntryPage />} />
        <Route path="/qc-inspection/:id/edit" element={<QCInspectionEntryPage />} />
        
        {/* Production */}
        <Route path="/production" element={<ProductionsPage />} />
        <Route path="/production/new" element={<ProductionEntryPage />} />
        <Route path="/production/edit/:id" element={<ProductionEntryPage />} />
        <Route path="/production/view/:id" element={<ProductionEntryPage />} />
        <Route path="/production/mis-reports" element={<ProductionMISReports />} />
        
        {/* Garment Production */}
        <Route path="/garment-production" element={<GarmentProductionDashboard />} />
        <Route path="/garment-production/mis-reports" element={<GarmentMISReports />} />
        <Route path="/garment-production/cutting-plan/new" element={<CuttingPlanEntry />} />
        <Route path="/garment-production/cutting-plan/edit/:id" element={<CuttingPlanEntry />} />
        <Route path="/garment-production/cutting-plan/:id" element={<CuttingPlanEntry />} />
        <Route path="/garment-production/production/new" element={<GarmentProductionEntry />} />
        <Route path="/garment-production/production/edit/:id" element={<GarmentProductionEntry />} />
        <Route path="/garment-production/production/:id" element={<GarmentProductionEntry />} />
        <Route path="/garment-production/production-operation/new" element={<ProductionOperationEntry />} />
        <Route path="/garment-production/production-operation/edit/:id" element={<ProductionOperationEntry />} />
        <Route path="/garment-production/production-operation/:id" element={<ProductionOperationEntry />} />
        
        {/* Petty Cash */}
        <Route path="/petty-cash" element={<PettyCashPage />} />
        <Route path="/petty-cash/new" element={<PettyCashEntryPage />} />
        <Route path="/petty-cash/:id" element={<PettyCashEntryPage />} />
        
        {/* Bank Reconciliation */}
        <Route path="/bank-reconciliation" element={<BankReconciliationPage />} />
        <Route path="/bank-reconciliation/new" element={<BankReconciliationEntryPage />} />
        <Route path="/bank-reconciliation/:id" element={<BankReconciliationEntryPage />} />
        <Route path="/bank-reconciliation/:id/view" element={<BankReconciliationEntryPage />} />
        
        {/* Custom Reports */}
        <Route path="/custom-reports" element={<CustomReportsPage />} />
        
        {/* Financial Overview Report */}
        <Route path="/financial-overview" element={<FinancialOverviewPage />} />
        
        {/* GST Example/Documentation */}
        <Route path="/gst-breakdown-example" element={<GSTBreakdownExample />} />
        
        {/* Projects */}
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/new" element={<ProjectEntryPage />} />
        <Route path="/projects/:id/edit" element={<ProjectEntryPage />} />
        
        {/* Other */}
        <Route path="/vouchers" element={<VouchersPage />} />
        <Route path="/vouchers/new" element={<VoucherEntryPage />} />
        <Route path="/vouchers/:id/edit" element={<VoucherEntryPage />} />
        
        <Route path="/debit-credit-notes" element={<DebitCreditNotesPage />} />
        <Route path="/debit-notes/new" element={<DebitNoteEntryPage />} />
        <Route path="/debit-notes/:id/edit" element={<DebitNoteEntryPage />} />
        <Route path="/credit-notes/new" element={<CreditNoteEntryPage />} />
        <Route path="/credit-notes/:id/edit" element={<CreditNoteEntryPage />} />
        
        {/* Master routes */}
        <Route path="/masters/companies" element={<CompanyMasterPage />} />
        <Route path="/masters/companies/create" element={<CompanyEntryPage />} />
        <Route path="/masters/companies/edit/:id" element={<CompanyEntryPage />} />
        
        <Route path="/masters/divisions" element={<DivisionMasterPage />} />
        <Route path="/masters/divisions/create" element={<DivisionEntryPage />} />
        <Route path="/masters/divisions/edit/:id" element={<DivisionEntryPage />} />
        
        <Route path="/masters/accounts" element={<AccountsPage />} />
        <Route path="/masters/accounts/new" element={<AccountEntryPage />} />
        <Route path="/masters/accounts/:id/edit" element={<AccountEntryPage />} />
        
        <Route path="/masters/suppliers" element={<SuppliersPage />} />
        <Route path="/masters/suppliers/new" element={<SupplierEntryPage />} />
        <Route path="/masters/suppliers/:id/edit" element={<SupplierEntryPage />} />
        
        <Route path="/masters/cities" element={<CitiesPage />} />
        <Route path="/masters/cities/new" element={<CityEntryPage />} />
        <Route path="/masters/cities/:id" element={<CityEntryPage />} />
        
        <Route path="/masters/brokers" element={<BrokersPage />} />
        <Route path="/masters/brokers/new" element={<BrokerEntryPage />} />
        <Route path="/masters/brokers/:id/edit" element={<BrokerEntryPage />} />
        
        <Route path="/masters/salespersons" element={<SalespersonsPage />} />
        <Route path="/masters/salespersons/new" element={<SalespersonEntryPage />} />
        <Route path="/masters/salespersons/:id/edit" element={<SalespersonEntryPage />} />
        
        <Route path="/masters/transport" element={<TransportPage />} />
        <Route path="/masters/transport/new" element={<TransportEntryPage />} />
        <Route path="/masters/transport/:id/edit" element={<TransportEntryPage />} />
        
        <Route path="/masters/groups" element={<GroupsPage />} />
        <Route path="/masters/groups/new" element={<GroupEntryPage />} />
        <Route path="/masters/groups/:id/edit" element={<GroupEntryPage />} />
        
        <Route path="/masters/categories" element={<CategoriesPage />} />
        <Route path="/masters/categories/new" element={<CategoryEntryPage />} />
        <Route path="/masters/categories/:id/edit" element={<CategoryEntryPage />} />
        
        <Route path="/masters/trucks" element={<TrucksPage />} />
        <Route path="/masters/trucks/new" element={<TruckEntryPage />} />
        <Route path="/masters/trucks/:id/edit" element={<TruckEntryPage />} />
        
        <Route path="/masters/tds" element={<TDSPage />} />
        <Route path="/masters/tds/new" element={<TDSEntryPage />} />
        <Route path="/masters/tds/:id/edit" element={<TDSEntryPage />} />
        
        <Route path="/masters/gst" element={<GSTPage />} />
        <Route path="/masters/gst/new" element={<GSTEntryPage />} />
        <Route path="/masters/gst/:id/edit" element={<GSTEntryPage />} />
        
        <Route path="/masters/users" element={<UsersPage />} />
        <Route path="/masters/users/create" element={<UserEntryPage />} />
        <Route path="/masters/users/edit/:id" element={<UserEntryPage />} />
        
        {/* Help System */}
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/help-demo" element={<HelpDemo />} />
        <Route path="/video-help" element={<VideoHelpCenter />} />
        <Route path="/video-help/:id" element={<VideoPage />} />
        
        {/* Authorization System */}
        <Route path="/authorization-demo" element={<AuthorizationDemoPage />} />
        <Route path="/maker" element={<MakerPage />} />
        <Route path="/checker" element={<CheckerPage />} />
        <Route path="/admin-authorization" element={<AdminAuthorizationPage />} />
        <Route path="/audit-log" element={<AuditLogPage />} />
        <Route path="/exception-report" element={<ExceptionReportPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/series-authorization" element={<SeriesAuthorizationPage />} />
        
        {/* Support & Data Migration */}
        <Route path="/support" element={<SupportPage />} />
        <Route path="/data-migration" element={<DataMigrationPage />} />
        
        {/* Ticket Management & Audit Trail */}
        <Route path="/admin-portal" element={<AdminPortal />} />
        <Route path="/ticket-management" element={<TicketManagement />} />
        <Route path="/audit-trail" element={<AuditTrail />} />
        
        {/* Send Documents */}
        <Route path="/send-documents" element={<SendDocumentDemo />} />
      </Route>
      
      {/* Redirects */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}