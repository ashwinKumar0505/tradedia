import React from 'react';
import { EducationalDisclaimer } from './EducationalDisclaimer';

interface SebiEducationalAlertProps {
  compact?: boolean;
  className?: string;
}

/** Backwards-compatible alias delegating to the dark-green EducationalDisclaimer component. */
export const SebiEducationalAlert: React.FC<SebiEducationalAlertProps> = ({
  compact = false,
  className = '',
}) => <EducationalDisclaimer variant="general" compact={compact} className={className} />;
