import { Breadcrumbs } from '../../components/Breadcrumbs';
import { CustomReports } from '../../features/custom-reports';

export function CustomReportsPage() {
  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', path: '/dashboard' },
          { label: 'Custom Reports', path: '/custom-reports' },
        ]}
      />
      <CustomReports />
    </div>
  );
}
