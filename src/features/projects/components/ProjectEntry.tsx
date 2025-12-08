import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../components/ui/button";
import { ArrowLeft, Folder } from "lucide-react";
import { ProjectForm } from "./ProjectForm";
import { toast } from "sonner@2.0.3";

export function ProjectEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  // TODO: Replace with actual API call
  // const { data: project, isLoading } = useGetProjectByIdQuery(id!, {
  //   skip: !isEdit,
  // });

  const project = null; // Mock data - will come from API
  const isLoading = false;

  const handleSave = (projectData: any) => {
    // TODO: Replace with actual API mutation
    // if (isEdit) {
    //   updateProject({ id, ...projectData }).unwrap();
    // } else {
    //   createProject(projectData).unwrap();
    // }

    console.log('Saving project:', projectData);
    toast.success(isEdit ? 'Project updated successfully!' : 'Project created successfully!');
    navigate('/projects');
  };

  const handleCancel = () => {
    navigate('/projects');
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading project...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={handleCancel}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-primary text-primary-foreground">
              <Folder className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-medium">
                {isEdit ? 'Edit Project' : 'Create New Project'}
              </h2>
              <p className="text-muted-foreground">
                {isEdit ? 'Update project information' : 'Add a new project for tracking expenses'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ProjectForm
        project={project}
        onSave={handleSave}
        onCancel={handleCancel}
        mode={isEdit ? 'edit' : 'create'}
      />
    </div>
  );
}
