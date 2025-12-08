/**
 * Import Result Step
 * Display import results and summary
 */

import { CheckCircle, XCircle, AlertCircle, Download } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { ImportResult, DataEntity } from '../types';

interface ImportResultStepProps {
  result: ImportResult;
  entity: DataEntity;
}

export function ImportResultStep({ result, entity }: ImportResultStepProps) {
  const successRate = (result.importedRows / result.totalRows) * 100;

  const downloadErrorLog = () => {
    const errorLog = result.errors.map(e => 
      `Row ${e.row}: ${e.field} - ${e.error} (Value: "${e.value}")`
    ).join('\n');
    
    const blob = new Blob([errorLog], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `import-errors-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Success/Failure Banner */}
      {result.success ? (
        <Alert className="border-green-500 bg-green-50">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <AlertDescription className="text-green-900">
            <div className="font-bold mb-1">Import Successful!</div>
            <div>{result.summary}</div>
          </AlertDescription>
        </Alert>
      ) : (
        <Alert variant="destructive">
          <XCircle className="h-5 w-5" />
          <AlertDescription>
            <div className="font-bold mb-1">Import Failed</div>
            <div>{result.summary}</div>
          </AlertDescription>
        </Alert>
      )}

      {/* Statistics Card */}
      <Card>
        <CardHeader>
          <CardTitle>Import Statistics</CardTitle>
          <CardDescription>Detailed breakdown of the import process</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-900">{result.totalRows}</div>
              <div className="text-sm text-blue-700 mt-1">Total Rows</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-900">{result.importedRows}</div>
              <div className="text-sm text-green-700 mt-1">Imported</div>
            </div>
            
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-900">{result.skippedRows}</div>
              <div className="text-sm text-orange-700 mt-1">Skipped</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-900">{successRate.toFixed(0)}%</div>
              <div className="text-sm text-purple-700 mt-1">Success Rate</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded">
              <div className="text-sm text-gray-600">Created Records</div>
              <div className="text-xl font-bold text-gray-900">{result.createdRecords}</div>
            </div>
            
            <div className="p-3 bg-gray-50 rounded">
              <div className="text-sm text-gray-600">Updated Records</div>
              <div className="text-xl font-bold text-gray-900">{result.updatedRecords}</div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-gray-50 rounded">
            <div className="text-sm text-gray-600">Import Duration</div>
            <div className="text-xl font-bold text-gray-900">{result.duration.toFixed(2)} seconds</div>
          </div>
        </CardContent>
      </Card>

      {/* Errors (if any) */}
      {result.errors.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-red-600">
                Errors ({result.errors.length})
              </CardTitle>
              <CardDescription>
                Rows that could not be imported
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={downloadErrorLog}
            >
              <Download className="h-4 w-4 mr-2" />
              Download Error Log
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {result.errors.slice(0, 10).map((error, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-red-50 rounded border border-red-200">
                  <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 text-sm">
                    <span className="font-medium">Row {error.row}:</span> {error.error}
                    <div className="text-xs text-red-600 mt-1">
                      Field: {error.field} | Value: "{error.value}"
                    </div>
                  </div>
                </div>
              ))}
              {result.errors.length > 10 && (
                <p className="text-sm text-gray-500 text-center py-2">
                  ... and {result.errors.length - 10} more errors. Download the full error log above.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            {result.success ? (
              <>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Your {entity} have been successfully imported</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>You can now view them in the {entity} module</span>
                </div>
                {result.skippedRows > 0 && (
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-orange-600" />
                    <span>Fix errors in your source file and re-import skipped rows</span>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <span>Fix the errors in your source file</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <span>Download the error log for details</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-orange-600" />
                  <span>Try importing again with corrected data</span>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
