import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Palette, 
  Check, 
  X,
  Briefcase,
  Building,
  Zap,
  Shield,
  Sparkles,
  Waves
} from "lucide-react";

interface Theme {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  primary: string;
  background: string;
  accent: string;
  preview: {
    sidebar: string;
    card: string;
    button: string;
    text: string;
  };
  css: string;
}

interface ThemeSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onThemeChange: (themeId: string) => void;
  currentTheme: string;
}

const themes: Theme[] = [
  {
    id: "indian-traditional",
    name: "Indian Traditional Accounting",
    description: "Warm saffron and cream theme inspired by traditional Indian business practices",
    icon: <Building className="h-4 w-4" />,
    primary: "#e65100",
    background: "#fefdf8",
    accent: "#ffcc80",
    preview: {
      sidebar: "#fff8e1",
      card: "#ffffff",
      button: "#e65100",
      text: "#2d1b0d"
    },
    css: `
      --background: #fefdf8;
      --foreground: #2d1b0d;
      --card: #ffffff;
      --card-foreground: #2d1b0d;
      --primary: #e65100;
      --primary-foreground: #ffffff;
      --secondary: #fff3e0;
      --secondary-foreground: #5d4037;
      --muted: #fdf6f0;
      --muted-foreground: #795548;
      --accent: #ffcc80;
      --accent-foreground: #2d1b0d;
      --border: #d7b899;
      --input-background: #fefdf8;
      --switch-background: #d7b899;
      --ring: #e65100;
      --sidebar: linear-gradient(135deg, #fff8e1 0%, #fff3e0 100%);
      --sidebar-foreground: #3e2723;
      --sidebar-primary: #e65100;
      --sidebar-primary-foreground: #ffffff;
      --sidebar-accent: #ffcc80;
      --sidebar-accent-foreground: #5d4037;
      --sidebar-border: #d7b899;
      --sidebar-ring: #e65100;
    `
  },
  {
    id: "blue",
    name: "Modern Blue Professional",
    description: "Clean and trustworthy blue theme perfect for corporate finance",
    icon: <Briefcase className="h-4 w-4" />,
    primary: "#2563eb",
    background: "#fafbfc",
    accent: "#f1f5f9",
    preview: {
      sidebar: "#ffffff",
      card: "#ffffff",
      button: "#2563eb",
      text: "#1e293b"
    },
    css: `
      --background: #fafbfc;
      --foreground: #1e293b;
      --card: #ffffff;
      --card-foreground: #1e293b;
      --primary: #2563eb;
      --primary-foreground: #ffffff;
      --secondary: #f1f5f9;
      --secondary-foreground: #475569;
      --muted: #f8fafc;
      --muted-foreground: #64748b;
      --accent: #e2e8f0;
      --accent-foreground: #1e293b;
      --border: #e2e8f0;
      --input-background: #f8fafc;
      --switch-background: #cbd5e1;
      --ring: #2563eb;
      --sidebar: #ffffff;
      --sidebar-foreground: #1e293b;
      --sidebar-primary: #2563eb;
      --sidebar-primary-foreground: #ffffff;
      --sidebar-accent: #f1f5f9;
      --sidebar-accent-foreground: #475569;
      --sidebar-border: #e2e8f0;
      --sidebar-ring: #2563eb;
    `
  },
  {
    id: "green",
    name: "Deep Green Financial",
    description: "Professional green theme symbolizing growth and prosperity",
    icon: <Building className="h-4 w-4" />,
    primary: "#047857",
    background: "#fafafa",
    accent: "#f0f9f5",
    preview: {
      sidebar: "#ffffff",
      card: "#ffffff",
      button: "#047857",
      text: "#0f172a"
    },
    css: `
      --background: #fafafa;
      --foreground: #0f172a;
      --card: #ffffff;
      --card-foreground: #0f172a;
      --primary: #047857;
      --primary-foreground: #ffffff;
      --secondary: #f0f9f5;
      --secondary-foreground: #374151;
      --muted: #f9fafb;
      --muted-foreground: #6b7280;
      --accent: #e5f3f0;
      --accent-foreground: #0f172a;
      --border: #d1d5db;
      --input-background: #f9fafb;
      --switch-background: #d1d5db;
      --ring: #047857;
      --sidebar: #ffffff;
      --sidebar-foreground: #0f172a;
      --sidebar-primary: #047857;
      --sidebar-primary-foreground: #ffffff;
      --sidebar-accent: #f0f9f5;
      --sidebar-accent-foreground: #374151;
      --sidebar-border: #d1d5db;
      --sidebar-ring: #047857;
    `
  },
  {
    id: "orange",
    name: "Warm Corporate Orange",
    description: "Energetic orange theme for dynamic business environments",
    icon: <Zap className="h-4 w-4" />,
    primary: "#ea580c",
    background: "#fffbf5",
    accent: "#fef7ed",
    preview: {
      sidebar: "#ffffff",
      card: "#ffffff",
      button: "#ea580c",
      text: "#1c1917"
    },
    css: `
      --background: #fffbf5;
      --foreground: #1c1917;
      --card: #ffffff;
      --card-foreground: #1c1917;
      --primary: #ea580c;
      --primary-foreground: #ffffff;
      --secondary: #fef7ed;
      --secondary-foreground: #451a03;
      --muted: #fefcf9;
      --muted-foreground: #78716c;
      --accent: #fed7aa;
      --accent-foreground: #1c1917;
      --border: #e7e5e4;
      --input-background: #fefcf9;
      --switch-background: #d6d3d1;
      --ring: #ea580c;
      --sidebar: #ffffff;
      --sidebar-foreground: #1c1917;
      --sidebar-primary: #ea580c;
      --sidebar-primary-foreground: #ffffff;
      --sidebar-accent: #fef7ed;
      --sidebar-accent-foreground: #451a03;
      --sidebar-border: #e7e5e4;
      --sidebar-ring: #ea580c;
    `
  },
  {
    id: "navy",
    name: "Classic Navy Professional",
    description: "Traditional navy blue for established financial institutions",
    icon: <Shield className="h-4 w-4" />,
    primary: "#1e40af",
    background: "#f8fafc",
    accent: "#f1f5f9",
    preview: {
      sidebar: "#ffffff",
      card: "#ffffff",
      button: "#1e40af",
      text: "#0f172a"
    },
    css: `
      --background: #f8fafc;
      --foreground: #0f172a;
      --card: #ffffff;
      --card-foreground: #0f172a;
      --primary: #1e40af;
      --primary-foreground: #ffffff;
      --secondary: #f1f5f9;
      --secondary-foreground: #334155;
      --muted: #f8fafc;
      --muted-foreground: #64748b;
      --accent: #dbeafe;
      --accent-foreground: #0f172a;
      --border: #cbd5e1;
      --input-background: #f8fafc;
      --switch-background: #cbd5e1;
      --ring: #1e40af;
      --sidebar: #ffffff;
      --sidebar-foreground: #0f172a;
      --sidebar-primary: #1e40af;
      --sidebar-primary-foreground: #ffffff;
      --sidebar-accent: #f1f5f9;
      --sidebar-accent-foreground: #334155;
      --sidebar-border: #cbd5e1;
      --sidebar-ring: #1e40af;
    `
  },
  {
    id: "purple",
    name: "Modern Purple Business",
    description: "Contemporary purple theme for innovative financial services",
    icon: <Sparkles className="h-4 w-4" />,
    primary: "#7c3aed",
    background: "#fdfcfe",
    accent: "#f5f3ff",
    preview: {
      sidebar: "#ffffff",
      card: "#ffffff",
      button: "#7c3aed",
      text: "#1f1829"
    },
    css: `
      --background: #fdfcfe;
      --foreground: #1f1829;
      --card: #ffffff;
      --card-foreground: #1f1829;
      --primary: #7c3aed;
      --primary-foreground: #ffffff;
      --secondary: #f5f3ff;
      --secondary-foreground: #4c1d95;
      --muted: #faf9fc;
      --muted-foreground: #6b7280;
      --accent: #e9e5ff;
      --accent-foreground: #1f1829;
      --border: #e5e7eb;
      --input-background: #faf9fc;
      --switch-background: #d1d5db;
      --ring: #7c3aed;
      --sidebar: #ffffff;
      --sidebar-foreground: #1f1829;
      --sidebar-primary: #7c3aed;
      --sidebar-primary-foreground: #ffffff;
      --sidebar-accent: #f5f3ff;
      --sidebar-accent-foreground: #4c1d95;
      --sidebar-border: #e5e7eb;
      --sidebar-ring: #7c3aed;
    `
  },
  {
    id: "teal",
    name: "Sophisticated Teal",
    description: "Refined teal theme for modern accounting practices",
    icon: <Waves className="h-4 w-4" />,
    primary: "#0d9488",
    background: "#f7fffe",
    accent: "#f0fdfa",
    preview: {
      sidebar: "#ffffff",
      card: "#ffffff",
      button: "#0d9488",
      text: "#134e4a"
    },
    css: `
      --background: #f7fffe;
      --foreground: #134e4a;
      --card: #ffffff;
      --card-foreground: #134e4a;
      --primary: #0d9488;
      --primary-foreground: #ffffff;
      --secondary: #f0fdfa;
      --secondary-foreground: #134e4a;
      --muted: #f7fffe;
      --muted-foreground: #5f6b67;
      --accent: #ccfbf1;
      --accent-foreground: #134e4a;
      --border: #d1fae5;
      --input-background: #f7fffe;
      --switch-background: #a7f3d0;
      --ring: #0d9488;
      --sidebar: #ffffff;
      --sidebar-foreground: #134e4a;
      --sidebar-primary: #0d9488;
      --sidebar-primary-foreground: #ffffff;
      --sidebar-accent: #f0fdfa;
      --sidebar-accent-foreground: #134e4a;
      --sidebar-border: #d1fae5;
      --sidebar-ring: #0d9488;
    `
  }
];

