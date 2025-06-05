import React from "react";
import BillingAddressModal from "./BillingAddressModal.compoent";
import PaymentModal from "./PaymentModal.component";
import PlanModal from "./PlanModal.component";
import SubscriptionDashboard from "./SubscriptionDashboard.component";
import SubscriptionProvider from "./SubscriptionProvider";

const Subscription: React.FC = () => {
  return (
    <SubscriptionProvider>
      <div className="min-h-screen ">
        <SubscriptionDashboard />
        <PlanModal />
        <PaymentModal />
        <BillingAddressModal />
      </div>
    </SubscriptionProvider>
  );
};

export default Subscription;
