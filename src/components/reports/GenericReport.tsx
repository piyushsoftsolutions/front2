import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { ArrowLeft, Calendar, Construction } from "lucide-react";

interface GenericReportProps {
  title: string;
  description: string;
  onClose: () => void;
}

export function GenericReport({ title, description, onClose }: GenericReportProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onClose}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>

      <Card className="p-12">
        <div className="text-center space-y-4">
          <Construction className="h-24 w-24 mx-auto text-orange-400" />
          <h2 className="text-2xl font-bold text-muted-foreground">Report Implementation In Progress</h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            This report is currently under development. The framework has been set up and sample data structures are ready. 
            Full functionality will be available in the next update.
          </p>
          <div className="pt-4">
            <Button onClick={onClose} className="saffron-gradient">
              <Calendar className="h-4 w-4 mr-2" />
              Back to Reports
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
