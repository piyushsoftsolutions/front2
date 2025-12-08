import { ReactNode } from "react";
import { Card } from "./ui/card";

interface TraditionalCardProps {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
  variant?: "default" | "saffron" | "cream" | "accent";
}

export function TraditionalCard({ 
  children, 
  className = "", 
  elevated = false,
  variant = "default"
}: TraditionalCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "saffron":
        return "bg-gradient-to-br from-primary/5 to-warm-amber/10 border-primary/20";
      case "cream":
        return "bg-gradient-to-br from-cream/50 to-secondary/30 border-warm-amber/30";
      case "accent":
        return "bg-gradient-to-br from-accent/30 to-golden-yellow/20 border-golden-yellow/30";
      default:
        return "traditional-card";
    }
  };

  const elevationClass = elevated 
    ? "shadow-xl hover:shadow-2xl transform hover:-translate-y-1" 
    : "hover:shadow-xl";

  return (
    <Card className={`
      ${getVariantStyles()}
      ${elevationClass}
      transition-all duration-300 
      group 
      relative 
      overflow-hidden
      ${className}
    `}>
      {/* Traditional corner decoration */}
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-primary/20 opacity-60"></div>
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-primary/20 opacity-60"></div>
      
      {children}
    </Card>
  );
}