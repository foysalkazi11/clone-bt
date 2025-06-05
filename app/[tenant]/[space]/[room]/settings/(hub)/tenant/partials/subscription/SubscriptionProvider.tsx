import React, { createContext, useContext, useState, ReactNode } from "react";

// Types
interface User {
  id: string;
  name: string;
  email: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: {
    users: number;
    spaces: number;
    storage: string;
  };
  isPopular?: boolean;
}

interface PaymentMethod {
  type: string;
  last4: string;
  expires: string;
}

interface BillingAddress {
  company: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

interface Subscription {
  status: "Active" | "Inactive" | "Cancelled";
  currentPlan: Plan;
  billingCycle: "Monthly" | "Yearly";
  nextPayment: string;
  estimatedBill: string;
  usage: {
    users: { current: number; limit: number };
    spaces: { current: number; limit: number };
    storage: { current: string; limit: string };
  };
  paymentMethod: PaymentMethod;
  billingAddress: BillingAddress;
}

interface SubscriptionContextType {
  subscription: Subscription;
  availablePlans: Plan[];
  user: User;
  selectedPlan: Plan | null;
  showPlanModal: boolean;
  showPaymentModal: boolean;
  showBillingModal: boolean;
  updateSubscription: (planId: string) => void;
  updatePaymentMethod: (method: PaymentMethod) => void;
  updateBillingAddress: (address: BillingAddress) => void;
  setSelectedPlan: (plan: Plan) => void;
  setShowPlanModal: (show: boolean) => void;
  setShowPaymentModal: (show: boolean) => void;
  setShowBillingModal: (show: boolean) => void;
  cancelSubscription: () => void;
}

// Context
const SubscriptionContext = createContext<SubscriptionContextType | undefined>(
  undefined,
);

// Mock data
const mockPlans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    features: { users: 5, spaces: 5, storage: "2GB" },
  },
  {
    id: "team",
    name: "Team",
    price: 79,
    features: { users: 20, spaces: 20, storage: "20GB" },
    isPopular: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: 199,
    features: { users: 50, spaces: 50, storage: "50GB" },
  },
];

const mockSubscription: Subscription = {
  status: "Active",
  currentPlan: mockPlans[1],
  billingCycle: "Monthly",
  nextPayment: "July 1, 2025",
  estimatedBill: "$120.00-$120",
  usage: {
    users: { current: 12, limit: 20 },
    spaces: { current: 8, limit: 20 },
    storage: { current: "5.2GB", limit: "20GB" },
  },
  paymentMethod: {
    type: "VISA",
    last4: "4242",
    expires: "12/26",
  },
  billingAddress: {
    company: "Acme Savvy Inc.",
    address: "11263 Lake Mandarin Cir E",
    city: "Jacksonville",
    state: "FL",
    zip: "32256",
  },
};

// Provider Component
const SubscriptionProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [subscription, setSubscription] =
    useState<Subscription>(mockSubscription);
  const [availablePlans] = useState<Plan[]>(mockPlans);
  const [user] = useState<User>({
    id: "1",
    name: "John Doe",
    email: "john@acmesavvy.com",
  });
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);

  const updateSubscription = (planId: string) => {
    const newPlan = availablePlans.find((plan) => plan.id === planId);
    if (newPlan) {
      setSubscription((prev) => ({
        ...prev,
        currentPlan: newPlan,
        estimatedBill: `${newPlan.price}.00-${newPlan.price}`,
      }));
      setShowPlanModal(false);
    }
  };

  const updatePaymentMethod = (method: PaymentMethod) => {
    setSubscription((prev) => ({
      ...prev,
      paymentMethod: method,
    }));
    setShowPaymentModal(false);
  };

  const updateBillingAddress = (address: BillingAddress) => {
    setSubscription((prev) => ({
      ...prev,
      billingAddress: address,
    }));
    setShowBillingModal(false);
  };

  const cancelSubscription = () => {
    setSubscription((prev) => ({
      ...prev,
      status: "Cancelled",
    }));
  };

  return (
    <SubscriptionContext.Provider
      value={{
        subscription,
        availablePlans,
        user,
        selectedPlan,
        showPlanModal,
        showPaymentModal,
        showBillingModal,
        updateSubscription,
        updatePaymentMethod,
        updateBillingAddress,
        setSelectedPlan,
        setShowPlanModal,
        setShowPaymentModal,
        setShowBillingModal,
        cancelSubscription,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};

// Hook to use context
export const useSubscription = (): SubscriptionContextType => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error(
      "useSubscription must be used within a SubscriptionProvider",
    );
  }
  return context;
};

export default SubscriptionProvider;
