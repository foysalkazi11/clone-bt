import { useState } from "react";
import { useSubscription } from "./SubscriptionProvider";

const PaymentModal: React.FC = () => {
  const {
    showPaymentModal,
    setShowPaymentModal,
    subscription,
    updatePaymentMethod,
  } = useSubscription();
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholderName, setCardholderName] = useState("");
  const [makeDefault, setMakeDefault] = useState(true);

  if (!showPaymentModal) return null;

  const handleSave = () => {
    const newPaymentMethod = {
      type: "VISA",
      last4: cardNumber.slice(-4),
      expires: expiryDate,
    };
    updatePaymentMethod(newPaymentMethod);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[5000]">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Update Payment Method</h2>
            <button
              onClick={() => setShowPaymentModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            Current Payment Method: {subscription.paymentMethod.type} ••••{" "}
            {subscription.paymentMethod.last4}
          </div>
        </div>

        <div className="p-6">
          <div className="mb-4 p-3 bg-primary-light-10 rounded-lg text-sm text-primary-dark-1">
            This is a visual representation. In a real implementation, this
            would be a Stripe Elements component.
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card Number
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="1234 5678 9012 3456"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVV
                </label>
                <input
                  type="text"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  placeholder="123"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cardholder Name
              </label>
              <input
                type="text"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                placeholder="Name on card"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="makeDefault"
                checked={makeDefault}
                onChange={(e) => setMakeDefault(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="makeDefault" className="text-sm text-gray-700">
                Make Default Payment Method
              </label>
            </div>
          </div>
        </div>

        <div className="p-6 border-t flex justify-end space-x-3">
          <button
            onClick={() => setShowPaymentModal(false)}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark-1"
          >
            Save Payment Method
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
