import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { appReducers } from "./rootReducer";
import { authApi } from "../features/auth/api/authApi";
import { companiesApi } from "../features/companies/api/companiesApi";
import { divisionsApi } from "../features/divisions/api/divisionsApi";
import { customersApi } from "../features/customers/api/customersApi";
import { productsApi } from "../features/products/api/productsApi";
import { invoicesApi } from "../features/invoices/api/invoicesApi";
import { purchasesApi } from "../features/purchases/api/purchasesApi";
import { expensesApi } from "../features/expenses/api/expensesApi";
import { vouchersApi } from "../features/vouchers/api/vouchersApi";
import { reportsApi } from "../features/reports/api/reportsApi";
import { accountsApi } from "../features/accounts/api/accountsApi";
import { suppliersApi } from "../features/suppliers/api/suppliersApi";
import { brokersApi } from "../features/brokers/api/brokersApi";
import { salespersonsApi } from "../features/salespersons/api/salespersonsApi";
import { transportApi } from "../features/transport/api/transportApi";
import { groupsApi } from "../features/groups/api/groupsApi";
import { categoriesApi } from "../features/categories/api/categoriesApi";
import { trucksApi } from "../features/trucks/api/trucksApi";
import { salesOrdersApi } from "../features/sales-orders/api/salesOrdersApi";
import { salesReturnsApi } from "../features/sales-returns/api/salesReturnsApi";
import { purchaseOrdersApi } from "../features/purchase-orders/api/purchaseOrdersApi";
import { purchaseReturnsApi } from "../features/purchase-returns/api/purchaseReturnsApi";
import { materialReceiptApi } from "../features/material-receipt/api/materialReceiptApi";
import { outwardChallanApi } from "../features/outward-challan/api/outwardChallanApi";
import { vehicleInApi } from "../features/vehicle-in/api/vehicleInApi";
import { qcInspectionApi } from "../features/qc-inspection/api/qcInspectionApi";
import { notesApi } from "../features/notes/api/notesApi";
import { usersApi } from "../features/users/api/usersApi";
import { tdsApi } from "../features/tds/api/tdsApi";
import { projectsApi } from "../features/projects/api/projectsApi";
import { dashboardApi } from "../features/dashboard/api/dashboardApi";
import { settingsApi } from "../features/settings/api/settingsApi";
import { productionApi } from "../features/production/api/productionApi";
import { pettyCashApi } from "../features/petty-cash/api/pettyCashApi";
import { bankReconciliationApi } from "../features/bank-reconciliation/api/bankReconciliationApi";
import { customReportsApi } from "../features/custom-reports/api/customReportsApi";
import { gstApi } from "../features/gst/api/gstApi";
import { citiesApi } from "../features/cities/api/citiesApi";
import { garmentProductionApi } from "../features/garment-production/api/garmentProductionApi";

// ------------------------------------------------------------------
// 🔥 Load persisted Redux state
// ------------------------------------------------------------------
const loadPersistedState = () => {
  try {
    const data = localStorage.getItem("reduxState");
    if (!data) return undefined;
    return JSON.parse(data);
  } catch {
    return undefined;
  }
};

// ------------------------------------------------------------------
// 🔥 Save Redux state (only auth slice)
// ------------------------------------------------------------------
const savePersistedState = (state: any) => {
  try {
    const toSave = {
      auth: state.auth,
    };
    localStorage.setItem("reduxState", JSON.stringify(toSave));
  } catch {}
};

const preloadedState = loadPersistedState();
// ------------------------------------------------------------------

