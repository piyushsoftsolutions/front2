import type { User } from '../../../app/types';

// Mock users data
const mockUsersData: User[] = [
  {
    id: 'user-1',
    username: 'admin',
    name: 'Admin User',
    email: 'admin@smartkhata.com',
    role: 'admin',
    department: 'Administration',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-2',
    username: 'manager',
    name: 'Rajesh Kumar',
    email: 'rajesh@smartkhata.com',
    role: 'manager',
    department: 'Sales',
    isActive: true,
    createdAt: '2024-01-05T00:00:00Z',
  },
  {
    id: 'user-3',
    username: 'accountant',
    name: 'Priya Sharma',
    email: 'priya@smartkhata.com',
    role: 'accountant',
    department: 'Accounts',
    isActive: true,
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'user-4',
    username: 'clerk',
    name: 'Amit Patel',
    email: 'amit@smartkhata.com',
    role: 'user',
    department: 'Inventory',
    isActive: true,
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'user-5',
    username: 'sales',
    name: 'Sanjay Reddy',
    email: 'sanjay@smartkhata.com',
    role: 'user',
    department: 'Sales',
    isActive: true,
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'user-6',
    username: 'purchase',
    name: 'Deepak Singh',
    email: 'deepak@smartkhata.com',
    role: 'user',
    department: 'Purchase',
    isActive: false,
    createdAt: '2024-02-01T00:00:00Z',
  },
];

// Simulate async delay
const delay = (ms: number = 100) => new Promise(resolve => setTimeout(resolve, ms));

export const mockUsersApi = {
  getUsers: async (): Promise<User[]> => {
    await delay();
    // Get from localStorage or use default mock data
    const storedUsers = localStorage.getItem('users');
    if (storedUsers) {
      try {
        return JSON.parse(storedUsers);
      } catch (error) {
        console.error('Error parsing stored users:', error);
      }
    }
    // Initialize localStorage with mock data
    localStorage.setItem('users', JSON.stringify(mockUsersData));
    return mockUsersData;
  },

  getUserById: async (id: string): Promise<User> => {
    await delay();
    const users = await mockUsersApi.getUsers();
    const user = users.find((u) => u.id === id);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  },

  createUser: async (userData: Partial<User>): Promise<User> => {
    await delay();
    const users = await mockUsersApi.getUsers();
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      username: userData.username || '',
      name: userData.name || '',
      email: userData.email || '',
      role: userData.role || 'user',
      department: userData.department,
      isActive: userData.isActive !== undefined ? userData.isActive : true,
      createdAt: new Date().toISOString(),
      ...userData,
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    return newUser;
  },

  updateUser: async (id: string, userData: Partial<User>): Promise<User> => {
    await delay();
    const users = await mockUsersApi.getUsers();
    const index = users.findIndex((u) => u.id === id);
    
    if (index === -1) {
      throw new Error('User not found');
    }

    const updatedUser = {
      ...users[index],
      ...userData,
      id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    };

    const updatedUsers = [...users];
    updatedUsers[index] = updatedUser;
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    return updatedUser;
  },

  deleteUser: async (id: string): Promise<void> => {
    await delay();
    const users = await mockUsersApi.getUsers();
    const updatedUsers = users.filter((u) => u.id !== id);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
  },
};
