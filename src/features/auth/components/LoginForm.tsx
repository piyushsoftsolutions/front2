import { useState } from "react";
import { useForm, Controller } from "react-hook-form@7.55.0";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../app/hooks";
import { setUser, setToken } from "../slices/authSlice";
import { toast } from "sonner@2.0.3";
import { useLoginMutation } from "../api/authApi";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Separator } from "../../../components/ui/separator";
import {
  Alert,
  AlertDescription,
} from "../../../components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/dialog";
import { TraditionalCard } from "../../../components/TraditionalCard";
import { BackendConnectionTest } from "../../../components/BackendConnectionTest";
import {
  Shield,
  Mail,
  Phone,
  Key,
  AlertTriangle,
  CheckCircle,
  Eye,
  EyeOff,
  Flower2,
  Zap,
  Database,
} from "lucide-react";
import logoImage from "figma:asset/f5574c4704f7a572bc71ba596a6c635a2e450296.png";

interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: string;
  lastLogin?: string;
  isActive: boolean;
  companies: string[];
  divisions: string[];
  passwordLastChanged: string;
  securityQuestion: string;
  phone?: string;
}

interface LoginFormData {
  email: string;
  password: string;
}

export function LoginForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  // const [login] = useLoginMutation();
  // const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [login, { isLoading, isSuccess }] = useLoginMutation();

  const handleQuickFill = () => {
		setValue("email", "admin@company.com");
		setValue("password", "12345678");
    setError("");
  };

  const handleLogin = async (data: LoginFormData) => {
    setError("");
    // setIsLoading(true);

    try {
      // OFFLINE DEMO MODE - Check for demo credentials first
      // if (
      //   (data.email === "admin@shreemangal.com" || data.email === "admin") &&
      //   data.password === "admin123"
      // ) {
      //   // Create demo user and token for offline mode
      //   const demoUser: User = {
      //     id: "demo-user-001",
      //     username: "admin",
      //     email: "admin@shreemangal.com",
      //     name: "Demo Administrator",
      //     role: "admin",
      //     isActive: true,
      //     companies: ["COMP-001", "COMP-002", "COMP-003"], // ✅ Fixed: Use actual company IDs from mockData
      //     divisions: ["DIV-001", "DIV-002", "DIV-003", "DIV-004"], // ✅ Fixed: Use actual division IDs from mockData
      //     passwordLastChanged: new Date().toISOString(),
      //     securityQuestion: "What is your favorite color?",
      //     phone: "+91 9876543210",
      //   };

      //   const demoToken = "demo-offline-token-" + Date.now();

      //   // Store in localStorage
      //   localStorage.setItem("erpToken", demoToken);
      //   localStorage.setItem("erpSession", JSON.stringify({
      //     user: demoUser,
      //     access_token: demoToken,
      //   }));

      //   // Dispatch to Redux
      //   dispatch(setUser(demoUser));
      //   dispatch(setToken(demoToken));

      //   toast.success(`Welcome back, ${demoUser.name}! (Offline Demo Mode)`);
      //   navigate("/select-company");
      //   return;
      // }

      // Try backend login if not demo credentials
      const result = await login({
        email: data.email,
        password: data.password,
      }).unwrap();

      const user = result.data;
			localStorage.setItem("userDetail", JSON.stringify({ user }));
			localStorage.setItem("accessToken", user?.access_token);

      // Dispatch user and token to Redux store
			dispatch(setUser(user));
			dispatch(setToken(user?.access_token));
			toast.success(`Welcome back, ${user?.name}!`);
      navigate("/select-company");
    } catch (err: any) {
      const errorMessage =
        err?.data?.message ||
        err?.message ||
        "Invalid credentials. Please try again.";
      setError(errorMessage);
    } finally {
      // setIsLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    // Password reset functionality will be implemented with backend API
    toast.info(
      "Password reset feature coming soon. Please contact your administrator.",
    );
    setShowResetDialog(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-warm-amber/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-golden-yellow/3 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md px-6 relative z-10">
        <TraditionalCard>
          {/* Header with Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <img 
                src={logoImage} 
                alt="SmartKhata Logo" 
                className="h-24 w-auto object-contain"
              />
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(handleLogin)} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  Email or Username
                </Label>
                <Controller
                  name="email"
                  control={control}
                  rules={{
                    required: "Email or username is required",
                  }}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="email"
                      type="text"
                      placeholder="admin@shreemangal.com"
                      disabled={isLoading}
                      className={errors.email ? "border-destructive" : ""}
                    />
                  )}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Key className="h-4 w-4 text-primary" />
                  Password
                </Label>
                <div className="relative">
                  <Controller
                    name="password"
                    control={control}
                    rules={{
                      required: "Password is required",
                    }}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        disabled={isLoading}
                        className={errors.password ? "border-destructive pr-10" : "pr-10"}
                      />
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive">
                    {errors.password.message}
                  </p>
                )}
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <Dialog open={showResetDialog} onOpenChange={setShowResetDialog}>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot Password?
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <Key className="h-5 w-5 text-primary" />
                      <span>Reset Password</span>
                    </DialogTitle>
                    <DialogDescription>
                      Contact your administrator to reset your password.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex justify-end gap-3 mt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowResetDialog(false)}
                    >
                      Close
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full saffron-gradient hover:opacity-90 transition-opacity"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Signing In...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Sign In
                </>
              )}
            </Button>

            <Separator />

            {/* Quick Fill Demo */}
            <Button
              type="button"
              variant="outline"
              onClick={handleQuickFill}
              disabled={isLoading}
              className="w-full border-primary/20 hover:bg-primary/5"
            >
              <Zap className="h-4 w-4 mr-2 text-primary" />
              Quick Fill Demo Credentials
            </Button>
          </form>

          {/* Footer Info */}
          <div className="mt-6 pt-6 border-t text-center space-y-2">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
              <Database className="h-4 w-4 text-primary" />
              Works Offline - Demo Mode Available
            </p>
            <p className="text-xs text-muted-foreground">
              Demo: admin@shreemangal.com / admin123 (works without backend)
            </p>
            <p className="text-xs text-muted-foreground pt-2">
              © 2024 SoftSolutions. All rights reserved.
            </p>
          </div>
        </TraditionalCard>

        {/* Backend Connection Status */}
        <div className="mt-4">
          <BackendConnectionTest />
        </div>
      </div>
    </div>
  );
}