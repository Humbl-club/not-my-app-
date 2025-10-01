/**
 * Integrated Document Upload Component
 * Handles photo and document uploads with Supabase Storage integration
 */

import React, { useState, useCallback } from 'react';
import { 
  Upload, 
  Camera, 
  FileImage,
  CheckCircle,
  XCircle,
  Loader2,
  AlertTriangle,
  Shield,
  FileText
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { documentService } from '@/services/supabaseService';
import { applicationIntegration } from '@/services/applicationIntegrationService';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

interface DocumentUploadIntegratedProps {
  applicantId: string;
  documentType: 'passport' | 'photo' | 'supporting';
  onUploadComplete?: (documentId: string, metadata?: any) => void;
  onError?: (error: string) => void;
  required?: boolean;
}

export const DocumentUploadIntegrated: React.FC<DocumentUploadIntegratedProps> = ({
  applicantId,
  documentType,
  onUploadComplete,
  onError,
  required = true
}) => {
  const { t } = useTranslation();
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedDocument, setUploadedDocument] = useState<{
    id: string;
    name: string;
    score?: number;
  } | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const getDocumentTitle = () => {
    switch (documentType) {
      case 'passport':
        return t('documents.passport_scan');
      case 'photo':
        return t('documents.passport_photo');
      case 'supporting':
        return t('documents.supporting_documents');
      default:
        return t('documents.upload_document');
    }
  };

  const getDocumentRequirements = () => {
    if (documentType === 'photo') {
      return (t('upload.requirements.photo', { returnObjects: true }) as string[]) || [];
    } else if (documentType === 'passport') {
      return (t('upload.requirements.passport', { returnObjects: true }) as string[]) || [];
    } else {
      return (t('upload.requirements.supporting', { returnObjects: true }) as string[]) || [];
    }
  };

  const validateFile = async (file: File): Promise<{ valid: boolean; error?: string }> => {
    // Check file type
    const allowedTypes = documentType === 'photo' 
      ? ['image/jpeg', 'image/png', 'image/jpg']
      : ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];

    if (!allowedTypes.includes(file.type)) {
      return { 
        valid: false, 
        error: t('upload.error.invalidType', { types: allowedTypes.join(', ') })
      };
    }

    // Check file size
    const maxSize = documentType === 'photo' ? 5242880 : 10485760; // 5MB or 10MB
    if (file.size > maxSize) {
      return { 
        valid: false, 
        error: t('upload.error.tooLarge', { max: Math.floor(maxSize / 1048576) })
      };
    }

    // No quality analysis/validation for photos
    if (documentType === 'photo' && file.type.startsWith('image/')) {
      // Still create preview
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }

    return { valid: true };
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset state
    setUploadedDocument(null);
    setAnalysisResult(null);
    setUploadProgress(0);

    // Validate file
    const validation = await validateFile(file);
    if (!validation.valid) {
      toast.error(validation.error || t('upload.error.invalid'));
      if (onError) onError(validation.error || t('upload.error.invalid'));
      return;
    }

    // Upload to Supabase
    await uploadToSupabase(file);
  };

  const uploadToSupabase = async (file: File) => {
    setUploading(true);
    setUploadProgress(10);

    try {
      // Simulate progress (real progress tracking would require XMLHttpRequest)
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      // Upload document
      const result = await applicationIntegration.uploadDocument(
        applicantId,
        file,
        documentType
      );

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (result.success && result.documentId) {
        setUploadedDocument({
          id: result.documentId,
          name: file.name,
          score: analysisResult?.score
        });

        toast.success(t('upload.successWith', { title: getDocumentTitle() }));
        
        if (onUploadComplete) {
          onUploadComplete(result.documentId, {
            fileName: file.name,
            fileSize: file.size,
            analysisScore: analysisResult?.score,
            analysisDetails: analysisResult
          });
        }
      } else {
        throw new Error(result.error || t('upload.error.failed'));
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || t('upload.error.failedGeneric'));
      
      if (onError) {
        onError(error.message || t('upload.error.failed'));
      }
    } finally {
      setUploading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 75) return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (score >= 50) return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
    return <XCircle className="h-5 w-5 text-red-600" />;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            {documentType === 'photo' ? <Camera className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
            {getDocumentTitle()}
          </span>
          {required && (
            <Badge variant="destructive" className="text-xs">
              {t('common.required')}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Requirements List */}
        <div className="bg-blue-50 p-4 rounded-lg space-y-2">
          <h4 className="font-medium text-sm text-blue-900 flex items-center gap-2">
            <Shield className="h-4 w-4" />
            {t('upload.requirements.title')}
          </h4>
          <ul className="text-xs text-blue-800 space-y-1">
            {getDocumentRequirements().map((req, index) => (
              <li key={index} className="flex items-start gap-1">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Upload Area */}
        {!uploadedDocument ? (
          <div className="space-y-4">
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer relative"
              onClick={() => document.getElementById(`file-input-${applicantId}-${documentType}`)?.click()}
            >
              {uploading ? (
                <div className="space-y-3">
                  <Loader2 className="h-10 w-10 mx-auto text-blue-600 animate-spin" />
                  <p className="text-sm text-gray-600">{t('upload.status.uploading')}</p>
                  <Progress value={uploadProgress} className="max-w-xs mx-auto" />
                </div>
              ) : analyzing ? (
                <div className="space-y-3">
                  <Loader2 className="h-10 w-10 mx-auto text-blue-600 animate-spin" />
                  <p className="text-sm text-gray-600">{t('upload.status.analyzing')}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <Upload className="h-10 w-10 mx-auto text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {t('upload.prompt')}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {documentType === 'photo' 
                        ? t('upload.hint.photo')
                        : t('upload.hint.document')
                      }
                    </p>
                  </div>
                </div>
              )}
              
              <input
                id={`file-input-${applicantId}-${documentType}`}
                type="file"
                accept={documentType === 'photo' 
                  ? "image/jpeg,image/jpg,image/png"
                  : "image/jpeg,image/jpg,image/png,application/pdf"
                }
                onChange={handleFileSelect}
                className="hidden"
                disabled={uploading || analyzing}
              />
            </div>

            {/* Preview */}
            {previewUrl && documentType === 'photo' && (
              <div className="flex justify-center">
                <div className="relative">
                  <img
                    src={previewUrl}
                    alt={t('upload.photoPreview')}
                    className="max-w-xs max-h-64 rounded-lg shadow-lg"
                  />
                  {/* No score display */}
                </div>
              </div>
            )}

            {/* No analysis results */}
          </div>
        ) : (
          /* Success State */
          <div className="space-y-4">
            <Alert className="border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="ml-2">
                <div className="font-medium">{t('upload.success')}</div>
                <div className="text-sm text-gray-600 mt-1">
                  {t('upload.file')}: {uploadedDocument.name}
                  {uploadedDocument.score && (
                    <span className="ml-2">
                      ({t('upload.quality')}: {uploadedDocument.score}%)
                    </span>
                  )}
                </div>
              </AlertDescription>
            </Alert>

            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setUploadedDocument(null);
                  setPreviewUrl(null);
                  setAnalysisResult(null);
                }}
                className="gap-2"
              >
                <Upload className="h-4 w-4" />
                {t('upload.replace')}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DocumentUploadIntegrated;
