import { createContext, useContext, type ReactNode } from 'react';
import type { PaymentRequestRecord } from '../services/paymentRequestService';
import type {
  FreemiumPlanId,
  ResolvedSubscription,
} from '../services/subscriptionService';

export interface ProAccessContextValue {
  isPro: boolean;
  plan: FreemiumPlanId;
  daysRemaining: number;
  isTrial: boolean;
  isFounder: boolean;
  isLoading: boolean;
  subscription: ResolvedSubscription | null;
  latestPaymentRequest: PaymentRequestRecord | null;
  userUsername?: string;
  openUpgradeModal: (featureName?: string) => void;
  notifyPaymentRequestSubmitted: (record: PaymentRequestRecord) => void;
}

const DEFAULT_PRO_ACCESS: ProAccessContextValue = {
  isPro: false,
  plan: 'free',
  daysRemaining: 0,
  isTrial: false,
  isFounder: false,
  isLoading: false,
  subscription: null,
  latestPaymentRequest: null,
  userUsername: undefined,
  openUpgradeModal: () => {},
  notifyPaymentRequestSubmitted: () => {},
};

const ProAccessContext = createContext<ProAccessContextValue>(DEFAULT_PRO_ACCESS);

export function ProAccessProvider({
  value,
  children,
}: {
  value: ProAccessContextValue;
  children: ReactNode;
}) {
  return (
    <ProAccessContext.Provider value={value}>
      {children}
    </ProAccessContext.Provider>
  );
}

export function useProAccess(): ProAccessContextValue {
  return useContext(ProAccessContext);
}
