import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Switch } from "../../../components/ui/switch";
import { Autocomplete } from "../../../components/ui/autocomplete";
import { Card } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { DatePicker } from "../../../components/ui/date-picker";
import { toast } from "sonner@2.0.3";
import {
	Save,
	ArrowLeft,
	Building2,
	Landmark,
	TrendingUp,
	Users,
	Package,
} from "lucide-react";
import {
	useCreateAccountMutation,
	useUpdateAccountMutation,
	useGetAccountGroupsQuery,
	useGetNextAccountCodeQuery,
} from "../api/accountsApi";
import type {
	Account,
	AccountFormData,
	AccountGroup,
} from "../types/accountTypes";

interface AccountFormProps {
	account?: Account;
	onSuccess?: () => void;
	onCancel?: () => void;
}

export function AccountForm({
	account,
	onSuccess,
	onCancel,
}: AccountFormProps) {
	const isEdit = !!account;
	const { data: groupsData, isLoading: groupsLoading } =
		useGetAccountGroupsQuery();
	const groups = groupsData?.accountGroups || [];
	const [createAccount, { isLoading: isCreating }] = useCreateAccountMutation();
	const [updateAccount, { isLoading: isUpdating }] = useUpdateAccountMutation();
	const { data: nextCode } = useGetNextAccountCodeQuery("Account", {
		// skip: isEditMode,
		refetchOnMountOrArgChange: true,
	});

	const [selectedGroup, setSelectedGroup] = useState<AccountGroup | null>(null);

	const {
		register,
		control,
		handleSubmit,
		reset,
		watch,
		setValue,
		formState: { errors },
	} = useForm<AccountFormData>({
		defaultValues: {
			code: "",
			name: "",
			displayName: "",
			group: null,
			openingBalance: 0,
			balanceType: "Dr",
			description: "",
			isActive: true,
			// Bank fields
			accountNumber: "",
			ifscCode: "",
			branch: "",
			bankName: "",
			accountType: undefined,
			// Loan fields
			loanAmount: 0,
			interestRate: 0,
			emiAmount: 0,
			loanTenure: 0,
			loanStartDate: "",
			// Fixed Asset fields
			purchaseDate: "",
			purchaseValue: 0,
			depreciationMethod: "SLM",
			depreciationRate: 0,
			usefulLife: 0,
			scrapValue: 0,
			// Customer/Supplier fields
			creditLimit: 0,
			creditDays: 0,
		},
	});

	// Autofill next code when creating new account
	useEffect(() => {
		if (!isEdit && nextCode) {
			setValue("code", nextCode);
		}
	}, [nextCode, isEdit, setValue]);

	useEffect(() => {
		if (account) {
			reset({
				code: account.code,
				name: account.name,
				displayName: account.displayName || "",
				group: account.group?._id || null,
				openingBalance: account.openingBalance,
				balanceType: account.balanceType || "Dr",
				description: account.description || "",
				isActive: account.isActive,
				// Bank fields
				accountNumber: account.accountNumber || "",
				ifscCode: account.ifscCode || "",
				branch: account.branch || "",
				bankName: account.bankName || "",
				accountType: account.accountType,
				// Loan fields
				loanAmount: account.loanAmount || 0,
				interestRate: account.interestRate || 0,
				emiAmount: account.emiAmount || 0,
				loanTenure: account.loanTenure || 0,
				loanStartDate: account.loanStartDate || "",
				// Fixed Asset fields
				purchaseDate: account.purchaseDate || "",
				purchaseValue: account.purchaseValue || 0,
				depreciationMethod: account.depreciationMethod || "SLM",
				depreciationRate: account.depreciationRate || 0,
				usefulLife: account.usefulLife || 0,
				scrapValue: account.scrapValue || 0,
				// Customer/Supplier fields
				creditLimit: account.creditLimit || 0,
				creditDays: account.creditDays || 0,
			});

			// Find and set selected group
			const grp = groups.find((g) => g._id === account.group?._id);
			if (grp) setSelectedGroup(grp);
		}
	}, [account, groups, reset]);

	const onSubmit = async (data: AccountFormData) => {
		const payload = {
			...data,
			bookCode: `ACC-${data?.code}`,
			main_bk: "Account",
		};

		try {
			if (isEdit && account) {
				await updateAccount({ id: account._id, data: payload }).unwrap();
				toast.success("Account updated successfully");
			} else {
				await createAccount(payload).unwrap();
				toast.success("Account created successfully");
				reset();
			}
			onSuccess?.();
		} catch (error: any) {
			toast.error(error?.data?.message || "Failed to save account");
		}
	};

	// Group options with category-based grouping
	const groupOptions = groups.map((g) => ({
		value: g._id,
		label: g.name,
		description: g.category,
		type: g.category, // For groupBy
	}));

	const groupValue = watch("group");

	// Update selected group when group field changes
	// useEffect(() => {
	// 	if (groupValue) {
	// 		const grp = groups.find((g) => g._id === groupValue);
	// 		setSelectedGroup(grp || null);
	// 	}
	// }, [groupValue, groups]);

	useEffect(() => {
		if (!isEdit && !groupValue) {
			// If no group selected, clear all special fields
			setValue("accountNumber", "");
			setValue("ifscCode", "");
			setValue("branch", "");
			setValue("bankName", "");
			setValue("accountType", undefined);

			setValue("loanAmount", 0);
			setValue("interestRate", 0);
			setValue("emiAmount", 0);
			setValue("loanTenure", 0);
			setValue("loanStartDate", "");

			setValue("purchaseDate", "");
			setValue("purchaseValue", 0);
			setValue("depreciationMethod", "SLM");
			setValue("depreciationRate", 0);
			setValue("usefulLife", 0);
			setValue("scrapValue", 0);

			setValue("creditLimit", 0);
			setValue("creditDays", 0);

			return;
		}

		const selected = groups.find((g) => g._id === groupValue);
		if (!selected) return;
		setSelectedGroup(selected || null);

		// Determine what type of group is selected
		const isBank =
			selected.name?.toLowerCase().includes("bank") || selected.isBankAccount;
		const isLoan =
			selected.name?.toLowerCase().includes("loan") || selected.isLoan;
		const isFixedAsset =
			selected.name?.toLowerCase().includes("fixed asset") ||
			selected.isFixedAsset;
		const isParty =
			selected.isCustomerLedger ||
			selected.isSupplierLedger ||
			selected.name?.toLowerCase().includes("customer") ||
			selected.name?.toLowerCase().includes("supplier") ||
			selected.name?.toLowerCase().includes("debtor") ||
			selected.name?.toLowerCase().includes("creditor");

		// Clear fields that don't belong to current group
		if (!isBank) {
			setValue("accountNumber", "");
			setValue("ifscCode", "");
			setValue("branch", "");
			setValue("bankName", "");
			setValue("accountType", undefined);
		}

		if (!isLoan) {
			setValue("loanAmount", 0);
			setValue("interestRate", 0);
			setValue("emiAmount", 0);
			setValue("loanTenure", 0);
			setValue("loanStartDate", "");
		}

		if (!isFixedAsset) {
			setValue("purchaseDate", "");
			setValue("purchaseValue", 0);
			setValue("depreciationMethod", "SLM");
			setValue("depreciationRate", 0);
			setValue("usefulLife", 0);
			setValue("scrapValue", 0);
		}

		if (!isParty) {
			setValue("creditLimit", 0);
			setValue("creditDays", 0);
		}
	}, [groupValue, groups, setValue]);

	const isActive = watch("isActive");

	// Determine which sections to show based on selected group
	const showBankFields =
		selectedGroup?.name?.toLowerCase().includes("bank") ||
		selectedGroup?.isBankAccount;
	const showLoanFields =
		selectedGroup?.name?.toLowerCase().includes("loan") ||
		selectedGroup?.isLoan;
	const showFixedAssetFields =
		selectedGroup?.name?.toLowerCase().includes("fixed asset") ||
		selectedGroup?.isFixedAsset;
	const showCreditFields =
		selectedGroup?.isCustomerLedger ||
		selectedGroup?.isSupplierLedger ||
		selectedGroup?.name?.toLowerCase().includes("debtor") ||
		selectedGroup?.name?.toLowerCase().includes("creditor") ||
		selectedGroup?.name?.toLowerCase().includes("customer") ||
		selectedGroup?.name?.toLowerCase().includes("supplier");

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-4">
					<Button type="button" variant="ghost" size="icon" onClick={onCancel}>
						<ArrowLeft className="h-5 w-5" />
					</Button>
					<div>
						<h1>{isEdit ? "Edit Account" : "Create New Account"}</h1>
						<p className="text-sm text-muted-foreground">
							{isEdit
								? "Update account details"
								: "Add a new account to the ledger"}
						</p>
					</div>
				</div>
				<div className="flex items-center gap-3">
					{isActive ? (
						<Badge variant="default" className="bg-green-600">
							Active
						</Badge>
					) : (
						<Badge variant="secondary" className="bg-gray-500 text-white">
							Inactive
						</Badge>
					)}
					<Button type="button" variant="outline" onClick={onCancel}>
						Cancel
					</Button>
					<Button type="submit" disabled={isCreating || isUpdating}>
						<Save className="mr-2 h-4 w-4" />
						{isCreating || isUpdating
							? "Saving..."
							: isEdit
							? "Update Account"
							: "Create Account"}
					</Button>
				</div>
			</div>

			{/* Basic Information */}
			<Card className="p-6">
				<h3 className="mb-4 flex items-center gap-2">
					<Package className="h-5 w-5 text-primary" />
					Basic Information
				</h3>
				<div className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="code">Account Code *</Label>
							<Input
								id="code"
								readOnly={isEdit}
								{...register("code", { required: "Account code is required" })}
								placeholder="e.g., CA-001"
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
							<Label htmlFor="name">Account Name *</Label>
							<Input
								id="name"
								{...register("name", { required: "Account name is required" })}
								placeholder="e.g., Cash in Hand"
							/>
							{errors.name && (
								<p className="text-sm text-destructive">
									{errors.name.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="displayName">Display Name</Label>
							<Input
								id="displayName"
								{...register("displayName")}
								placeholder="Short name for display"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="group">Account Group *</Label>
							<Controller
								name="group"
								control={control}
								rules={{ required: "Account group is required" }}
								render={({ field }) => (
									<Autocomplete
										options={groupOptions}
										value={field.value}
										onChange={field.onChange}
										placeholder="Select account group"
										loading={groupsLoading}
										groupBy="type"
									/>
								)}
							/>
							{errors.group && (
								<p className="text-sm text-destructive">
									{errors.group.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="openingBalance">Opening Balance</Label>
							<Input
								id="openingBalance"
								type="number"
								step="0.01"
								{...register("openingBalance", { valueAsNumber: true })}
								placeholder="0.00"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="balanceType">Balance Type</Label>
							<Controller
								name="balanceType"
								control={control}
								render={({ field }) => (
									<Autocomplete
										options={[
											{ value: "Dr", label: "Debit (Dr)" },
											{ value: "Cr", label: "Credit (Cr)" },
										]}
										value={field.value || "Dr"}
										onChange={field.onChange}
										placeholder="Select balance type"
										searchable={false}
									/>
								)}
							/>
						</div>
					</div>

					<div className="space-y-2">
						<Label htmlFor="description">Description</Label>
						<Textarea
							id="description"
							{...register("description")}
							placeholder="Enter account description"
							rows={3}
						/>
					</div>

					<div className="flex items-center space-x-2">
						<Controller
							name="isActive"
							control={control}
							render={({ field }) => (
								<Switch
									id="isActive"
									checked={field.value}
									onCheckedChange={field.onChange}
								/>
							)}
						/>
						<Label htmlFor="isActive">Active</Label>
					</div>
				</div>
			</Card>

			{/* Bank Account Fields */}
			{showBankFields && (
				<Card className="p-6">
					<h3 className="mb-4 flex items-center gap-2">
						<Landmark className="h-5 w-5 text-blue-600" />
						Bank Account Details
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="bankName">Bank Name</Label>
							<Input
								id="bankName"
								{...register("bankName")}
								placeholder="e.g., State Bank of India"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="accountType">Account Type</Label>
							<Controller
								name="accountType"
								control={control}
								render={({ field }) => (
									<Autocomplete
										options={[
											{ value: "Savings", label: "Savings Account" },
											{ value: "Current", label: "Current Account" },
											{ value: "OD", label: "Overdraft (OD)" },
											{ value: "CC", label: "Cash Credit (CC)" },
										]}
										value={field.value || ""}
										onChange={field.onChange}
										placeholder="Select account type"
										searchable={false}
									/>
								)}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="accountNumber">Account Number</Label>
							<Input
								id="accountNumber"
								{...register("accountNumber")}
								placeholder="Enter account number"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="ifscCode">IFSC Code</Label>
							<Input
								id="ifscCode"
								{...register("ifscCode")}
								placeholder="e.g., SBIN0001234"
							/>
						</div>

						<div className="space-y-2 md:col-span-2">
							<Label htmlFor="branch">Branch Name</Label>
							<Input
								id="branch"
								{...register("branch")}
								placeholder="e.g., Ahmedabad Main Branch"
							/>
						</div>
					</div>
				</Card>
			)}

			{/* Loan/Liability Fields */}
			{showLoanFields && (
				<Card className="p-6">
					<h3 className="mb-4 flex items-center gap-2">
						<TrendingUp className="h-5 w-5 text-orange-600" />
						Loan Details
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="loanAmount">Loan Amount</Label>
							<Input
								id="loanAmount"
								type="number"
								step="0.01"
								{...register("loanAmount", { valueAsNumber: true })}
								placeholder="0.00"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="interestRate">Interest Rate (%)</Label>
							<Input
								id="interestRate"
								type="number"
								step="0.01"
								{...register("interestRate", { valueAsNumber: true })}
								placeholder="e.g., 9.5"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="emiAmount">EMI Amount</Label>
							<Input
								id="emiAmount"
								type="number"
								step="0.01"
								{...register("emiAmount", { valueAsNumber: true })}
								placeholder="0.00"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="loanTenure">Loan Tenure (Months)</Label>
							<Input
								id="loanTenure"
								type="number"
								{...register("loanTenure", { valueAsNumber: true })}
								placeholder="e.g., 60"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="loanStartDate">Loan Start Date</Label>
							<Controller
								name="loanStartDate"
								control={control}
								render={({ field }) => (
									<DatePicker
										restrictToFinancialYear={false}
										value={field.value ? new Date(field.value) : undefined}
										onChange={(date) =>
											field.onChange(date?.toISOString().split("T")[0] || "")
										}
										placeholder="Select start date"
									/>
								)}
							/>
						</div>
					</div>
				</Card>
			)}

			{/* Fixed Asset Fields */}
			{showFixedAssetFields && (
				<Card className="p-6">
					<h3 className="mb-4 flex items-center gap-2">
						<Building2 className="h-5 w-5 text-green-600" />
						Fixed Asset Details
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="purchaseDate">Purchase Date</Label>
							<Controller
								name="purchaseDate"
								control={control}
								render={({ field }) => (
									<DatePicker
										restrictToFinancialYear={false}
										value={field.value ? new Date(field.value) : undefined}
										onChange={(date) =>
											field.onChange(date?.toISOString().split("T")[0] || "")
										}
										placeholder="Select purchase date"
									/>
								)}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="purchaseValue">Purchase Value</Label>
							<Input
								id="purchaseValue"
								type="number"
								step="0.01"
								{...register("purchaseValue", { valueAsNumber: true })}
								placeholder="0.00"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="depreciationMethod">Depreciation Method</Label>
							<Controller
								name="depreciationMethod"
								control={control}
								render={({ field }) => (
									<Autocomplete
										options={[
											{ value: "SLM", label: "Straight Line Method (SLM)" },
											{ value: "WDV", label: "Written Down Value (WDV)" },
											{
												value: "Units of Production",
												label: "Units of Production",
											},
										]}
										value={field.value || "SLM"}
										onChange={field.onChange}
										placeholder="Select method"
										searchable={false}
									/>
								)}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="depreciationRate">Depreciation Rate (%)</Label>
							<Input
								id="depreciationRate"
								type="number"
								step="0.01"
								{...register("depreciationRate", { valueAsNumber: true })}
								placeholder="e.g., 10"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="usefulLife">Useful Life (Years)</Label>
							<Input
								id="usefulLife"
								type="number"
								{...register("usefulLife", { valueAsNumber: true })}
								placeholder="e.g., 10"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="scrapValue">Scrap/Residual Value</Label>
							<Input
								id="scrapValue"
								type="number"
								step="0.01"
								{...register("scrapValue", { valueAsNumber: true })}
								placeholder="0.00"
							/>
						</div>
					</div>
				</Card>
			)}

			{/* Customer/Supplier Ledger Fields */}
			{showCreditFields && (
				<Card className="p-6">
					<h3 className="mb-4 flex items-center gap-2">
						<Users className="h-5 w-5 text-purple-600" />
						Credit Terms
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="creditLimit">Credit Limit</Label>
							<Input
								id="creditLimit"
								type="number"
								step="0.01"
								{...register("creditLimit", { valueAsNumber: true })}
								placeholder="0.00"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="creditDays">Credit Days</Label>
							<Input
								id="creditDays"
								type="number"
								{...register("creditDays", { valueAsNumber: true })}
								placeholder="e.g., 30"
							/>
						</div>
					</div>
				</Card>
			)}
		</form>
	);
}
