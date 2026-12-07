import React from 'react';
import { EducationalDisclaimer } from '../../../components/common/EducationalDisclaimer';

export default function ResearchDisclaimer({ variant = 'general' }) {
  return <EducationalDisclaimer variant={variant} compact />;
}
