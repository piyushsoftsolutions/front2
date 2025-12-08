import { useNavigate } from 'react-router-dom';
import { Dashboard } from '../../components/Dashboard';

export function DashboardPage() {
  const navigate = useNavigate();

  const handleNavigate = (module: string, subModule?: string) => {
    // Map module names to routes
    const routeMap: Record<string, string> = {
      'invoices': '/invoices',
      'customers': '/customers',
      'products': '/products',
      'vouchers': '/vouchers',
      'expenses': '/expenses',
      'reports': '/reports',
      'settings': '/settings',
      'sales-orders': '/sales-orders',
      'purchases': '/purchases',
      'production': '/production',
      'projects': '/projects',
    };

    // Handle reports with submodules
    if (module === 'reports' && subModule) {
      navigate(`/reports?report=${subModule}`);
    } else if (routeMap[module]) {
      navigate(routeMap[module]);
    } else {
      // Default fallback
      navigate(`/${module}`);
    }
  };

  return <Dashboard onNavigate={handleNavigate} />;
}