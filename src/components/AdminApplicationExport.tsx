import React, { useState, useEffect } from 'react';
import { Download, FileText, Package, Mail, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import JSZip from 'jszip';
import { supabase } from '@/lib/supabase';
import { useTranslation } from 'react-i18next';

interface Application {
  id: string;
  reference_number: string;
  status: string;
  payment_status: string;
  payment_amount: number;
  user_email: string;
  submitted_at: string;
  created_at: string;
  updated_at: string;
  application_type: string;
  applicants?: Array<{
    id: string;
    first_name: string;
    last_name: string;
    date_of_birth: string;
    nationality: string;
    passport_number: string;
    passport_issue_date: string;
    passport_expiry_date: string;
    email: string;
    phone: string;
    passportPhoto?: string;
    personalPhoto?: string;
    [key: string]: any;
  }>;
}

interface AdminApplicationExportProps {
  application: Application;
  onExport?: (format: string) => void;
}

export const AdminApplicationExport: React.FC<AdminApplicationExportProps> = ({
  application,
  onExport
}) => {
  const { t } = useTranslation();
  const [isExporting, setIsExporting] = useState(false);
  const [documents, setDocuments] = useState<any[]>([]);
  const [exportOptions, setExportOptions] = useState({
    includeFiles: true,
    includeFormData: true,
    includeMetadata: true,
    format: 'zip' as 'zip' | 'pdf' | 'json'
  });

  // Load documents for this application
  useEffect(() => {
    const loadDocuments = async () => {
      try {
        const { data, error } = await supabase
          .from('documents')
          .select('*')
          .eq('application_id', application.id);

        if (error) {
          console.error('Failed to load documents:', error);
          setDocuments([]);
        } else {
          setDocuments(data || []);
        }
      } catch (error) {
        console.error('Error loading documents:', error);
        setDocuments([]);
      }
    };

    loadDocuments();
  }, [application.id]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const generateApplicationReport = (): string => {
    const sep = '═══════════════════════════════════════════════════════════════════════════════';
    const subSep = '─────────────────────────────────────────────────────────────────────────────';
    const pad = (label: string, value: string) => `${label.padEnd(22)} ${value}`;

    const lines: string[] = [];
    lines.push(t('admin.export.report.header1'));
    lines.push(t('admin.export.report.header2'));
    lines.push('');
    lines.push(sep);
    lines.push('');
    lines.push(t('admin.export.report.section.summary'));
    lines.push(sep);
    lines.push('');
    lines.push(pad(t('admin.export.report.reference'), application.reference_number));
    lines.push(pad(t('admin.export.report.applicationType'), (application.application_type?.toUpperCase() || t('admin.export.report.individual'))));
    lines.push(pad(t('admin.export.report.currentStatus'), (application.status?.toUpperCase() || '')));
    lines.push(pad(t('admin.export.report.paymentStatus'), (application.payment_status?.toUpperCase() || '')));
    lines.push(pad(t('admin.export.report.paymentAmount'), `£${(application.payment_amount / 100).toFixed(2)}`));
    lines.push('');
    lines.push(pad(t('admin.export.report.submitted'), application.submitted_at ? formatDate(application.submitted_at) : t('admin.export.report.notSubmitted')));
    lines.push(pad(t('admin.export.report.created'), formatDate(application.created_at)));
    lines.push(pad(t('admin.export.report.updated'), formatDate(application.updated_at)));
    lines.push('');
    lines.push(pad(t('admin.export.report.contactEmail'), application.user_email));
    lines.push('');
    lines.push(sep);
    lines.push('');
    lines.push(t('admin.export.report.section.applicants'));
    lines.push(sep);
    lines.push('');

    if (application.applicants?.length) {
      lines.push(
        application.applicants
          .map((a, idx) => [
            `${t('admin.export.report.applicantN', { n: idx + 1 })}:`,
            subSep,
            '',
            t('admin.export.report.personalInfo'),
            pad(t('admin.export.report.fullName'), `${a.first_name} ${a.last_name}`),
            pad(t('admin.export.report.dob'), a.date_of_birth || t('admin.export.report.notProvided')),
            pad(t('admin.export.report.nationality'), a.nationality || t('admin.export.report.notProvided')),
            '',
            t('admin.export.report.contactInfo'),
            pad(t('admin.export.report.email'), a.email || t('admin.export.report.notProvided')),
            pad(t('admin.export.report.phone'), a.phone || t('admin.export.report.notProvided')),
            '',
            t('admin.export.report.passportDetails'),
            pad(t('admin.export.report.passportNumber'), a.passport_number || t('admin.export.report.notProvided')),
            pad(t('admin.export.report.issueDate'), a.passport_issue_date || t('admin.export.report.notProvided')),
            pad(t('admin.export.report.expiryDate'), a.passport_expiry_date || t('admin.export.report.notProvided')),
            '',
            t('admin.export.report.documentStatus'),
            pad(t('admin.export.report.passportPhoto'), a.passportPhoto ? `✓ ${t('admin.export.report.uploaded')}` : `✗ ${t('admin.export.report.missing')}`),
            pad(t('admin.export.report.personalPhoto'), a.personalPhoto ? `✓ ${t('admin.export.report.uploaded')}` : `✗ ${t('admin.export.report.missing')}`),
            '',
          ].join('\n'))
          .join('\n')
      );
    } else {
      lines.push(t('admin.export.report.noApplicants'));
    }

    lines.push('');
    lines.push(sep);
    lines.push('');
    lines.push(t('admin.export.report.section.export'));
    lines.push(sep);
    lines.push('');
    lines.push(pad(t('admin.export.report.exportDate'), formatDate(new Date().toISOString())));
    lines.push(pad(t('admin.export.report.exportedBy'), t('admin.export.report.exportedBySystem')));
    lines.push(pad(t('admin.export.report.exportFormat'), exportOptions.format.toUpperCase()));
    lines.push(pad(t('admin.export.report.filesIncluded'), exportOptions.includeFiles ? t('common.yes') : t('common.no')));
    lines.push('');
    lines.push(pad(t('admin.export.report.totalFiles'), String(documents.length)));
    lines.push('');
    lines.push(sep);
    lines.push('');
    lines.push(t('admin.export.report.footerLine1', { ref: application.reference_number }));
    lines.push(t('admin.export.report.footerLine2'));
    lines.push('');
    lines.push(t('admin.export.report.confidential'));

    return lines.join('\n').trim();
  };

  const dataUrlToBlob = (dataUrl: string): Blob => {
    const byteCharacters = atob(dataUrl.split(',')[1]);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: 'image/jpeg' });
  };

  const exportAsZip = async () => {
    const zip = new JSZip();
    
    // Add application report
    if (exportOptions.includeFormData) {
      zip.file(`${application.reference_number}_application_report.txt`, generateApplicationReport());
    }

    // Add JSON data
    if (exportOptions.includeMetadata) {
      zip.file(`${application.reference_number}_data.json`, JSON.stringify(application, null, 2));
    }

    // Add files from documents table
    if (exportOptions.includeFiles && documents.length > 0) {
      // Group documents by applicant
      const docsByApplicant = new Map();
      
      for (const doc of documents) {
        const applicantId = doc.applicant_id;
        if (!docsByApplicant.has(applicantId)) {
          docsByApplicant.set(applicantId, []);
        }
        docsByApplicant.get(applicantId).push(doc);
      }

      // Create folders for each applicant with documents
      for (const [applicantId, docs] of docsByApplicant.entries()) {
        const applicant = application.applicants?.find(a => a.id === applicantId);
        if (!applicant) continue;

        const applicantFolder = zip.folder(`applicant_${applicant.first_name}_${applicant.last_name}`);
        
        for (const doc of docs) {
          if (doc.metadata?.image_data) {
            try {
              const blob = dataUrlToBlob(doc.metadata.image_data);
              const fileName = doc.file_name || `${doc.document_type}.jpg`;
              applicantFolder?.file(fileName, blob);
            } catch (error) {
              console.error('Failed to process document:', doc.file_name, error);
            }
          }
        }
      }
    }

    // Generate and download
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `UK_ETA_${application.reference_number}_Complete_Export.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportAsJSON = () => {
    const exportData = {
      export_info: {
        export_date: new Date().toISOString(),
        export_format: 'JSON',
        exported_by: 'UK ETA Admin System'
      },
      application: application,
      files_included: exportOptions.includeFiles,
      metadata_included: exportOptions.includeMetadata
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `UK_ETA_${application.reference_number}_data.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      if (exportOptions.format === 'zip') {
        await exportAsZip();
      } else if (exportOptions.format === 'json') {
        exportAsJSON();
      }
      
      toast.success(t('admin.export.toasts.completed'), {
        description: t('admin.export.toasts.success', { ref: application.reference_number })
      });
      
      onExport?.(exportOptions.format);
    } catch (error) {
      console.error('Export failed:', error);
      toast.error(t('admin.export.toasts.failed'), {
        description: t('admin.export.toasts.tryAgain')
      });
    } finally {
      setIsExporting(false);
    }
  };

  const totalFiles = documents.length;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Package className="h-4 w-4 mr-2" />
          {t('admin.export.trigger')}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            {t('admin.export.title', { ref: application.reference_number })}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Application Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('admin.export.summary.title')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>{t('admin.export.summary.reference')}</strong> {application.reference_number}
                </div>
                <div>
                  <strong>{t('admin.export.summary.status')}</strong> 
                  <Badge className="ml-2" variant={
                    application.status === 'approved' ? 'default' :
                    application.status === 'rejected' ? 'destructive' :
                    'secondary'
                  }>
                    {application.status}
                  </Badge>
                </div>
                <div>
                  <strong>{t('admin.export.summary.applicants')}</strong> {application.applicants?.length || 0}
                </div>
                <div>
                  <strong>{t('admin.export.summary.files')}</strong> {totalFiles}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Export Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{t('admin.export.options.title')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="includeFiles"
                    checked={exportOptions.includeFiles}
                    onCheckedChange={(checked) => 
                      setExportOptions(prev => ({ ...prev, includeFiles: checked as boolean }))
                    }
                  />
                  <label htmlFor="includeFiles" className="text-sm font-medium">{t('admin.export.options.includeFiles', { count: totalFiles })}</label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="includeFormData"
                    checked={exportOptions.includeFormData}
                    onCheckedChange={(checked) => 
                      setExportOptions(prev => ({ ...prev, includeFormData: checked as boolean }))
                    }
                  />
                  <label htmlFor="includeFormData" className="text-sm font-medium">{t('admin.export.options.includeFormData')}</label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="includeMetadata"
                    checked={exportOptions.includeMetadata}
                    onCheckedChange={(checked) => 
                      setExportOptions(prev => ({ ...prev, includeMetadata: checked as boolean }))
                    }
                  />
                  <label htmlFor="includeMetadata" className="text-sm font-medium">{t('admin.export.options.includeMetadata')}</label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t('admin.export.format.label')}</label>
                <div className="flex gap-2">
                  <Button
                    variant={exportOptions.format === 'zip' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setExportOptions(prev => ({ ...prev, format: 'zip' }))}
                  >
                    <Package className="h-4 w-4 mr-2" />
                    {t('admin.export.format.zip')}
                  </Button>
                  <Button
                    variant={exportOptions.format === 'json' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setExportOptions(prev => ({ ...prev, format: 'json' }))}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    {t('admin.export.format.json')}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What Will Be Exported */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                {t('admin.export.includes.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                {exportOptions.includeFormData && (
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    {t('admin.export.includes.formData')}
                  </li>
                )}
                {exportOptions.includeFiles && totalFiles > 0 && (
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    {t('admin.export.includes.files', { count: totalFiles })}
                  </li>
                )}
                {exportOptions.includeMetadata && (
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    {t('admin.export.includes.metadata')}
                  </li>
                )}
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  {t('admin.export.includes.report')}
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Export Button */}
          <div className="flex justify-end">
            <Button 
              onClick={handleExport} 
              disabled={isExporting}
              className="min-w-40"
            >
              {isExporting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {t('admin.export.button.exporting')}
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  {t('admin.export.button.label')}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
