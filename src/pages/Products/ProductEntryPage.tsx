import { useNavigate, useParams } from 'react-router-dom';
import {
	ProductForm,
	useGetProductByIdQuery,
	useGetProductsQuery,
} from "../../features/products";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function ProductEntryPage() {
	const navigate = useNavigate();
	const { id } = useParams<{ id: string }>();
	const isEdit = Boolean(id);

	// TODO: Fetch product data when id exists
	const { data: product, isLoading } = useGetProductByIdQuery(id!, {
		skip: !isEdit,
	});
	console.log("Fetched product data:", product);

	const handleSuccess = () => {
		toast.success(
			isEdit ? "Product updated successfully" : "Product created successfully"
		);
		navigate("/products");
	};

	const handleCancel = () => {
		navigate("/products");
	};

	return (
		<div className="p-6 space-y-6">
			<div className="flex items-center gap-4">
				<Button variant="ghost" size="sm" onClick={() => navigate("/products")}>
					<ArrowLeft className="h-4 w-4" />
				</Button>
				<div>
					<h1>{isEdit ? "Edit Product" : "Add New Product"}</h1>
					<p className="text-muted-foreground">
						{isEdit
							? "Update product information"
							: "Create a new product record"}
					</p>
				</div>
			</div>

			<Card>
				<CardHeader>
					<CardTitle>Product Information</CardTitle>
					<CardDescription>Fill in the product details below</CardDescription>
				</CardHeader>
				<CardContent>
					<ProductForm
						product={product}
						onSuccess={handleSuccess}
						onCancel={handleCancel}
					/>
				</CardContent>
			</Card>
		</div>
	);
}
