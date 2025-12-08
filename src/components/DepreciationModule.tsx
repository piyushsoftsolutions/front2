import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { TrendingDown, Plus, Eye, Download, Calculator, Building2 } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';

interface Asset {
  id: string;
  name: string;
  category: string;
  purchaseDate: string;
  purchaseValue: number;
  depreciationRate: number;
  method: 'WDV' | 'SLM';
  openingWDV: number;
  depreciationThisYear: number;
  closingWDV: number;
}

export function DepreciationModule() {
  const [financialYear, setFinancialYear] = useState('2024-25');
  const [showAddAsset, setShowAddAsset] = useState(false);

  // Mock asset data
  const assets: Asset[] = [
    {
      id: 'ASSET-001',
      name: 'Office Building - Mumbai',
      category: 'Building',
      purchaseDate: '01-Apr-2020',
      purchaseValue: 10000000,
      depreciationRate: 10,
      method: 'WDV',
      openingWDV: 7290000,
      depreciationThisYear: 729000,
      closingWDV: 6561000,
    },
    {
      id: 'ASSET-002',
      name: 'Plant & Machinery',
      category: 'Plant & Machinery',
      purchaseDate: '15-May-2021',
      purchaseValue: 5000000,
      depreciationRate: 15,
      method: 'WDV',
      openingWDV: 3612500,
      depreciationThisYear: 541875,
      closingWDV: 3070625,
    },
    {
      id: 'ASSET-003',
      name: 'Computer Systems (15 units)',
      category: 'Computers',
      purchaseDate: '10-Jul-2022',
      purchaseValue: 1500000,
      depreciationRate: 40,
      method: 'WDV',
      openingWDV: 540000,
      depreciationThisYear: 216000,
      closingWDV: 324000,
    },
    {
      id: 'ASSET-004',
      name: 'Office Furniture',
      category: 'Furniture & Fixtures',
      purchaseDate: '20-Aug-2023',
      purchaseValue: 800000,
      depreciationRate: 10,
      method: 'WDV',
      openingWDV: 720000,
      depreciationThisYear: 72000,
      closingWDV: 648000,
    },
    {
      id: 'ASSET-005',
      name: 'Company Vehicles (5 cars)',
      category: 'Motor Vehicles',
      purchaseDate: '05-Jan-2024',
      purchaseValue: 3500000,
      depreciationRate: 15,
      method: 'WDV',
      openingWDV: 3500000,
      depreciationThisYear: 525000,
      closingWDV: 2975000,
    },
  ];

  const totalOpeningWDV = assets.reduce((sum, asset) => sum + asset.openingWDV, 0);
  const totalDepreciation = assets.reduce((sum, asset) => sum + asset.depreciationThisYear, 0);
  const totalClosingWDV = assets.reduce((sum, asset) => sum + asset.closingWDV, 0);
  const totalPurchaseValue = assets.reduce((sum, asset) => sum + asset.purchaseValue, 0);

  // Group assets by category
  const assetsByCategory = assets.reduce((acc, asset) => {
    if (!acc[asset.category]) {
      acc[asset.category] = [];
    }
    acc[asset.category].push(asset);
    return acc;
  }, {} as Record<string, Asset[]>);

  const handleAddAsset = () => {
    setShowAddAsset(true);
    toast.info('Add Asset Form', {
      description: 'Asset addition form will open here'
    });
  };

  const handleViewAsset = (asset: Asset) => {
    toast.info(`Viewing asset: ${asset.name}`, {
      description: `Category: ${asset.category}, WDV: ₹${asset.closingWDV.toLocaleString('en-IN')}`
    });
    console.log('Asset Details:', asset);
  };

  const handleExportSchedule = () => {
    const report = `
DEPRECIATION SCHEDULE - FY ${financialYear}
═══════════════════════════════════════════════════════════════

SUMMARY:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Assets: ${assets.length}
Total Purchase Value: ₹${totalPurchaseValue.toLocaleString('en-IN')}
Opening WDV: ₹${totalOpeningWDV.toLocaleString('en-IN')}
Depreciation (This Year): ₹${totalDepreciation.toLocaleString('en-IN')}
Closing WDV: ₹${totalClosingWDV.toLocaleString('en-IN')}

ASSET-WISE DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${assets.map(asset => `
${asset.name} (${asset.id})
  Category: ${asset.category}
  Purchase Date: ${asset.purchaseDate}
  Purchase Value: ₹${asset.purchaseValue.toLocaleString('en-IN')}
  Depreciation Rate: ${asset.depreciationRate}% (${asset.method})
  Opening WDV: ₹${asset.openingWDV.toLocaleString('en-IN')}
  Depreciation: ₹${asset.depreciationThisYear.toLocaleString('en-IN')}
  Closing WDV: ₹${asset.closingWDV.toLocaleString('en-IN')}
`).join('\n')}

CATEGORY-WISE SUMMARY:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${Object.entries(assetsByCategory).map(([category, categoryAssets]) => {
  const categoryTotal = categoryAssets.reduce((sum, asset) => sum + asset.depreciationThisYear, 0);
  const categoryWDV = categoryAssets.reduce((sum, asset) => sum + asset.closingWDV, 0);
  return `
${category}:
  Assets: ${categoryAssets.length}
  Depreciation: ₹${categoryTotal.toLocaleString('en-IN')}
  Closing WDV: ₹${categoryWDV.toLocaleString('en-IN')}`;
}).join('\n')}

Generated on: ${new Date().toLocaleString()}
    `;
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Depreciation_Schedule_FY${financialYear}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Depreciation schedule downloaded successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4 bg-purple-50 border-purple-200">
          <p className="text-sm text-muted-foreground mb-1">Total Assets</p>
          <p className="text-2xl font-bold text-purple-700">{assets.length}</p>
          <Badge variant="outline" className="mt-2 text-xs">{Object.keys(assetsByCategory).length} Categories</Badge>
        </Card>

        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-muted-foreground mb-1">Opening WDV</p>
          <p className="text-2xl font-bold text-blue-700">₹{(totalOpeningWDV / 100000).toFixed(2)}L</p>
          <Badge variant="outline" className="mt-2 text-xs">FY {financialYear}</Badge>
        </Card>

        <Card className="p-4 bg-green-50 border-green-200">
          <p className="text-sm text-muted-foreground mb-1">Depreciation (This Year)</p>
          <p className="text-2xl font-bold text-green-700">₹{(totalDepreciation / 100000).toFixed(2)}L</p>
          <Badge variant="outline" className="mt-2 text-xs text-green-700">Tax Benefit</Badge>
        </Card>

        <Card className="p-4 bg-indigo-50 border-indigo-200">
          <p className="text-sm text-muted-foreground mb-1">Closing WDV</p>
          <p className="text-2xl font-bold text-indigo-700">₹{(totalClosingWDV / 100000).toFixed(2)}L</p>
          <Badge variant="outline" className="mt-2 text-xs">As on 31-Mar-2025</Badge>
        </Card>
      </div>

      {/* Depreciation Schedule */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <TrendingDown className="h-6 w-6 text-purple-600" />
              Depreciation Schedule
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Track and manage asset depreciation as per Income Tax Act
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={financialYear}
              onChange={(e) => setFinancialYear(e.target.value)}
              className="px-4 py-2 border rounded-md"
            >
              <option value="2024-25">FY 2024-25</option>
              <option value="2023-24">FY 2023-24</option>
              <option value="2022-23">FY 2022-23</option>
            </select>
            <Button 
              variant="outline"
              onClick={handleAddAsset}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Asset
            </Button>
            <Button variant="outline" onClick={handleExportSchedule}>
              <Download className="h-4 w-4 mr-2" />
              Export Schedule
            </Button>
          </div>
        </div>

        {/* Assets Table */}
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3 font-semibold text-sm">Asset Details</th>
                <th className="text-left p-3 font-semibold text-sm">Category</th>
                <th className="text-center p-3 font-semibold text-sm">Rate</th>
                <th className="text-center p-3 font-semibold text-sm">Method</th>
                <th className="text-right p-3 font-semibold text-sm">Purchase Value</th>
                <th className="text-right p-3 font-semibold text-sm">Opening WDV</th>
                <th className="text-right p-3 font-semibold text-sm">Depreciation</th>
                <th className="text-right p-3 font-semibold text-sm">Closing WDV</th>
                <th className="text-center p-3 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset, index) => (
                <tr key={asset.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-3">
                    <div>
                      <p className="font-medium text-blue-600">{asset.name}</p>
                      <p className="text-xs text-muted-foreground">{asset.id} • {asset.purchaseDate}</p>
                    </div>
                  </td>
                  <td className="p-3">
                    <Badge variant="outline" className="text-xs">
                      {asset.category}
                    </Badge>
                  </td>
                  <td className="p-3 text-center">
                    <span className="font-medium">{asset.depreciationRate}%</span>
                  </td>
                  <td className="p-3 text-center">
                    <Badge className="text-xs">
                      {asset.method}
                    </Badge>
                  </td>
                  <td className="p-3 text-right text-sm">
                    ₹{asset.purchaseValue.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-right text-sm">
                    ₹{asset.openingWDV.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-right text-sm font-semibold text-green-700">
                    ₹{asset.depreciationThisYear.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-right text-sm font-semibold text-indigo-700">
                    ₹{asset.closingWDV.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3 text-center">
                    <Button variant="ghost" size="sm" onClick={() => handleViewAsset(asset)}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-blue-50 border-t-2 border-blue-200">
              <tr>
                <td colSpan={4} className="p-3 font-bold text-right">Total:</td>
                <td className="p-3 text-right font-bold">
                  ₹{totalPurchaseValue.toLocaleString('en-IN')}
                </td>
                <td className="p-3 text-right font-bold">
                  ₹{totalOpeningWDV.toLocaleString('en-IN')}
                </td>
                <td className="p-3 text-right font-bold text-green-700">
                  ₹{totalDepreciation.toLocaleString('en-IN')}
                </td>
                <td className="p-3 text-right font-bold text-indigo-700">
                  ₹{totalClosingWDV.toLocaleString('en-IN')}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>

      {/* Category-wise Summary */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Building2 className="h-5 w-5 text-indigo-600" />
          Category-wise Depreciation Summary
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(assetsByCategory).map(([category, categoryAssets]) => {
            const categoryTotal = categoryAssets.reduce((sum, asset) => sum + asset.depreciationThisYear, 0);
            const categoryWDV = categoryAssets.reduce((sum, asset) => sum + asset.closingWDV, 0);
            
            return (
              <Card key={category} className="p-4 bg-gray-50">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold">{category}</h4>
                    <p className="text-xs text-muted-foreground">{categoryAssets.length} asset(s)</p>
                  </div>
                  <Badge variant="outline">{categoryAssets[0].depreciationRate}%</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Depreciation:</span>
                    <span className="font-semibold text-green-700">₹{categoryTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Closing WDV:</span>
                    <span className="font-semibold text-indigo-700">₹{categoryWDV.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Card>

      {/* Depreciation Rates Reference */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Calculator className="h-5 w-5 text-blue-600" />
          Standard Depreciation Rates (As per Income Tax Act)
        </h3>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Building & Structures</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Building (General): <strong>10%</strong></li>
              <li>• Temporary Structures: <strong>100%</strong></li>
              <li>• Factory Building: <strong>10%</strong></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Machinery & Equipment</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Plant & Machinery: <strong>15%</strong></li>
              <li>• Computers & Software: <strong>40%</strong></li>
              <li>• Motor Vehicles: <strong>15%</strong></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Intangible Assets</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Patents & Copyrights: <strong>25%</strong></li>
              <li>• Furniture & Fixtures: <strong>10%</strong></li>
              <li>• Books & Publications: <strong>100%</strong></li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
