import type { Division } from "../../../app/types";
import { INDIAN_STATES } from "../../../utils/constants";
import { parseLocalDate, formatLocalDate } from "../../../utils/dateHelpers";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Switch } from "../../../components/ui/switch";
import { DatePicker } from "../../../components/ui/date-picker";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "../../../components/ui/select";
import { Autocomplete } from "../../../components/ui/autocomplete";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "../../../components/ui/card";
import { toast } from "sonner@2.0.3";
import { Save, ArrowLeft, Building, MapPin, User, Factory } from "lucide-react";
import {
	useGetDivisionByIdQuery,
	useCreateDivisionMutation,
	useUpdateDivisionMutation,
} from "../api/divisionsApi";
import { useGetCompaniesQuery } from "../../companies/api/companiesApi";
import { useGetCitiesQuery } from "../../cities/api/citiesApi";
import { CityForm } from "../../cities/components/CityForm";
import type { Division } from "../types/divisionTypes";

export function DivisionEntry() {
  const navigate = useNavigate();
	const { id } = useParams();
	const isEdit = !!id;

	const { data: division, isLoading: isLoadingDivision } =
		useGetDivisionByIdQuery(id!, { skip: !id });
	const [createDivision, { isLoading: isCreating }] =
		useCreateDivisionMutation();
	const [updateDivision, { isLoading: isUpdating }] =
		useUpdateDivisionMutation();
	const { data: companies } = useGetCompaniesQuery();
	const {
		data: citiesData,
		isLoading: citiesLoading,
		refetch: refetchCities,
	} = useGetCitiesQuery();
	const cities = citiesData?.cities || [];

	const cityOptions = cities
		.filter((c) => c.isActive)
		.map((c) => ({
			value: c._id,
			label: c.name,
			description: `${c.state} - ${c.pinCode || "N/A"}`,
		}));

	const {
		register,
		control,
		handleSubmit,
		setValue,
		watch,
		getValues,
		formState: { errors },
	} = useForm<Division>({
		defaultValues: {
			code: "",
			name: "",
			displayName: "",
			type: "" as Division["type"],
			address: "",
			city: null,
			state: "",
			pincode: "",
			phone: "",
			email: "",
			factoryAddress: "",
			factoryCity: null,
			factoryState: "",
			factoryPincode: "",
			factoryPhone: "",
			factoryEmail: "",
			incharge: "",
			isActive: true,
			employeeCount: 0,
			description: "",
			established: "",
		},
	});

	// Auto-fill state & pincode when city changes
	const selectedCityId = watch("city");
	useEffect(() => {
		if (selectedCityId) {
			const selectedCity = cities.find((c) => c._id === selectedCityId);
			if (selectedCity) {
				setValue("state", selectedCity.state, { shouldValidate: true });
				setValue("pincode", selectedCity.pinCode || "", {
					shouldValidate: true,
				});
			}
		} else {
			// Agar city clear kar diya to state/pincode bhi clear kar do (optional)
			setValue("state", "", { shouldValidate: true });
			setValue("pincode", "", { shouldValidate: true });
		}
	}, [selectedCityId, cities, setValue]);

	const selectedFactoryCity = watch("factoryCity");
	useEffect(() => {
		const cityObj = cities.find((c) => c._id === selectedFactoryCity);
		if (cityObj) {
			setValue("factoryState", cityObj.state);
			setValue("factoryPincode", cityObj.pinCode || "");
		}
	}, [selectedFactoryCity, cities]);

	useEffect(() => {
		if (division && isEdit) {
			setValue("code", division.code);
			setValue("name", division.name);
			setValue("displayName", division.displayName);
			setValue("type", division.type);
			setValue("address", division.address);
			setValue("city", division.city?._id || null);
			setValue("state", division.state);
			setValue("pincode", division.pincode);
			setValue("phone", division.phone);
			setValue("email", division.email || "");

			setValue("factoryAddress", division.factoryAddress || "");
			setValue("factoryCity", division.factoryCity?._id || null);
			setValue("factoryState", division.factoryState || "");
			setValue("factoryPincode", division.factoryPincode || "");
			setValue("factoryPhone", division.factoryPhone || "");
			setValue("factoryEmail", division.factoryEmail || "");

			setValue("incharge", division.incharge);
			setValue("isActive", division.isActive);
			setValue("employeeCount", division.employeeCount || 0);
			setValue("description", division.description || "");
			setValue("established", division.established || "");
		}
	}, [division, isEdit, setValue]);

	// const validateForm = () => {
	//   const newErrors: Record<string, string> = {};

	//   if (!getValues("code").trim()) newErrors.code = "Division code is required";
	//   if (!getValues("name").trim()) newErrors.name = "Division name is required";
	//   if (!getValues("displayName").trim()) newErrors.displayName = "Display name is required";
	//   if (!getValues("type")) newErrors.type = "Division type is required";
	//   if (!getValues("address").trim()) newErrors.address = "Address is required";
	//   if (!getValues("city").trim()) newErrors.city = "City is required";
	//   if (!getValues("state").trim()) newErrors.state = "State is required";
	//   if (!getValues("pincode").trim()) newErrors.pincode = "Pincode is required";
	//   if (!getValues("phone").trim()) newErrors.phone = "Phone number is required";
	//   if (!getValues("incharge").trim()) newErrors.incharge = "Incharge person is required";
	//   if (!getValues("established")) newErrors.established = "Established date is required";

	//   // Validate pincode format (6 digits)
	//   const pincodeRegex = /^\d{6}$/;
	//   if (getValues("pincode") && !pincodeRegex.test(getValues("pincode"))) {
	//     newErrors.pincode = "Pincode must be 6 digits";
	//   }

	//   setErrors(newErrors);
	//   return Object.keys(newErrors).length === 0;
	// };

	const onSubmit = async (data: Division) => {
		console.log("Form Data Submitted: ", data);
		try {
			if (isEdit && division) {
				await updateDivision({ id: division._id, data }).unwrap();
				toast.success("Division updated successfully");
			} else {
				await createDivision(data).unwrap();
				toast.success("Division created successfully");
			}
			navigate("/masters/divisions");
		} catch (error) {
			toast.error(
				isEdit ? "Failed to update division" : "Failed to create division"
			);
		}
	};

	const handleCancel = () => {
		navigate("/masters/divisions");
	};

	const isLoading = isCreating || isUpdating || isLoadingDivision;

	const divisionTypes = [
		{ value: "Head Office", label: "Head Office", icon: "🏢" },
		{ value: "Branch Office", label: "Branch Office", icon: "🏪" },
		{ value: "Warehouse", label: "Warehouse", icon: "🏭" },
		{ value: "Sales Office", label: "Sales Office", icon: "💼" },
		{ value: "Factory", label: "Factory", icon: "🏭" },
	];

	return (
		<div className="p-6 space-y-6">
			<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
				{/* Header with Back Navigation and Action Buttons */}
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-4">
						<Button
							type="button"
							variant="ghost"
							size="icon"
							onClick={handleCancel}>
							<ArrowLeft className="h-5 w-5" />
						</Button>
						<div>
							<h1>{isEdit ? "Edit Division" : "Create New Division"}</h1>
							<p className="text-sm text-muted-foreground">
								{isEdit
									? `Editing division: ${division?.name || ""}`
									: "Create a new division master record"}
							</p>
						</div>
					</div>
					<div className="flex items-center gap-3">
						<Button
							type="button"
							variant="outline"
							onClick={handleCancel}
							disabled={isLoading}>
							Cancel
						</Button>
						<Button type="submit" disabled={isLoading}>
							<Save className="mr-2 h-4 w-4" />
							{isLoading
								? "Saving..."
								: isEdit
								? "Update Division"
								: "Create Division"}
						</Button>
					</div>
				</div>
				{/* Basic Information */}
				<Card className="traditional-card">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Building className="h-5 w-5 text-primary" />
							Basic Information
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div className="space-y-2">
								<Label htmlFor="code">Division Code *</Label>
								<Input
									{...register("code", {
										required: "Division code is required",
									})}
									placeholder="e.g., DIV001, BR001"
									onChange={(e) => {
										e.target.value = e.target.value.toUpperCase();
										register("code").onChange(e);
									}}
									className={errors.code ? "border-destructive" : ""}
								/>
								{errors.code && (
									<p className="text-sm text-destructive">
										{errors.code.message}
									</p>
								)}
							</div>

							<div className="space-y-2">
								<Label htmlFor="name">Division Name *</Label>
								<Input
									{...register("name", {
										required: "Division name is required",
									})}
									placeholder="Enter division name"
									className={errors.name ? "border-destructive" : ""}
								/>
								{errors.name && (
									<p className="text-sm text-destructive">
										{errors.name.message}
									</p>
								)}
							</div>

							<div className="space-y-2">
								<Label htmlFor="displayName">Display Name *</Label>
								<Input
									{...register("displayName", {
										required: "Display name is required",
									})}
									placeholder="Enter display name"
									className={errors.displayName ? "border-destructive" : ""}
								/>
								{errors.displayName && (
									<p className="text-sm text-destructive">
										{errors.displayName.message}
									</p>
								)}
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="type">Division Type *</Label>
								<Controller
									name="type"
									control={control}
									rules={{ required: "Division type is required" }}
									render={({ field }) => (
										<Select value={field.value} onValueChange={field.onChange}>
											<SelectTrigger
												className={errors.type ? "border-destructive" : ""}>
												<SelectValue placeholder="Select division type" />
											</SelectTrigger>
											<SelectContent>
												{divisionTypes.map((type) => (
													<SelectItem key={type.value} value={type.value}>
														<span className="flex items-center gap-2">
															<span>{type.icon}</span>
															{type.label}
														</span>
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									)}
								/>
								{errors.type && (
									<p className="text-sm text-destructive">
										{errors.type.message}
									</p>
								)}
							</div>

							<div className="space-y-2">
								<Label htmlFor="established">Established Date *</Label>
								<Controller
									name="established"
									control={control}
									rules={{ required: "Established date is required" }}
									render={({ field }) => (
										<DatePicker
											restrictToFinancialYear={false}
											date={
												field.value ? parseLocalDate(field.value) : undefined
											}
											onDateChange={(date) =>
												field.onChange(date ? formatLocalDate(date) : "")
											}
										/>
									)}
								/>
								{errors.established && (
									<p className="text-sm text-destructive">
										{errors.established.message}
									</p>
								)}
							</div>
						</div>

						<div className="space-y-2">
							<Label htmlFor="description">Description</Label>
							<Textarea
								{...register("description")}
								placeholder="Enter division description"
								rows={3}
							/>
						</div>
					</CardContent>
				</Card>

				{/* Office Address */}
				<Card className="traditional-card">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Building className="h-5 w-5 text-blue-600" />
							Office Address
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor="officeAddress">Office Address</Label>
							<Textarea
								id="officeAddress"
								{...register("address")}
								// value={getValues("officeAddress")}
								// onChange={(e) => setValue("officeAddress", e.target.value)}
								placeholder="Enter office address"
								rows={2}
							/>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div className="space-y-2">
								<Label htmlFor="city">Office City</Label>
								<Controller
									name="city"
									control={control}
									render={({ field }) => (
										<Autocomplete
											value={field.value || null}
											onChange={field.onChange}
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
									)}
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="officeState">Office State</Label>
								<Controller
									name="state"
									control={control}
									render={({ field }) => (
										<Select value={field.value} onValueChange={field.onChange}>
											<SelectTrigger>
												<SelectValue placeholder="Select state" />
											</SelectTrigger>
											<SelectContent>
												{INDIAN_STATES.map((st) => (
													<SelectItem key={st} value={st}>
														{st}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									)}
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="officePincode">Office Pincode</Label>
								<Input
									id="officePincode"
									{...register("pincode")}
									// value={getValues("officePincode")}
									// onChange={(e) => setValue("officePincode", e.target.value)}
									placeholder="000000"
									maxLength={6}
								/>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="officePhone">Office Phone</Label>
								<Input
									id="officePhone"
									{...register("phone")}
									// value={getValues("officePhone")}
									// onChange={(e) => setValue("officePhone", e.target.value)}
									placeholder="+91 00000 00000"
								/>
							</div>
							<div className="space-y-2">
								<Label htmlFor="officeEmail">Office Email</Label>
								<Input
									id="officeEmail"
									type="email"
									{...register("email")}
									// value={getValues("officeEmail")}
									// onChange={(e) => setValue("officeEmail", e.target.value)}
									placeholder="office@company.com"
								/>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Factory Address */}
				<Card className="traditional-card">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Factory className="h-5 w-5 text-green-600" />
							Factory Address
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="space-y-2">
							<Label htmlFor="factoryAddress">Factory Address</Label>
							<Textarea
								id="factoryAddress"
								{...register("factoryAddress")}
								// value={getValues("factoryAddress")}
								// onChange={(e) => setValue("factoryAddress", e.target.value)}
								placeholder="Enter factory address"
								rows={2}
							/>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div className="space-y-2">
								<Label htmlFor="factoryCity">Factory City</Label>
								<Controller
									name="factoryCity"
									control={control}
									render={({ field }) => (
										<Autocomplete
											value={field.value || ""}
											onChange={field.onChange}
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
									)}
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="factoryState">Factory State</Label>
								<Controller
									name="factoryState"
									control={control}
									render={({ field }) => (
										<Select value={field.value} onValueChange={field.onChange}>
											<SelectTrigger>
												<SelectValue placeholder="Select state" />
											</SelectTrigger>
											<SelectContent>
												{INDIAN_STATES.map((st) => (
													<SelectItem key={st} value={st}>
														{st}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									)}
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="factoryPincode">Factory Pincode</Label>
								<Input
									id="factoryPincode"
									{...register("factoryPincode")}
									// value={getValues("factoryPincode")}
									// onChange={(e) => setValue("factoryPincode", e.target.value)}
									placeholder="000000"
									maxLength={6}
								/>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="factoryPhone">Factory Phone</Label>
								<Input
									id="factoryPhone"
									{...register("factoryPhone")}
									// value={getValues("factoryPhone")}
									// onChange={(e) => setValue("factoryPhone", e.target.value)}
									placeholder="+91 00000 00000"
								/>
							</div>
							<div className="space-y-2">
								<Label htmlFor="factoryEmail">Factory Email</Label>
								<Input
									id="factoryEmail"
									type="email"
									{...register("factoryEmail")}
									// value={getValues("factoryEmail")}
									// onChange={(e) => setValue("factoryEmail", e.target.value)}
									placeholder="factory@company.com"
								/>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Management Information */}
				<Card className="traditional-card">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<User className="h-5 w-5 text-primary" />
							Management Information
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="incharge">Division Incharge *</Label>
								<Input
									{...register("incharge", {
										required: "Incharge person is required",
									})}
									placeholder="Enter incharge person name"
									className={errors.incharge ? "border-destructive" : ""}
								/>
								{errors.incharge && (
									<p className="text-sm text-destructive">
										{errors.incharge.message}
									</p>
								)}
							</div>

							<div className="space-y-2">
								<Label htmlFor="employeeCount">Employee Count</Label>
								<Input
									type="number"
									{...register("employeeCount", { valueAsNumber: true })}
									placeholder="0"
								/>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Status*/}
				<Card className="traditional-card">
					<CardHeader>
						<CardTitle>Status Settings</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center space-x-2">
							<Controller
								name="isActive"
								control={control}
								render={({ field }) => (
									<Switch
										checked={field.value}
										onCheckedChange={field.onChange}
									/>
								)}
							/>
							<Label htmlFor="isActive">Division is Active</Label>
						</div>
					</CardContent>
				</Card>
			</form>
		</div>
	);
}