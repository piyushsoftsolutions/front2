/**
 * Preview Step
 * Preview data before importing
 */

import { AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Alert, AlertDescription } from '../../../components/ui/alert';
import { Badge } from '../../../components/ui/badge';
import { ImportPreview, DataEntity } from '../types';

interface PreviewStepProps {
  preview: ImportPreview;
  entity: DataEntity;
}

export function PreviewStep({ preview, entity }: PreviewStepProps) {
  const hasErrors = preview.errors.length > 0;
  const hasWarnings = preview.warnings.length > 0;

  return (
    <div className="space-y-4">
      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle>Import Preview</CardTitle>
          <CardDescription>
            Review your data before importing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-900">{preview.totalRows}</div>
              <div className="text-sm text-blue-700">Total Rows</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-900">{preview.validRows}</div>
              <div className="text-sm text-green-700">Valid Rows</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-900">{preview.invalidRows}</div>
              <div className="text-sm text-red-700">Invalid Rows</div>
            </div>
          </div>

          {hasErrors && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Found {preview.errors.length} errors that must be fixed before importing.
                Please fix these issues in your source file and try again.
              </AlertDescription>
            </Alert>
          )}

          {hasWarnings && !hasErrors && (
            <Alert className="mb-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Found {preview.warnings.length} warnings. These won't prevent import but should be reviewed.
              </AlertDescription>
            </Alert>
          )}

          {!hasErrors && !hasWarnings && (
            <Alert className="mb-4">
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                All data looks good! Ready to import {preview.validRows} {entity}.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Sample Data Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Sample Data (First 5 Rows)</CardTitle>
          <CardDescription>Preview of the data that will be imported</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="p-2 text-left">#</th>
                  {preview.detectedFields.map(field => (
                    <th key={field} className="p-2 text-left">{field}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.sampleData.map((row, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 text-gray-500">{index + 1}</td>
                    {preview.detectedFields.map(field => (
                      <td key={field} className="p-2">{row[field]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Errors List */}
      {hasErrors && (
        <Card>
          <CardHeader>
            <CardTitle className="text-red-600">Errors ({preview.errors.length})</CardTitle>
            <CardDescription>These must be fixed before importing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {preview.errors.slice(0, 20).map((error, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-red-50 rounded border border-red-200">
                  <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive">Row {error.row}</Badge>
                      <Badge variant="outline">{error.field}</Badge>
                    </div>
                    <p className="text-sm text-red-700 mt-1">{error.error}</p>
                    {error.value && (
                      <p className="text-xs text-red-600 mt-1">Value: "{error.value}"</p>
                    )}
                  </div>
                </div>
              ))}
              {preview.errors.length > 20 && (
                <p className="text-sm text-gray-500 text-center">
                  ... and {preview.errors.length - 20} more errors
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Warnings List */}
      {hasWarnings && (
        <Card>
          <CardHeader>
            <CardTitle className="text-yellow-600">Warnings ({preview.warnings.length})</CardTitle>
            <CardDescription>Optional issues that won't prevent import</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {preview.warnings.slice(0, 10).map((warning, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-yellow-50 rounded border border-yellow-200">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-yellow-500">Row {warning.row}</Badge>
                      <Badge variant="outline">{warning.field}</Badge>
                    </div>
                    <p className="text-sm text-yellow-700 mt-1">{warning.error}</p>
                  </div>
                </div>
              ))}
              {preview.warnings.length > 10 && (
                <p className="text-sm text-gray-500 text-center">
                  ... and {preview.warnings.length - 10} more warnings
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
