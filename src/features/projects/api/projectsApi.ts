import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Project, ProjectFormData } from '../types/projectTypes';

// Mock data
const mockProjects: Project[] = [
  {
    id: '1',
    code: 'PRJ-001',
    name: 'ERP System Implementation',
    description: 'Complete ERP system implementation for manufacturing division',
    startDate: '2024-01-01',
    endDate: '2024-06-30',
    status: 'In Progress',
    budget: 5000000,
    actualCost: 3200000,
    manager: 'Rajesh Kumar',
    isActive: true,
  },
  {
    id: '2',
    code: 'PRJ-002',
    name: 'Warehouse Automation',
    description: 'Automated warehouse management system',
    startDate: '2024-02-15',
    endDate: '2024-08-15',
    status: 'Planning',
    budget: 3500000,
    actualCost: 0,
    manager: 'Priya Sharma',
    isActive: true,
  },
  {
    id: '3',
    code: 'PRJ-003',
    name: 'Quality Control System',
    description: 'Implement comprehensive quality control procedures',
    startDate: '2023-10-01',
    endDate: '2024-03-31',
    status: 'Completed',
    budget: 2000000,
    actualCost: 1850000,
    manager: 'Amit Patel',
    isActive: false,
  },
];

export const projectsApi = createApi({
  reducerPath: 'projectsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Project'],
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], void>({
      queryFn: async () => ({ data: mockProjects }),
      providesTags: ['Project'],
    }),
    
    getProjectById: builder.query<Project, string>({
      queryFn: async (id) => {
        const project = mockProjects.find((p) => p.id === id);
        if (!project) {
          return { error: { status: 404, data: 'Project not found' } };
        }
        return { data: project };
      },
      providesTags: (result, error, id) => [{ type: 'Project', id }],
    }),
    
    createProject: builder.mutation<Project, ProjectFormData>({
      queryFn: async (formData) => ({
        data: {
          id: Date.now().toString(),
          ...formData,
          status: formData.status || 'Planning',
          isActive: true,
        } as Project,
      }),
      invalidatesTags: ['Project'],
    }),
    
    updateProject: builder.mutation<Project, { id: string; data: Partial<ProjectFormData> }>({
      queryFn: async ({ id, data }) => {
        const project = mockProjects.find((p) => p.id === id);
        if (!project) {
          return { error: { status: 404, data: 'Project not found' } };
        }
        return {
          data: {
            ...project,
            ...data,
          },
        };
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Project', id }, 'Project'],
    }),
    
    deleteProject: builder.mutation<void, string>({
      queryFn: async (id) => {
        const index = mockProjects.findIndex((p) => p.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Project not found' } };
        }
        return { data: undefined };
      },
      invalidatesTags: ['Project'],
    }),
  }),
});

export const {
  useGetProjectsQuery,
  useGetProjectByIdQuery,
  useCreateProjectMutation,
  useUpdateProjectMutation,
  useDeleteProjectMutation,
} = projectsApi;
