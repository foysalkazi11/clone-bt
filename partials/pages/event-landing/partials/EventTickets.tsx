"use client";

import { useState } from "react";
import type { EventData, TicketSelection } from "data/events/types";
import TicketCalculator from "./TicketCalculator";
import RegistrationForm from "./RegistrationForm";
import styles from "./EventTickets.module.scss";

interface EventTicketsProps {
  event: EventData;
}

const EventTickets = ({ event }: EventTicketsProps): React.ReactElement => {
  const [step, setStep] = useState<"calculator" | "registration">("calculator");
  const [selections, setSelections] = useState<TicketSelection[]>([]);

  const handleContinue = (sel: TicketSelection[]): void => {
    setSelections(sel);
    setStep("registration");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = (): void => {
    setStep("calculator");
  };

  const handleSubmit = (data: unknown): void => {
    // Mock submission — will connect to backend later
    console.log("Registration submitted:", data);
    alert("Registration submitted successfully! (Mock — backend coming soon)");
    setStep("calculator");
  };

  return (
    <div className={styles.tickets}>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          {step === "calculator" ? "Choose Your Tickets" : "Complete Registration"}
        </h2>
        <p className="text-gray-600">
          {step === "calculator"
            ? "All tickets include meals, activities, t-shirt, and photo book"
            : "Fill in details for each attendee"}
        </p>
      </div>

      {step === "calculator" ? (
        <>
          <TicketCalculator
            tiers={event.ticketTiers}
            onContinue={handleContinue}
          />

          {/* Ticket Feature Cards */}
          <div className={styles.tickets__cardsGrid}>
            {event.ticketTiers.map((tier) => (
              <div
                key={tier.id}
                className={`${styles.tickets__card} ${tier.popular ? styles["tickets__card--popular"] : ""}`}
              >
                {tier.popular && (
                  <div className={styles.tickets__popularBadge}>MOST POPULAR</div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{tier.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{tier.description}</p>
                <div className={styles.tickets__cardPrice}>${tier.price}</div>
                <div className="text-gray-500 text-sm mb-4">per person</div>
                <ul className="space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Family Package Example */}
          <div className={styles.tickets__familyExample}>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Family Package Example</h3>
            <p className="text-gray-700 mb-4">
              Register your whole household in one transaction!
            </p>
            <div className={styles.tickets__familyCalc}>
              <h4 className="font-semibold text-gray-900 mb-4">Sample Family of 5:</h4>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-700">
                  <span>2 Adults @ $100 each</span>
                  <span className="font-semibold">$200</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>2 Youth @ $50 each</span>
                  <span className="font-semibold">$100</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>1 Child @ $25</span>
                  <span className="font-semibold">$25</span>
                </div>
                <div className="border-t-2 border-gray-300 pt-3">
                  <div className="flex justify-between text-xl font-bold text-green-700">
                    <span>Total</span>
                    <span>$325</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic">
                All 5 family members get full access to all activities, meals, and swag!
              </p>
            </div>
          </div>
        </>
      ) : (
        <RegistrationForm
          selections={selections}
          relationshipOptions={event.relationshipOptions}
          tshirtSizes={event.tshirtSizes}
          onBack={handleBack}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default EventTickets;
