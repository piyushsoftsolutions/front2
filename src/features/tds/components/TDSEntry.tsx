import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { TDSForm } from "./TDSForm";
import { toast } from "sonner@2.0.3";
import {
	useCreateTDSMutation,
	useGetTDSByIdQuery,
	useUpdateTDSMutation,
} from "../api/tdsApi";

export function TDSEntry() {
	const { id } = useParams();
	const navigate = useNavigate();
	const isEdit = Boolean(id);

	const [createTDS] = useCreateTDSMutation();
	const [updateTDS] = useUpdateTDSMutation();

	// TODO: Replace with actual API call
	const { data: tds, isLoading } = useGetTDSByIdQuery(id!, {
		skip: !isEdit,
	});
	console.log("TDS Data:", tds);

	// const tds = null; // Mock data - will come from API
	// const isLoading = false;

	const handleSave = async (data: any) => {
		// TODO: Replace with actual API mutation
		if (isEdit) {
			await updateTDS({ id, data }).unwrap();
		} else {
			await createTDS(data).unwrap();
		}

		console.log("Saving TDS section:", data);
		toast.success(
			isEdit
				? "TDS section updated successfully!"
				: "TDS section created successfully!"
		);
		navigate("/masters/tds");
	};

	const handleCancel = () => {
		navigate("/masters/tds");
	};

	if (isEdit && isLoading) {
		return (
			<div className="p-6">
				<div className="flex items-center justify-center h-64">
					<div className="text-center">
						<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
						<p className="text-muted-foreground">Loading TDS section...</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="p-6 space-y-6">
			{/* Header */}
			<div className="flex items-center gap-4">
				<Button variant="ghost" size="sm" onClick={handleCancel}>
					<ArrowLeft className="h-4 w-4" />
				</Button>
			</div>

			<TDSForm tds={tds} onSave={handleSave} onCancel={handleCancel} />
		</div>
	);
}
