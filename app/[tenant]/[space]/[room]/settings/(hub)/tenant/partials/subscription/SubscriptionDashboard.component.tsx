import { useSubscription } from "./SubscriptionProvider";

const SubscriptionDashboard: React.FC = () => {
  const {
    subscription,
    setShowPlanModal,
    setShowPaymentModal,
    setShowBillingModal,
    cancelSubscription,
  } = useSubscription();

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <StatusBadge status={subscription.status} />
              <span className="text-sm text-gray-600">
                Active User: 12 @ $10.00
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Estimated Bill (Usage):</span>
                <div className="font-semibold">
                  {subscription.estimatedBill}
                </div>
              </div>
              <div>
                <span className="text-gray-600">Billing Cycle:</span>
                <div className="font-semibold">{subscription.billingCycle}</div>
              </div>
              <div>
                <span className="text-gray-600">Next Payment:</span>
                <div className="font-semibold">{subscription.nextPayment}</div>
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowPlanModal(true)}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark-1 text-sm"
          >
            Change Plan
          </button>
        </div>
      </div>

      {/* Plan Usage */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-semibold mb-4">Plan Usage</h2>
        <ProgressBar
          current={subscription.usage.users.current}
          limit={subscription.usage.users.limit}
          label="Guest Users"
        />
        <ProgressBar
          current={subscription.usage.spaces.current}
          limit={subscription.usage.spaces.limit}
          label="Spaces"
        />
        <ProgressBar current={5.2} limit={20} label="Storage" />
      </div>

      {/* Payment Information */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-semibold mb-4">Payment Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2">Payment Method</h3>
            <div className="text-sm text-gray-600">
              {subscription.paymentMethod.type} ••••{" "}
              {subscription.paymentMethod.last4}
            </div>
            <div className="text-sm text-gray-600">
              Expires: {subscription.paymentMethod.expires}
            </div>
            <button
              onClick={() => setShowPaymentModal(true)}
              className="text-primary hover:text-primary text-sm mt-2"
            >
              Update Payment Method
            </button>
          </div>
          <div>
            <h3 className="font-medium mb-2">Billing Address</h3>
            <div className="text-sm text-gray-600">
              <div>{subscription.billingAddress.company}</div>
              <div>{subscription.billingAddress.address}</div>
              <div>
                {subscription.billingAddress.city},{" "}
                {subscription.billingAddress.state}{" "}
                {subscription.billingAddress.zip}
              </div>
            </div>
            <button
              onClick={() => setShowBillingModal(true)}
              className="text-primary hover:text-primary text-sm mt-2"
            >
              Update Billing Address
            </button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-lg shadow-sm border border-red-200 p-6">
        <h2 className="text-lg font-semibold text-red-600 mb-2">Danger Zone</h2>
        <p className="text-sm text-gray-600 mb-4">
          Once you cancel your subscription, you will lose access to all premium
          features.
        </p>
        <button
          onClick={cancelSubscription}
          className="border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 text-sm"
        >
          Cancel Subscription
        </button>
      </div>
    </div>
  );
};

// Components
const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <span
    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
      status === "Active"
        ? "bg-green-100 text-green-800"
        : "bg-red-100 text-red-800"
    }`}
  >
    {status}
  </span>
);

const ProgressBar: React.FC<{
  current: number;
  limit: number;
  label: string;
}> = ({ current, limit, label }) => {
  const percentage = (current / limit) * 100;
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>
          {label}: {current}/{limit}
        </span>
        <span>{Math.round(percentage)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default SubscriptionDashboard;
