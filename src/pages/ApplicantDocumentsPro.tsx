import React, { useState, useEffect } from 'react';
import { HeaderPro } from '@/components/HeaderPro';
import { FooterPro } from '@/components/FooterPro';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  ArrowLeft, 
  ArrowRight, 
  Camera,
  Upload,
  Check,
  CheckCircle,
  X,
  Info,
  AlertCircle,
  Shield,
  FileImage,
  Smartphone,
  Monitor,
  RefreshCw,
  ZoomIn
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { DataManager } from '@/utils/dataManager';
import { EnhancedPhotoCapture } from '@/components/EnhancedPhotoCapture';
import { SimpleSaveButton } from '@/components/SimpleSaveButton';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

const ApplicantDocumentsPro = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [applicant, setApplicant] = useState<any | null>(null);
  const [passportPhoto, setPassportPhoto] = useState<string | null>(null);
  const [personalPhoto, setPersonalPhoto] = useState<string | null>(null);
  const { t } = useTranslation();
  const [activePhoto, setActivePhoto] = useState<'passport' | 'personal'>('passport');
  
  const applicantNumber = parseInt(id || '1');
  const isMainApplicant = applicantNumber === 1;

  // Check if this is a group application
  const [isGroupApplication, setIsGroupApplication] = useState(false);
  const [totalApplicants, setTotalApplicants] = useState(1);

  useEffect(() => {
    const applicants = DataManager.getApplicants();
    setTotalApplicants(applicants.length || 1);
    setIsGroupApplication(applicants.length > 1 || sessionStorage.getItem('applicationType') === 'group');
  }, []);

  // Load existing data
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      
      let applicantData = DataManager.getApplicant(id || '1');
      if (!applicantData) {
        // Seed empty applicant so docs can be uploaded first
        DataManager.updateApplicant(id || '1', {});
        applicantData = DataManager.getApplicant(id || '1');
      }

      if (applicantData) {
        setApplicant(applicantData);
        if (applicantData.passportPhoto) setPassportPhoto(applicantData.passportPhoto);
        if (applicantData.personalPhoto) setPersonalPhoto(applicantData.personalPhoto);
      }
      
      setLoading(false);
    };
    
    loadData();
  }, [id, navigate]);

  const handlePassportPhotoCapture = (photo: string) => {
    setPassportPhoto(photo);
    
    // Auto-save photo
    const applicantData = DataManager.getApplicant(id || '1');
    if (applicantData) {
      DataManager.updateApplicant(id || '1', {
        ...applicantData,
        passportPhoto: photo
      });
    }
    
    toast.success(t('documents.capturedPassport'));
  };

  const handlePersonalPhotoCapture = (photo: string) => {
    setPersonalPhoto(photo);
    
    // Auto-save photo
    const applicantData = DataManager.getApplicant(id || '1');
    if (applicantData) {
      DataManager.updateApplicant(id || '1', {
        ...applicantData,
        personalPhoto: photo
      });
    }
    
    toast.success(t('documents.capturedPersonal'));
  };

  const handleContinue = async () => {
    if (!passportPhoto || !personalPhoto) {
      toast.error(t('documents.errors.bothPhotos'));
      return;
    }
    
    setSaving(true);
    
    try {
      // Save documents
      const applicantData = DataManager.getApplicant(id || '1');
      if (applicantData) {
        DataManager.updateApplicant(id || '1', {
          ...applicantData,
          passportPhoto,
          personalPhoto
        });
      }
      
      toast.success(t('documents.saved'));
      
      // Proceed to personal details for this applicant (docs-first flow)
      navigate(`/application/applicant/${id}`);
    } catch (error) {
      console.error('Error saving documents:', error);
      toast.error(t('documents.errors.saveFailed'));
    } finally {
      setSaving(false);
    }
  };

  const calculateCompletion = () => {
    let completed = 0;
    if (passportPhoto) completed += 50;
    if (personalPhoto) completed += 50;
    return completed;
  };

  const completionPercentage = calculateCompletion();

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'green';
    if (score >= 50) return 'amber';
    return 'red';
  };

  // Validation/score removed

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <HeaderPro />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">{t('documents.loadingRequirements')}</p>
          </div>
        </div>
        <FooterPro />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <HeaderPro />
      
      {/* Progress Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
              <span className="text-sm font-medium text-gray-700">
                {t('documents.stepLabel')}
              </span>
                </div>
                {isGroupApplication && (
                  <Badge variant="outline" className="bg-white">
                    {t('documents.applicantBadge', { current: applicantNumber, total: totalApplicants })}
                  </Badge>
                )}
              </div>
              <span className="text-sm text-gray-600">
                {completionPercentage}% {t('form.percentComplete')}
              </span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-4">
              <Camera className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">
                {t('documents.header.tag')}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {t('documents.header.title')}
            </h1>
            <p className="text-lg text-gray-600">
              {applicant 
                ? t('documents.header.forApplicant', { name: `${applicant.firstName} ${applicant.lastName}` })
                : t('documents.header.subtitle')}
            </p>
          </div>

          {/* Photo Requirements Card */}
          <Card className="shadow-xl border-2 mb-8">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardTitle className="flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                {t('documents.photoRequirements.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    {t('documents.photoRequirements.need')}
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.clear')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.recent')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.background')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.visible')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.noAccessories')}
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <X className="w-4 h-4 text-red-600" />
                    {t('documents.photoRequirements.avoid')}
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.blurry')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.filters')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.busy')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.group')}
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1 h-1 bg-gray-400 rounded-full mt-2"></span>
                      {t('documents.photoRequirements.items.far')}
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Photo Upload Tabs */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={activePhoto === 'passport' ? 'default' : 'outline'}
              onClick={() => setActivePhoto('passport')}
              className="flex-1"
            >
              <FileImage className="w-4 h-4 mr-2" />
              {t('documents.tabs.passport')}
              {passportPhoto && (
                <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700">
                  <Check className="w-3 h-3 mr-1" />
              {t('documents.tabs.uploaded')}
                </Badge>
              )}
            </Button>
            <Button
              variant={activePhoto === 'personal' ? 'default' : 'outline'}
              onClick={() => setActivePhoto('personal')}
              className="flex-1"
            >
              <Camera className="w-4 h-4 mr-2" />
              {t('documents.tabs.personal')}
              {personalPhoto && (
                <Badge variant="secondary" className="ml-2 bg-green-100 text-green-700">
                  <Check className="w-3 h-3 mr-1" />
              {t('documents.tabs.uploaded')}
                </Badge>
              )}
            </Button>
          </div>

          {/* Photo Upload Section */}
          <Card className="shadow-xl border-2 mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  {activePhoto === 'passport' ? t('documents.tabs.passport') : t('documents.tabs.personal')}
                </CardTitle>
                {/* Score badges removed */}
              </div>
            </CardHeader>
            <CardContent>
              {activePhoto === 'passport' ? (
                <div className="space-y-4">
                  <Alert className="border-blue-200 bg-blue-50">
                    <Info className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      {t('documents.passportPhoto.hint')}
                    </AlertDescription>
                  </Alert>
                  
                  {passportPhoto ? (
                    <div className="space-y-4">
                      <div className="relative rounded-xl overflow-hidden border-2 border-gray-200">
                        <img 
                          src={passportPhoto} 
                          alt={t('documents.alt.passport')}
                          className="w-full h-64 object-contain bg-gray-50"
                        />
                        <div className="absolute top-2 right-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setPassportPhoto(null)}
                            className="bg-white/90 backdrop-blur"
                          >
                            <RefreshCw className="w-4 h-4 mr-1" />
                            {t('documents.actions.replace')}
                          </Button>
                        </div>
                      </div>
                      
                      {/* Validation removed */}
                    </div>
                  ) : (
                    <EnhancedPhotoCapture
                      onPhotoCapture={handlePassportPhotoCapture}
                      photoType="passport"
                      applicantName={applicant ? `${applicant.firstName} ${applicant.lastName}` : undefined}
                    />
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <Alert className="border-purple-200 bg-purple-50">
                    <Info className="h-4 w-4 text-purple-600" />
                    <AlertDescription className="text-purple-800">
                      {t('documents.personalPhoto.hint')}
                    </AlertDescription>
                  </Alert>
                  
                  {personalPhoto ? (
                    <div className="space-y-4">
                      <div className="relative rounded-xl overflow-hidden border-2 border-gray-200">
                        <img 
                          src={personalPhoto} 
                          alt={t('documents.alt.personal')}
                          className="w-full h-64 object-contain bg-gray-50"
                        />
                        <div className="absolute top-2 right-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setPersonalPhoto(null)}
                            className="bg-white/90 backdrop-blur"
                          >
                            <RefreshCw className="w-4 h-4 mr-1" />
                            {t('documents.actions.replace')}
                          </Button>
                        </div>
                      </div>
                      
                      {/* Validation removed */}
                    </div>
                  ) : (
                    <EnhancedPhotoCapture
                      onPhotoCapture={handlePersonalPhotoCapture}
                      photoType="personal"
                      applicantName={applicant ? `${applicant.firstName} ${applicant.lastName}` : undefined}
                    />
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Upload Methods Info */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Monitor className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">{t('documents.methods.computer')}</h3>
                <p className="text-sm text-gray-600">
                  {t('documents.methods.computerHint')}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Camera className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">{t('documents.methods.webcam')}</h3>
                <p className="text-sm text-gray-600">
                  {t('documents.methods.webcamHint')}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Smartphone className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">{t('documents.methods.mobile')}</h3>
                <p className="text-sm text-gray-600">
                  {t('documents.methods.mobileHint')}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Completion Status */}
          {passportPhoto && personalPhoto && (
            <Alert className="border-green-200 bg-green-50 mb-8">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800 font-medium">
                {t('documents.allUploaded')}
              </AlertDescription>
            </Alert>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => navigate(`/application/applicant/${id}`)}
              className="px-6 py-3 rounded-xl"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('common.back')}
            </Button>
            
            <div className="flex gap-3">
              <SimpleSaveButton currentStep={`applicant-${id}-documents`} />
              
              <Button
                onClick={handleContinue}
                disabled={!passportPhoto || !personalPhoto || saving}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:transform-none"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    {t('common.loading')}
                  </>
                ) : (
                  <>
                    {isGroupApplication && applicantNumber < totalApplicants ? t('documents.nextApplicant') : t('documents.continueToPayment')}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-12 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">{t('documents.security.title')}</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• {t('documents.security.ssl')}</li>
                  <li>• {t('documents.security.storage')}</li>
                  <li>• {t('documents.security.privacy')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterPro />
    </div>
  );
};

export default ApplicantDocumentsPro;
