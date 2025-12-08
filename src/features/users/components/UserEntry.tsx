import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { UserForm } from './UserForm';
import { useGetUserByIdQuery, useCreateUserMutation, useUpdateUserMutation } from '../api/usersApi';
import { toast } from 'sonner@2.0.3';

export function UserEntry() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const { data: user, isLoading } = useGetUserByIdQuery(id!, {
    skip: !isEdit,
  });
  const [createUser] = useCreateUserMutation();
  const [updateUser] = useUpdateUserMutation();

  const handleSave = async (data: any) => {
    try {
      if (isEdit) {
        await updateUser({ id: id!, data }).unwrap();
        toast.success('User updated successfully');
      } else {
        await createUser(data).unwrap();
        toast.success('User created successfully');
      }
      navigate('/masters/users');
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to save user');
      console.error(error);
    }
  };

  const handleCancel = () => {
    navigate('/masters/users');
  };

  if (isEdit && isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading user...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <UserForm user={user} onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
