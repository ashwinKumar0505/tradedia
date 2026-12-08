import React from 'react';
import { ArrowLeft, Lock, RefreshCw, ShieldAlert } from 'lucide-react';
import { BrandLogo } from '../../../components/BrandLogo';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { useTrading } from '../../../context/TradingContext';
import { navigate } from '../../../lib/navigation';
import type { AdminAccessStatus } from '../hooks/useAdminSession';

interface AdminAccessGateProps {
  status: Exclude<AdminAccessStatus, 'authorized'>;
  errorMessage: string | null;
  onRetry: () => void;
}

export const AdminAccessGate: React.FC<AdminAccessGateProps> = ({
  status,
  errorMessage,
  onRetry,
}) => {
  const { openAuthModal } = useTrading();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="mx-auto h-8 w-8 rounded-full border-2 border-[#00B386] border-t-transparent animate-spin" />
          <p className="text-sm font-medium text-[#5B7066] dark:text-[#9AB0A5]">
            Verifying administrator credentials…
          </p>
        </div>
      </div>
    );
  }

  const isUnauth = status === 'unauthenticated';
  const isForbidden = status === 'forbidden';
  const Icon = isUnauth ? Lock : ShieldAlert;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="mb-6">
        <BrandLogo onClick={() => navigate('/')} />
      </div>
      <Card className="w-full max-w-md p-6 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-[#00B386] dark:text-[#00D09C]">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-lg font-extrabold text-[#15241D] dark:text-white">
            {isUnauth
              ? 'Administrator Sign-In Required'
              : isForbidden
                ? 'Access Denied'
                : 'Verification Unavailable'}
          </h1>
          <p className="text-sm text-[#5B7066] dark:text-[#9AB0A5]">
            {isUnauth
              ? 'Sign in with an authorized Tradedia administrator Firebase account to access this workspace.'
              : isForbidden
                ? 'Your account does not have administrator permissions for the Tradedia Admin Panel.'
                : errorMessage || 'Unable to verify administrator session right now.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
          {isUnauth && (
            <Button
              type="button"
              onClick={() => openAuthModal('signin')}
              className="w-full sm:w-auto cursor-pointer"
            >
              Sign In
            </Button>
          )}
          {!isUnauth && (
            <Button
              type="button"
              variant="outline"
              onClick={onRetry}
              className="w-full sm:w-auto cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Retry Check</span>
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/')}
            className="w-full sm:w-auto cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Tradedia</span>
          </Button>
        </div>
      </Card>
    </div>
  );
};
