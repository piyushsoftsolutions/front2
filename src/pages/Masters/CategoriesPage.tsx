import { useNavigate } from 'react-router-dom';
import {
	useGetCategoriesQuery,
	useDeleteCategoryMutation,
} from "../../features/categories/api/categoriesApi";
import { CategoriesTable } from "../../features/categories/components/CategoriesTable";
import { Button } from "../../components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "../../components/ui/card";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Plus, Tags, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useState } from "react";
import type { Category } from "../../features/categories/types/categoryTypes";

export function CategoriesPage() {
	const navigate = useNavigate();
	const { data: categoriesData, isLoading, refetch } = useGetCategoriesQuery();
	const categories = categoriesData?.categories || [];
	console.log("categories:", categories);
	const [deleteCategory] = useDeleteCategoryMutation();
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [categoryToDeleteId, setCategoryToDeleteId] = useState<String | null>(
		null
	);

	const handleEdit = (category: Category) => {
		navigate(`/masters/categories/${category._id}/edit`);
	};

	const handleDeleteClick = (categoryId: string) => {
		setCategoryToDeleteId(categoryId);
		setDeleteDialogOpen(true);
	};

	const handleDelete = async () => {
		if (!categoryToDeleteId) return;

		try {
			await deleteCategory(categoryToDeleteId).unwrap();
			toast.success("Category deleted successfully");
			setDeleteDialogOpen(false);
			setCategoryToDeleteId(null);
			refetch();
		} catch (error) {
			toast.error("Failed to delete category");
			console.error("Error deleting category:", error);
		}
	};

	// Calculate stats
	const activeCategories = categories.filter(
		(c: Category) => c.isActive !== false
	).length;
	const inactiveCategories = categories.length - activeCategories;

	return (
		<div className="p-6 space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<div>
					<h1>Item Categories</h1>
					<p className="text-muted-foreground">
						Manage item category hierarchy
					</p>
				</div>
				<Button onClick={() => navigate("/masters/categories/new")}>
					<Plus className="h-4 w-4 mr-2" />
					Add Category
				</Button>
			</div>

			{/* Stats Cards */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Total Categories
						</CardTitle>
						<Tags className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">
							{categoriesData?.meta?.total}
						</div>
						<p className="text-xs text-muted-foreground">All item categories</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Active Categories
						</CardTitle>
						<CheckCircle className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold text-green-600">
							{activeCategories}
						</div>
						<p className="text-xs text-muted-foreground">Currently active</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Inactive Categories
						</CardTitle>
						<XCircle className="h-4 w-4 text-muted-foreground" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold text-red-600">
							{inactiveCategories}
						</div>
						<p className="text-xs text-muted-foreground">Not active</p>
					</CardContent>
				</Card>
			</div>

			{/* Categories Table */}
			<Card>
				<CardHeader>
					<CardTitle>Category List</CardTitle>
					<CardDescription>View and manage all item categories</CardDescription>
				</CardHeader>
				<CardContent>
					<CategoriesTable
						categories={categories}
						onEdit={handleEdit}
						onDelete={handleDeleteClick}
						isLoading={isLoading}
					/>
				</CardContent>
			</Card>

			{/* Delete Category Dialog */}
			<AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
						<AlertDialogDescription>
							This action cannot be undone. This will permanently delete the
							category.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	);
}