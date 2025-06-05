import { Plan, useSubscription } from "./SubscriptionProvider";

const PlanModal: React.FC = () => {
  const {
    showPlanModal,
    setShowPlanModal,
    availablePlans,
    subscription,
    updateSubscription,
  } = useSubscription();

  if (!showPlanModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[5000]">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Change Subscription Plan</h2>
            <button
              onClick={() => setShowPlanModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            Current Plan: {subscription.currentPlan.name}
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {availablePlans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                isCurrent={plan.id === subscription.currentPlan.id}
                onSelect={() => updateSubscription(plan.id)}
              />
            ))}
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Plan Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Feature</th>
                    <th className="text-center py-2">Free</th>
                    <th className="text-center py-2">Team</th>
                    <th className="text-center py-2">Pro</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2">Users</td>
                    <td className="text-center py-2">5</td>
                    <td className="text-center py-2">20</td>
                    <td className="text-center py-2">50</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2">Spaces</td>
                    <td className="text-center py-2">5</td>
                    <td className="text-center py-2">20</td>
                    <td className="text-center py-2">50</td>
                  </tr>
                  <tr>
                    <td className="py-2">Storage</td>
                    <td className="text-center py-2">2GB</td>
                    <td className="text-center py-2">20GB</td>
                    <td className="text-center py-2">50GB</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="p-6 border-t flex justify-end space-x-3">
          <button
            onClick={() => setShowPlanModal(false)}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const PlanCard: React.FC<{
  plan: Plan;
  isCurrent?: boolean;
  onSelect: () => void;
}> = ({ plan, isCurrent = false, onSelect }) => (
  <div
    className={`border rounded-lg p-6 ${
      plan.isPopular ? "border-primary relative" : "border-gray-200"
    } ${isCurrent ? "bg-primary-light-10 border-primary" : "bg-white"}`}
  >
    {plan.isPopular && (
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
        <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
          Current Plan
        </span>
      </div>
    )}
    <div className="text-center">
      <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
      <div className="mt-2">
        <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
        {plan.price > 0 && <span className="text-gray-500">/month</span>}
      </div>
      <div className="mt-4 space-y-2 text-sm text-gray-600">
        <div>Users: {plan.features.users}</div>
        <div>Spaces: {plan.features.spaces}</div>
        <div>Storage: {plan.features.storage}</div>
      </div>
      <button
        onClick={onSelect}
        className={`mt-4 w-full px-4 py-2 rounded-lg font-medium ${
          isCurrent
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-primary text-white hover:bg-primary-dark-1"
        }`}
        disabled={isCurrent}
      >
        {isCurrent ? "Current Plan" : "Select Plan"}
      </button>
    </div>
  </div>
);

export default PlanModal;
