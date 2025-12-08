/**
 * Hook to get industry configuration based on company settings
 */

import { useGetCompaniesQuery } from "../features/companies/api/companiesApi";
import {
	getIndustryConfig,
	getTerminology,
	type IndustryType,
} from "../config/industry-templates";

export const useIndustryConfig = () => {
  const { data: companiesData } = useGetCompaniesQuery();
  const companies = companiesData?.companies || [];

	// Get the active company (assuming first active company or first company)
	const activeCompany = companies.find((c) => c.isActive) || companies[0];
  
  const industryType: IndustryType = activeCompany?.industryType || "trading";
	const industryConfig = getIndustryConfig(industryType);
  
  const isGarmentIndustry = industryType === "garment";
  
  return {
		industryType,
		industryConfig,
		isGarmentIndustry,
		company: activeCompany,
	};
};

/**
 * Hook to get industry-specific terminology
 */
export const useTerminology = () => {
  const { industryType } = useIndustryConfig();
  
  return {
		productLabel: getTerminology(industryType, "product", "Product"),
		customerLabel: getTerminology(industryType, "customer", "Customer"),
		supplierLabel: getTerminology(industryType, "supplier", "Supplier"),
		batchLabel: getTerminology(industryType, "batch", "Batch"),
		categoryLabel: getTerminology(industryType, "category", "Category"),
	};
};