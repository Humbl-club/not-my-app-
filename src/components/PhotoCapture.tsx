import React from 'react';
import { EnhancedPhotoCapture } from '@/components/EnhancedPhotoCapture';

interface PhotoCaptureProps {
  onPhotoCapture: (photoData: string, analysisScore?: number) => void;
  fieldName: string;
  title?: string;
}

export const PhotoCapture: React.FC<PhotoCaptureProps> = ({ onPhotoCapture, fieldName }) => {
  // Legacy wrapper around the simplified EnhancedPhotoCapture.
  return (
    <EnhancedPhotoCapture
      onPhotoCapture={(photo) => onPhotoCapture(photo, 100)}
      fieldName={fieldName}
      documentType="personal"
    />
  );
};
