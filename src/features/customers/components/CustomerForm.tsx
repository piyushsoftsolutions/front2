import { useForm } from "react-hook-form@7.55.0";
import { useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Switch } from "../../../components/ui/switch";
import { Autocomplete, AutocompleteOption } from "../../../components/ui/autocomplete";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Separator } from "../../../components/ui/separator";
import { useCreateCustomerMutation, useUpdateCustomerMutation } from "../api/customersApi";
import { useGetCitiesQuery } from "../../cities/api/citiesApi";
import { CityForm } from "../../cities/components/CityForm";
import { toast } from "sonner@2.0.3";
import { useTerminology } from "../../../hooks/useIndustryConfig";
import { useGetNextAccountCodeQuery } from "../../accounts/api/accountsApi";

interface CustomerFormData {
	code: string;
	name: string;
	email: string;
	phone: string;
	address: string;
	city: string | null;
	state: string;
	zipCode: string;
	country: string;
	gstNumber: string;
	panNumber: string;
	industry: string;
	// industryType: string;
	paymentTerms: string;
	creditLimit: number;
	isActive: boolean;
	notes: string;
	contactPerson: string;
	website: string;
}

interface CustomerFormProps {
	customer?: any;
	onSuccess?: () => void;
	onCancel?: () => void;
}

const INDIAN_STATES = [
	"Andhra Pradesh",
	"Arunachal Pradesh",
	"Assam",
	"Bihar",
	"Chhattisgarh",
	"Goa",
	"Gujarat",
	"Haryana",
	"Himachal Pradesh",
	"Jharkhand",
	"Karnataka",
	"Kerala",
	"Madhya Pradesh",
	"Maharashtra",
	"Manipur",
	"Meghalaya",
	"Mizoram",
	"Nagaland",
	"Odisha",
	"Punjab",
	"Rajasthan",
	"Sikkim",
	"Tamil Nadu",
	"Telangana",
	"Tripura",
	"Uttar Pradesh",
	"Uttarakhand",
	"West Bengal",
	"Delhi", // Optional: agar union territory bhi chahiye
	"Andaman and Nicobar Islands",
	"Chandigarh",
	"Dadra and Nagar Haveli and Daman and Diu",
	"Lakshadweep",
	"Puducherry",
	"Jammu and Kashmir",
	"Ladakh",
];

// Ab yeh use karo state dropdown ke liye
const stateOptions: AutocompleteOption[] = INDIAN_STATES.map((state) => ({
	value: state,
	label: state,
}));

const companyTypeOptions: AutocompleteOption[] = [
	{ value: "manufacturer", label: "Manufacturing" },
	{ value: "trader", label: "Trading" },
	{ value: "service", label: "Service Provider" },
	{ value: "retail", label: "Retail" },
	{ value: "wholesale", label: "Wholesale" },
];

const currencyOptions: AutocompleteOption[] = [
	{ value: "INR", label: "Indian Rupee (₹)" },
	{ value: "USD", label: "US Dollar ($)" },
	{ value: "EUR", label: "Euro (€)" },
	{ value: "GBP", label: "British Pound (£)" },
];

const countryOptions: AutocompleteOption[] = [
	{ value: "India", label: "India" },
	{ value: "USA", label: "United States" },
	{ value: "UK", label: "United Kingdom" },
	{ value: "UAE", label: "United Arab Emirates" },
];

const industryOptions: AutocompleteOption[] = [
	{ value: "textile", label: "Textile" },
	{ value: "automotive", label: "Automotive" },
	{ value: "electronics", label: "Electronics" },
	{ value: "chemicals", label: "Chemicals" },
	{ value: "food", label: "Food & Beverage" },
	{ value: "pharma", label: "Pharmaceuticals" },
];

