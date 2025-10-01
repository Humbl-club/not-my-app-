import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Smartphone, RotateCcw, Shield, FileImage } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SecurityService } from '@/services/securityService';
import { useTranslation } from 'react-i18next';

interface EnhancedPhotoCaptureProps {
  onPhotoCapture: (photoData: string, analysisScore?: number, metadata?: any) => void;
  fieldName: string;
  title?: string;
  documentType?: 'passport' | 'personal' | 'other';
  // Accept legacy, unused props for compatibility
  photoType?: string;
  applicantName?: string;
}

export const EnhancedPhotoCapture: React.FC<EnhancedPhotoCaptureProps> = ({
  onPhotoCapture,
  fieldName,
  title,
  documentType = 'personal'
}) => {
  const { t } = useTranslation();
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [activeTab, setActiveTab] = useState<'camera' | 'upload' | 'mobile'>('upload');

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mobileFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          facingMode: documentType === 'passport' ? 'environment' : 'user'
        }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setIsCapturing(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCapturing(false);
  };

  const capturePhoto = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx?.drawImage(video, 0, 0);
      const photoData = canvas.toDataURL('image/jpeg', 0.95);
      const cleanedPhoto = await SecurityService.stripEXIFData(photoData);
      setCapturedPhoto(cleanedPhoto);
      stopCamera();
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const photoData = e.target?.result as string;
      const cleanedPhoto = await SecurityService.stripEXIFData(photoData);
      setCapturedPhoto(cleanedPhoto);
    };
    reader.readAsDataURL(file);
  };

  const handleMobileCapture = async (event: React.ChangeEvent<HTMLInputElement>) => {
    await handleFileUpload(event);
  };

  const acceptPhoto = () => {
    if (capturedPhoto) {
      onPhotoCapture(capturedPhoto, 100, {});
      setCapturedPhoto(null);
    }
  };

  const retakePhoto = () => {
    setCapturedPhoto(null);
    setActiveTab('upload');
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{t('photo.capture.title')}</span>
          <Badge variant="outline" className="ml-2">
            <Shield className="h-3 w-3 mr-1" />
            {t('photo.capture.secureUpload')}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert className="border-primary/20 bg-primary/5">
          <AlertDescription>
            <div className="font-semibold mb-2">
              {documentType === 'passport'
                ? t('photo.capture.passportRequirements')
                : t('photo.capture.personalRequirements')}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div>
                <ul className="ml-4 mt-1 list-disc">
                  <li>{t('photo.capture.tip.background')}</li>
                  <li>{t('photo.capture.tip.lighting')}</li>
                  <li>{t('photo.capture.tip.centered')}</li>
                </ul>
              </div>
              <div>
                <ul className="ml-4 mt-1 list-disc">
                  <li>{t('photo.capture.tip.recent')}</li>
                  <li>{t('photo.capture.tip.noFilters')}</li>
                </ul>
              </div>
            </div>
          </AlertDescription>
        </Alert>

        {!capturedPhoto ? (
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upload">
                <Upload className="h-4 w-4 mr-2" />
                {t('photo.capture.upload')}
              </TabsTrigger>
              <TabsTrigger value="camera">
                <Camera className="h-4 w-4 mr-2" />
                {t('photo.capture.webcam')}
              </TabsTrigger>
              <TabsTrigger value="mobile">
                <Smartphone className="h-4 w-4 mr-2" />
                {t('photo.capture.mobile')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="space-y-4">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                <FileImage className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-4">
                  {t('photo.capture.dropHint')}
                </p>
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  className="mx-auto"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {t('photo.capture.chooseFile')}
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  {t('photo.capture.requirements')}
                </p>
              </div>
            </TabsContent>

            <TabsContent value="camera" className="space-y-4">
              {isCapturing ? (
                <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 pointer-events-none" />
                  <Button
                    onClick={capturePhoto}
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
                  >
                    {t('photo.capture.takePhoto')}
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 bg-muted/50 rounded-lg">
                  <Camera className="h-12 w-12 text-muted-foreground mb-4" />
                  <Button onClick={startCamera}>
                    <Camera className="h-4 w-4 mr-2" />
                    {t('photo.capture.startCamera')}
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="mobile" className="space-y-4">
              <div className="text-center p-8 bg-muted/50 rounded-lg">
                <Smartphone className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-4">
                  {t('photo.capture.mobileHint')}
                </p>
                <Button
                  onClick={() => mobileFileInputRef.current?.click()}
                  className="mx-auto"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  {t('photo.capture.openMobile')}
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  {t('photo.capture.mobileBest')}
                </p>
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="space-y-4">
            <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
              <img
                src={capturedPhoto}
                alt={t('photo.capture.alt.captured')}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={retakePhoto}
                className="flex-1"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                {t('photo.capture.tryAgain')}
              </Button>
              <Button 
                onClick={acceptPhoto}
                className="flex-1"
              >
                {t('photo.capture.usePhoto')}
              </Button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleFileUpload}
          className="hidden"
        />

        <input
          ref={mobileFileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleMobileCapture}
          className="hidden"
        />

        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  );
};
