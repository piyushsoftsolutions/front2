import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GSTForm } from './GSTForm';
import { useCreateGSTMutation, useGetGSTByIdQuery, useUpdateGSTMutation } from '../api/gstApi';
import { toast } from 'sonner@2.0.3';
import type { GSTFormData } from '../types/gstTypes';

export function GSTEntry() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id; // If id exists, we're editing

  const { data: gstData, isLoading } = useGetGSTByIdQuery(id!, {
    skip: !isEdit,
  });
  console.log("GST Data:", gstData);

  const [createGST] = useCreateGSTMutation();
  const [updateGST] = useUpdateGSTMutation();

  const handleSubmit = async (data: GSTFormData) => {
    try {
      if (isEdit && id) {
        await updateGST({
          id,
          data: {
            ...data,
            isActive: true,
          },
        }).unwrap();
        toast.success('GST rate updated successfully!');
      } else {
        await createGST({
          ...data,
          isActive: true,
        }).unwrap();
        toast.success('GST rate created successfully!');
      }
      navigate('/masters/gst');
    } catch (error: any) {
      toast.error(error?.data?.message || `Failed to ${isEdit ? 'update' : 'create'} GST`);
      throw error;
    }
  };

  const handleCancel = () => {
    navigate('/masters/gst');
  };

  if (isEdit && isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <GSTForm
      gstId={isEdit ? id : null}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
      initialData={gstData}
    />
  );
}