export function CustomerForm({
	customer,
	onSuccess,
	onCancel,
}: CustomerFormProps) {
	const isEditMode = !!customer;
	const terminology = useTerminology();
	const [createCustomer, { isLoading: isCreating }] =
		useCreateCustomerMutation();
	const [updateCustomer, { isLoading: isUpdating }] =
		useUpdateCustomerMutation();
	const { data: nextCode } = useGetNextAccountCodeQuery("Customer", {
		// skip: isEditMode,
		refetchOnMountOrArgChange: true,
	});
	console.log("nextCode for customer:", nextCode);

	// Fetch cities for autocomplete
	const {
		data: citiesData,
		isLoading: citiesLoading,
		refetch: refetchCities,
	} = useGetCitiesQuery();
	const cities = citiesData?.cities || [];
	console.log("cities:", cities);

	const cityOptions: AutocompleteOption[] = cities
		.filter((c) => c.isActive)
		.map((c) => ({
			value: c._id,
			label: c.name,
			description: `${c.state} - ${c.pinCode || "N/A"}`,
		}));

	const {
		register,
		handleSubmit,
		setValue,
		watch,
		formState: { errors },
	} = useForm<CustomerFormData>({
		defaultValues: {
			code: "",
			name: "",
			email: "",
			phone: "",
			address: "",
			city: null,
			state: "",
			zipCode: "",
			country: "India",
			gstNumber: "",
			panNumber: "",
			industry: "",
			// industryType: "",
			paymentTerms: "Net 30",
			creditLimit: 100000,
			isActive: true,
		},
	});

	useEffect(() => {
		if (!isEditMode && nextCode) {
			setValue("code", nextCode);
		}
	}, [nextCode, isEditMode, setValue]);

	// Watch city field to auto-populate state
	const selectedCityId = watch("city");
	useEffect(() => {
		if (selectedCityId) {
			const selectedCity = cities.find((c) => c._id === selectedCityId);
			if (selectedCity && selectedCity.state) {
				setValue("state", selectedCity.state);
				setValue("zipCode", selectedCity.pinCode || "");
			}
		}
	}, [selectedCityId, cities, setValue]);

	// Populate form if editing
	useEffect(() => {
		if (customer) {
			Object.keys(customer).forEach((key) => {
				console.log("setting key:", key, "value:", customer[key]);
				if (key === "city") {
					setValue("city", customer.city?._id || null);
					return;
				}
				setValue(key as any, customer[key]);
			});
		}
	}, [customer, setValue]);
	const watchCompanyType = watch("companyType");
	const watchCurrency = watch("currency");
	const watchCountry = watch("country");
	const watchState = watch("state");
	const watchIndustry = watch("industry");
	const watchIsActive = watch("isActive");
	const watchIsTaxExempt = watch("isTaxExempt");

	const onSubmit = async (data: CustomerFormData) => {
		const payload = {
			...data,
			bookCode: `CUS-${data.code}`,
			main_bk: "Customer",
		};

		try {
			if (isEditMode) {
				await updateCustomer({ id: customer._id, data: payload }).unwrap();
				toast.success(`${terminology.customerLabel} updated successfully`);
			} else {
				await createCustomer(payload).unwrap();
				toast.success(`${terminology.customerLabel} created successfully`);
			}
			onSuccess?.();
		} catch (error) {
			toast.error(
				isEditMode ? "Failed to update customer" : "Failed to create customer"
			);
			console.error("Customer form error:", error);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
			<Card>
				<CardHeader>
					<CardTitle>Basic Information</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="code">Customer Code *</Label>
							<Input
								id="code"
								readOnly={isEditMode}
								{...register("code", { required: "Customer code is required" })}
								placeholder="e.g., Cus-001"
								onInput={(e) => {
									e.target.value = e.target.value.replace(/[^0-9]/g, "");
								}}
							/>
							{errors.code && (
								<p className="text-sm text-destructive">
									{errors.code.message}
								</p>
							)}
						</div>
						<div className="space-y-2">
							<Label htmlFor="name">{terminology.customerLabel} Name *</Label>
							<Input
								id="name"
								{...register("name", {
									required: `${terminology.customerLabel} name is required`,
								})}
								placeholder={`Enter ${terminology.customerLabel.toLowerCase()} name`}
							/>
							{errors.name && (
								<span className="text-sm text-destructive">
									{errors.name.message}
								</span>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="contactPerson">Contact Person</Label>
							<Input
								id="contactPerson"
								{...register("contactPerson")}
								placeholder="Enter contact person name"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="email">Email *</Label>
							<Input
								id="email"
								type="email"
								{...register("email", {
									required: "Email is required",
									pattern: {
										value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
										message: "Invalid email address",
									},
								})}
								placeholder="customer@example.com"
							/>
							{errors.email && (
								<span className="text-sm text-destructive">
									{errors.email.message}
								</span>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="phone">Phone *</Label>
							<Input
								id="phone"
								{...register("phone", { required: "Phone is required" })}
								placeholder="+91 98765 43210"
							/>
							{errors.phone && (
								<span className="text-sm text-destructive">
									{errors.phone.message}
								</span>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="website">Website</Label>
							<Input
								id="website"
								{...register("website")}
								placeholder="https://example.com"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="gstNumber">GST Number</Label>
							<Input
								id="gstNumber"
								{...register("gstNumber")}
								placeholder="24AAACP1234A1Z5"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="panNumber">PAN Number</Label>
							<Input
								id="panNumber"
								{...register("panNumber")}
								placeholder="AAACP1234A"
							/>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Address Information</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="address">Street Address</Label>
						<Textarea
							id="address"
							{...register("address")}
							placeholder="Enter street address"
							rows={2}
						/>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="city">City</Label>
							<Autocomplete
								value={watch("city")}
								onChange={(value) => setValue("city", value || null)}
								options={cityOptions}
								placeholder="Select or create city"
								loading={citiesLoading}
								allowCreate={true}
								createLabel="Create New City"
								onCreateRender={() => (
									<CityForm
										onSuccess={() => {
											refetchCities();
											toast.success(
												"City created successfully! Select from dropdown."
											);
										}}
										onCancel={() => {}}
										isModal={true}
									/>
								)}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="state">State</Label>
							<Autocomplete
								value={watchState}
								onChange={(value) => setValue("state", value || "")}
								options={stateOptions}
								placeholder="Select state"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="zipCode">ZIP / Postal Code</Label>
							<Input
								id="zipCode"
								{...register("zipCode")}
								placeholder="380015"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="country">Country</Label>
							<Autocomplete
								value={watchCountry}
								onChange={(value) => setValue("country", value || "India")}
								options={countryOptions}
								placeholder="Select country"
							/>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Business Information</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="companyType">Company Type</Label>
							<Autocomplete
								value={watchCompanyType}
								onChange={(value) => setValue("companyType", value || "")}
								options={companyTypeOptions}
								placeholder="Select company type"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="industry">Industry</Label>
							<Autocomplete
								value={watchIndustry}
								onChange={(value) => setValue("industry", value || "")}
								options={industryOptions}
								placeholder="Select industry"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="currency">Currency</Label>
							<Autocomplete
								value={watchCurrency}
								onChange={(value) => setValue("currency", value || "INR")}
								options={currencyOptions}
								placeholder="Select currency"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="paymentTerms">Payment Terms (Days)</Label>
							<Input
								id="paymentTerms"
								type="number"
								{...register("paymentTerms", { valueAsNumber: true })}
								placeholder="30"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="creditLimit">Credit Limit</Label>
							<Input
								id="creditLimit"
								type="number"
								{...register("creditLimit", { valueAsNumber: true })}
								placeholder="500000"
							/>
						</div>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Additional Settings</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<Label htmlFor="isActive">Active Status</Label>
							<p className="text-sm text-muted-foreground">
								Inactive customers cannot be selected in transactions
							</p>
						</div>
						<Switch
							id="isActive"
							checked={watchIsActive}
							onCheckedChange={(checked) => setValue("isActive", checked)}
						/>
					</div>

					<Separator />

					<div className="flex items-center justify-between">
						<div className="space-y-0.5">
							<Label htmlFor="isTaxExempt">Tax Exempt</Label>
							<p className="text-sm text-muted-foreground">
								Mark if this customer is exempt from taxes
							</p>
						</div>
						<Switch
							id="isTaxExempt"
							checked={watchIsTaxExempt}
							onCheckedChange={(checked) => setValue("isTaxExempt", checked)}
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="notes">Notes</Label>
						<Textarea
							id="notes"
							{...register("notes")}
							placeholder="Additional notes about the customer"
							rows={3}
						/>
					</div>
				</CardContent>
			</Card>

			<div className="flex justify-end gap-3">
				<Button type="button" variant="outline" onClick={onCancel}>
					Cancel
				</Button>
				<Button type="submit" disabled={isCreating || isUpdating}>
					{isCreating || isUpdating
						? "Saving..."
						: isEditMode
						? `Update ${terminology.customerLabel}`
						: `Create ${terminology.customerLabel}`}
				</Button>
			</div>
		</form>
	);
}