export const store = configureStore({
	reducer: {
		// Non-API reducers
		...appReducers,
		// RTK Query API reducers
		[authApi.reducerPath]: authApi.reducer,
		[companiesApi.reducerPath]: companiesApi.reducer,
		[divisionsApi.reducerPath]: divisionsApi.reducer,
		[customersApi.reducerPath]: customersApi.reducer,
		[productsApi.reducerPath]: productsApi.reducer,
		[invoicesApi.reducerPath]: invoicesApi.reducer,
		[purchasesApi.reducerPath]: purchasesApi.reducer,
		[expensesApi.reducerPath]: expensesApi.reducer,
		[vouchersApi.reducerPath]: vouchersApi.reducer,
		[reportsApi.reducerPath]: reportsApi.reducer,
		[accountsApi.reducerPath]: accountsApi.reducer,
		[suppliersApi.reducerPath]: suppliersApi.reducer,
		[brokersApi.reducerPath]: brokersApi.reducer,
		[salespersonsApi.reducerPath]: salespersonsApi.reducer,
		[transportApi.reducerPath]: transportApi.reducer,
		[groupsApi.reducerPath]: groupsApi.reducer,
		[categoriesApi.reducerPath]: categoriesApi.reducer,
		[trucksApi.reducerPath]: trucksApi.reducer,
		[salesOrdersApi.reducerPath]: salesOrdersApi.reducer,
		[salesReturnsApi.reducerPath]: salesReturnsApi.reducer,
		[purchaseOrdersApi.reducerPath]: purchaseOrdersApi.reducer,
		[purchaseReturnsApi.reducerPath]: purchaseReturnsApi.reducer,
		[materialReceiptApi.reducerPath]: materialReceiptApi.reducer,
		[outwardChallanApi.reducerPath]: outwardChallanApi.reducer,
		[vehicleInApi.reducerPath]: vehicleInApi.reducer,
		[qcInspectionApi.reducerPath]: qcInspectionApi.reducer,
		[notesApi.reducerPath]: notesApi.reducer,
		[usersApi.reducerPath]: usersApi.reducer,
		[tdsApi.reducerPath]: tdsApi.reducer,
		[projectsApi.reducerPath]: projectsApi.reducer,
		[dashboardApi.reducerPath]: dashboardApi.reducer,
		[settingsApi.reducerPath]: settingsApi.reducer,
		[productionApi.reducerPath]: productionApi.reducer,
		[pettyCashApi.reducerPath]: pettyCashApi.reducer,
		[bankReconciliationApi.reducerPath]: bankReconciliationApi.reducer,
		[customReportsApi.reducerPath]: customReportsApi.reducer,
		[gstApi.reducerPath]: gstApi.reducer,
		[citiesApi.reducerPath]: citiesApi.reducer,
		[garmentProductionApi.reducerPath]: garmentProductionApi.reducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(
			authApi.middleware,
			companiesApi.middleware,
			divisionsApi.middleware,
			customersApi.middleware,
			productsApi.middleware,
			invoicesApi.middleware,
			purchasesApi.middleware,
			expensesApi.middleware,
			vouchersApi.middleware,
			reportsApi.middleware,
			accountsApi.middleware,
			suppliersApi.middleware,
			brokersApi.middleware,
			salespersonsApi.middleware,
			transportApi.middleware,
			groupsApi.middleware,
			categoriesApi.middleware,
			trucksApi.middleware,
			salesOrdersApi.middleware,
			salesReturnsApi.middleware,
			purchaseOrdersApi.middleware,
			purchaseReturnsApi.middleware,
			materialReceiptApi.middleware,
			outwardChallanApi.middleware,
			vehicleInApi.middleware,
			qcInspectionApi.middleware,
			notesApi.middleware,
			usersApi.middleware,
			tdsApi.middleware,
			projectsApi.middleware,
			dashboardApi.middleware,
			settingsApi.middleware,
			productionApi.middleware,
			pettyCashApi.middleware,
			bankReconciliationApi.middleware,
			customReportsApi.middleware,
			gstApi.middleware,
			citiesApi.middleware,
			garmentProductionApi.middleware
		),
	// ✔ Restore auth state on refresh
	preloadedState,
});

// ------------------------------------------------------------------
// 🔥 Persist state on every change
// ------------------------------------------------------------------
store.subscribe(() => {
  savePersistedState(store.getState());
});

// Enable refetchOnFocus/refetchOnReconnect behaviors
setupListeners(store.dispatch);

// Initialize offline storage on app load
if (typeof window !== "undefined") {
  import("../utils/offlineStorage").then(({ initDB }) => {
		initDB()
			.then(() => {
				console.log("📦 Offline storage initialized");
			})
			.catch((error) => {
				console.error("Failed to initialize offline storage:", error);
			});
	});
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
