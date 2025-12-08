import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form@7.55.0';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Switch } from '../../../components/ui/switch';
import { Autocomplete } from '../../../components/ui/autocomplete';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { toast } from 'sonner@2.0.3';
import { Save, X } from 'lucide-react';
import { useCreateTransportMutation, useUpdateTransportMutation } from '../api/transportApi';
import { useGetCitiesQuery } from '../../cities/api/citiesApi';
import { CityForm } from '../../cities/components/CityForm';
import type { Transport, TransportFormData } from '../types/transportTypes';
import { INDIAN_STATES } from '../../../utils/constants';
import { useGetNextAccountCodeQuery } from "../../accounts";

interface TransportFormProps {
	transport?: Transport;
	onSuccess?: () => void;
	onCancel?: () => void;
}

export function TransportForm({
	transport,
	onSuccess,
	onCancel,
}: TransportFormProps) {
	const isEdit = !!transport;
	const [createTransport, { isLoading: isCreating }] =
		useCreateTransportMutation();
	const [updateTransport, { isLoading: isUpdating }] =
		useUpdateTransportMutation();
	const {
		data: citiesData,
		isLoading: citiesLoading,
		refetch: refetchCities,
	} = useGetCitiesQuery();
	const cities = citiesData?.cities || [];
	const { data: nextCode } = useGetNextAccountCodeQuery("Transport", {
		// skip: isEditMode,
		refetchOnMountOrArgChange: true,
	});
	console.log("Next Transport Code:", nextCode);

	const {
		register,
		control,
		handleSubmit,
		reset,
		watch,
		setValue,
		formState: { errors },
	} = useForm<TransportFormData>({
		defaultValues: {
			code: "",
			name: "",
			contactPerson: "",
			phone: "",
			email: "",
			address: "",
			city: null,
			state: "",
			gstNumber: "",
			panNumber: "",
			isActive: true,
		},
	});

	useEffect(() => {
		if (!isEdit && nextCode) {
			setValue("code", nextCode);
		}
	}, [nextCode, isEdit, setValue]);

	useEffect(() => {
		if (transport) {
			reset({
				...transport,
				city: transport.city?._id || null,
			});
		}
	}, [transport, reset]);

	const onSubmit = async (data: TransportFormData) => {
		const payload = {
			...data,
			bookCode: `TRANS-${data?.code}`,
			main_bk: "Transport",
		};

		try {
			if (isEdit && transport) {
				await updateTransport({ id: transport._id, data: payload }).unwrap();
				toast.success("Transport updated successfully");
			} else {
				await createTransport(payload).unwrap();
				toast.success("Transport created successfully");
				reset();
			}
			onSuccess?.();
		} catch (error: any) {
			toast.error(error?.data?.message || "Failed to save transport");
		}
	};

	const stateOptions = INDIAN_STATES.map((state) => ({
		value: state,
		label: state,
	}));

	const cityOptions = cities
		.filter((c) => c.isActive)
		.map((c) => ({
			value: c._id,
			label: c.name,
			description: `${c.state} - ${c.pinCode || "N/A"}`,
		}));

	// Watch city field to auto-populate state
	const selectedCityId = watch("city");
	useEffect(() => {
		if (selectedCityId) {
			const selectedCity = cities.find((c) => c._id === selectedCityId);
			if (selectedCity && selectedCity.state) {
				setValue("state", selectedCity.state);
			}
		}
	}, [selectedCityId, cities, setValue]);

	return (
		<Card>
			<CardHeader>
				<CardTitle>
					{isEdit ? "Edit Transport" : "Create New Transport"}
				</CardTitle>
			</CardHeader>
			<CardContent>
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="code">Transport Code *</Label>
							<Input
								id="code"
								readOnly={isEdit}
								{...register("code", {
									required: "Transport code is required",
								})}
								placeholder="e.g., T001"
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
							<Label htmlFor="name">Transport Name *</Label>
							<Input
								id="name"
								{...register("name", {
									required: "Transport name is required",
								})}
								placeholder="e.g., Express Logistics"
							/>
							{errors.name && (
								<p className="text-sm text-destructive">
									{errors.name.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="contactPerson">Contact Person Name *</Label>
							<Input
								id="contactPerson"
								{...register("contactPerson", {
									required: "Contact person name is required",
								})}
								placeholder="e.g., John Doe"
							/>
							{errors.contactPerson && (
								<p className="text-sm text-destructive">
									{errors.contactPerson.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="phone">Phone *</Label>
							<Input
								id="phone"
								type="tel"
								{...register("phone", { required: "Phone number is required" })}
								placeholder="10-digit mobile number"
								maxLength={10}
							/>
							{errors.phone && (
								<p className="text-sm text-destructive">
									{errors.phone.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<Label htmlFor="email">Email</Label>
							<Input
								id="email"
								type="email"
								{...register("email")}
								placeholder="email@example.com"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="city">City</Label>
							<Controller
								name="city"
								control={control}
								render={({ field }) => (
									<Autocomplete
										options={cityOptions}
										value={field.value}
										onChange={field.onChange}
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
							<Label htmlFor="state">State</Label>
							<Controller
								name="state"
								control={control}
								render={({ field }) => (
									<Autocomplete
										options={stateOptions}
										value={field.value}
										onChange={field.onChange}
										placeholder="Select state"
									/>
								)}
							/>
						</div>

						<div className="space-y-2 md:col-span-2">
							<Label htmlFor="address">Address</Label>
							<Input
								id="address"
								{...register("address")}
								placeholder="Full address"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="gstNumber">GSTIN Number</Label>
							<Input
								id="gstNumber"
								{...register("gstNumber", {
									pattern: {
										value:
											/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
										message: "Invalid GSTIN format",
									},
								})}
								placeholder="22AAAAA0000A1Z5"
								maxLength={15}
							/>
							{errors.gstNumber && (
								<p className="text-sm text-destructive">
									{errors.gstNumber.message}
								</p>
							)}
							<p className="text-xs text-muted-foreground">
								Format: 22AAAAA0000A1Z5
							</p>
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

					<div className="flex gap-2 justify-end">
						{onCancel && (
							<Button type="button" variant="outline" onClick={onCancel}>
								<X className="mr-2 h-4 w-4" />
								Cancel
							</Button>
						)}
						<Button type="submit" disabled={isCreating || isUpdating}>
							<Save className="mr-2 h-4 w-4" />
							{isCreating || isUpdating
								? "Saving..."
								: isEdit
								? "Update Transport"
								: "Create Transport"}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
}