export function ThemeSelector({ isOpen, onClose, onThemeChange, currentTheme }: ThemeSelectorProps) {
  const [selectedTheme, setSelectedTheme] = useState(currentTheme);

  const applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    const cssVars = theme.css.split('\n').filter(line => line.trim().startsWith('--'));
    
    cssVars.forEach(line => {
      const [property, value] = line.split(':').map(s => s.trim());
      if (property && value) {
        root.style.setProperty(property, value.replace(';', ''));
      }
    });
  };

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
    const theme = themes.find(t => t.id === themeId);
    if (theme) {
      applyTheme(theme);
    }
  };

  const handleSave = () => {
    onThemeChange(selectedTheme);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-auto">
        <div className="sticky top-0 bg-background border-b p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-primary text-primary-foreground">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-medium">Choose Theme</h2>
              <p className="text-sm text-muted-foreground">
                Select a professional color scheme for your accounting system
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {themes.map((theme) => (
              <Card
                key={theme.id}
                className={`p-4 cursor-pointer transition-all border-2 ${
                  selectedTheme === theme.id 
                    ? 'border-primary shadow-lg' 
                    : 'border-border hover:border-accent-foreground/20'
                }`}
                onClick={() => handleThemeSelect(theme.id)}
              >
                <div className="space-y-4">
                  {/* Theme Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="p-2 rounded-lg text-white"
                        style={{ backgroundColor: theme.primary }}
                      >
                        {theme.icon}
                      </div>
                      <div>
                        <h3 className="font-medium">{theme.name}</h3>
                        {selectedTheme === theme.id && (
                          <Badge variant="default" className="mt-1">
                            <Check className="h-3 w-3 mr-1" />
                            Selected
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Theme Preview */}
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">
                      {theme.description}
                    </div>
                    
                    {/* Mini Preview */}
                    <div className="relative overflow-hidden rounded-lg border" style={{ backgroundColor: theme.background }}>
                      <div className="flex h-24">
                        {/* Sidebar Preview */}
                        <div 
                          className="w-16 border-r flex flex-col items-center justify-center space-y-1"
                          style={{ 
                            backgroundColor: theme.preview.sidebar,
                            borderColor: theme.accent
                          }}
                        >
                          <div 
                            className="w-2 h-2 rounded"
                            style={{ backgroundColor: theme.primary }}
                          ></div>
                          <div 
                            className="w-2 h-1 rounded"
                            style={{ backgroundColor: theme.accent }}
                          ></div>
                          <div 
                            className="w-2 h-1 rounded"
                            style={{ backgroundColor: theme.accent }}
                          ></div>
                        </div>
                        
                        {/* Main Content Preview */}
                        <div className="flex-1 p-2 space-y-1">
                          <div 
                            className="h-2 w-full rounded"
                            style={{ backgroundColor: theme.preview.card }}
                          ></div>
                          <div className="flex space-x-1">
                            <div 
                              className="h-1 w-4 rounded"
                              style={{ backgroundColor: theme.primary }}
                            ></div>
                            <div 
                              className="h-1 w-6 rounded"
                              style={{ backgroundColor: theme.accent }}
                            ></div>
                          </div>
                          <div 
                            className="h-2 w-full rounded"
                            style={{ backgroundColor: theme.preview.card }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Color Swatches */}
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div 
                          className="w-4 h-4 rounded border"
                          style={{ backgroundColor: theme.primary }}
                          title="Primary"
                        ></div>
                        <div 
                          className="w-4 h-4 rounded border"
                          style={{ backgroundColor: theme.background }}
                          title="Background"
                        ></div>
                        <div 
                          className="w-4 h-4 rounded border"
                          style={{ backgroundColor: theme.accent }}
                          title="Accent"
                        ></div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Primary • Background • Accent
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t">
            <div className="text-sm text-muted-foreground">
              Theme changes are applied immediately for preview
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                Apply Theme
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}