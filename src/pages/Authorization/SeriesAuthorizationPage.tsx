import { SeriesAuthorizationConfig } from "../../features/authorization/components/SeriesAuthorizationConfig";
import { TraditionalHeader } from "../../components/TraditionalHeader";

export default function SeriesAuthorizationPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      <TraditionalHeader 
        title="Series Authorization Configuration"
        subtitle="Configure automatic approval workflows for each numbering series"
      />
      
      <div className="container mx-auto px-6 py-8">
        <SeriesAuthorizationConfig />
      </div>
    </div>
  );
}
