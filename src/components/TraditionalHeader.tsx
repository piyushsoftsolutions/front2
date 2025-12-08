import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { LucideIcon, FileText, Database, ArrowLeft } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface TraditionalHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  children?: ReactNode;
  actions?: ReactNode;
  showBackButton?: boolean;
  onBack?: () => void;
}

export function TraditionalHeader({ 
  title, 
  subtitle, 
  icon: Icon = FileText, 
  children, 
  actions,
  showBackButton = false,
  onBack,
}: TraditionalHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1); // Go back to previous page
    }
  };

  return (
    <div className="relative mb-8">
      {/* Traditional border pattern */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-warm-amber to-golden-yellow rounded-full"></div>
      
      <div className="flex items-center justify-between pt-6">
        <div className="flex items-center space-x-4">
          {/* Back button */}
          {showBackButton && (
            <Button
              variant="outline"
              size="icon"
              onClick={handleBack}
              className="flex-shrink-0"
              title="Go back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}
          
          <div className="p-4 saffron-gradient rounded-xl shadow-lg relative">
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-golden-yellow rounded-full shadow-md"></div>
            <div className="text-white">
              {Icon && <Icon className="h-6 w-6" />}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold text-foreground tracking-tight">{title}</h1>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 flex items-center gap-1.5">
                <Database className="h-3 w-3" />
                Demo Mode
              </Badge>
            </div>
            {subtitle && (
              <p className="text-muted-foreground mt-1 text-lg">{subtitle}</p>
            )}
          </div>
        </div>
        {(children || actions) && (
          <div className="flex items-center space-x-4">
            {actions || children}
          </div>
        )}
      </div>
      
      {/* Decorative element */}
      <div className="mt-4 flex items-center space-x-2">
        <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-warm-amber rounded-full"></div>
        <div className="w-2 h-2 bg-primary rounded-full"></div>
        <div className="w-12 h-0.5 bg-gradient-to-r from-warm-amber to-golden-yellow rounded-full"></div>
      </div>
    </div>
  );
}