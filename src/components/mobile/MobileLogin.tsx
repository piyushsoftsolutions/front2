import { useState } from 'react';
import { useForm } from 'react-hook-form@7.55.0';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { LogIn, Mail, Lock, Smartphone } from 'lucide-react';
import { useLoginMutation } from '../../features/auth/api/authApi';
import { useAppDispatch } from '../../app/hooks';
import { setUser, setToken } from '../../features/auth/slices/authSlice';
import { toast } from 'sonner@2.0.3';
import { mockUsers } from '../../services/mockData';
import logoImage from "figma:asset/f5574c4704f7a572bc71ba596a6c635a2e450296.png";

interface MobileLoginProps {
  onLoginSuccess: () => void;
}

interface LoginFormData {
  email: string;
  password: string;
}

export function MobileLogin({ onLoginSuccess }: MobileLoginProps) {
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: 'admin@company.com',
      password: 'Admin@123',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      // TEMPORARY: Mock login for demo purposes
      // Check against mock users
      const mockUser = mockUsers.find(u => u.email === data.email);
      
      if (mockUser && (
        (data.email === 'admin@company.com' && data.password === 'Admin@123') ||
        (data.email === 'manager@company.com' && data.password === 'Manager@123') ||
        (data.email === 'accountant@company.com' && data.password === 'Account@123') ||
        (data.email === 'clerk@company.com' && data.password === 'Clerk@123')
      )) {
        const mockToken = 'mock-token-' + Date.now();
        
        // Store in localStorage
        localStorage.setItem('erpToken', mockToken);
        localStorage.setItem('erpSession', JSON.stringify({
          user: mockUser,
          access_token: mockToken,
        }));
        
        // Update Redux state
        dispatch(setUser(mockUser));
        dispatch(setToken(mockToken));
        
        toast.success('Login successful!');
        onLoginSuccess();
        return;
      }
      
      // If not demo credentials, try actual API
      const response = await login(data).unwrap();
      
      // Update Redux state
      dispatch(setUser(response.user));
      dispatch(setToken(response.access_token));
      
      toast.success('Login successful!');
      onLoginSuccess();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Invalid credentials. Use demo@shreemangal.com / demo123');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Branding */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <img 
              src={logoImage} 
              alt="SmartKhata Logo" 
              className="h-20 w-auto object-contain"
            />
          </div>
        </div>

        {/* Login Card */}
        <Card className="p-6 shadow-xl border-orange-100">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-600" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                placeholder="Enter your email"
                className="h-12"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-orange-600" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
                placeholder="Enter your password"
                className="h-12"
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
              disabled={isLoading}
            >
              <LogIn className="w-5 h-5 mr-2" />
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </Card>

        {/* Demo Credentials Info */}
        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-xs text-center text-blue-800">
            <span className="font-semibold">Demo Accounts:</span><br />
            Admin: admin@company.com / Admin@123<br />
            Manager: manager@company.com / Manager@123<br />
            Accountant: accountant@company.com / Account@123
          </p>
        </Card>

        {/* Footer */}
        <p className="text-xs text-center text-muted-foreground">
          © 2024 SoftSolutions. All rights reserved.
        </p>
      </div>
    </div>
  );
}