import { FinancialOverviewReport } from '../../components/reports/FinancialOverviewReport';
import { toast } from 'sonner@2.0.3';

export function FinancialOverviewPage() {
  const handlePrint = () => {
    window.print();
    toast.success('Printing Financial Overview Report');
  };

  const handleExport = () => {
    toast.info('Export functionality coming soon!');
    // TODO: Implement Excel/PDF export
  };

  return (
    <div className="p-6">
      <FinancialOverviewReport onPrint={handlePrint} onExport={handleExport} />
    </div>
  );
}
