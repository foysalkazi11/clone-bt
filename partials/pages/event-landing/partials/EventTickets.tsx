"use client";

import { useRef, useState } from "react";
import type { EventData, TicketSelection, FormField } from "data/events/types";
import { DEFAULT_FORM_FIELDS } from "data/events/types";
import TicketCalculator from "./TicketCalculator";
import RegistrationForm from "./RegistrationForm";
import EventCheckout from "@atomic/organism/EventCheckout/EventCheckout.component";
import styles from "./EventTickets.module.scss";

interface RegistrationData {
  payer: { firstName: string; lastName: string; email: string; phone: string };
  attendees: Array<Record<string, string>>;
}

interface EventTicketsProps {
  event: EventData;
  onPaymentSuccess?: () => void;
}

const EventTickets = ({ event, onPaymentSuccess }: EventTicketsProps): React.ReactElement => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<"calculator" | "registration">("calculator");
  const [selections, setSelections] = useState<TicketSelection[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [payerData, setPayerData] = useState<RegistrationData | null>(null);

  const totalAmount = selections.reduce(
    (sum, sel) => sum + sel.quantity * sel.price,
    0,
  );

  const handleContinue = (sel: TicketSelection[]): void => {
    setSelections(sel);
    setStep("registration");
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBack = (): void => {
    setStep("calculator");
  };

  const handleSubmit = (data: RegistrationData): void => {
    setPayerData(data);

    // Rebuild selections from actual attendees (user may have added/removed rows)
    const tierPriceMap = new Map(
      event.ticketTiers.map((t) => [t.name, { id: t.id, price: t.price }]),
    );
    const counts = new Map<string, number>();
    for (const att of data.attendees) {
      counts.set(att.type, (counts.get(att.type) || 0) + 1);
    }
    const actualSelections: TicketSelection[] = [];
    for (const [tierName, quantity] of counts) {
      const tier = tierPriceMap.get(tierName);
      if (tier) {
        actualSelections.push({
          tierId: tier.id,
          tierName,
          quantity,
          price: tier.price,
        });
      }
    }
    setSelections(actualSelections);
    setShowCheckout(true);
  };

  return (
    <div ref={containerRef} className={styles.tickets}>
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

          {/* Family Package Example — derived from actual ticket tiers */}
          {(() => {
            const tiers = event.ticketTiers;
            const findTier = (name: string) => tiers.find((t) => t.name.toLowerCase() === name.toLowerCase());
            const adultTier = findTier("Adult");
            const youthTier = findTier("Youth");
            const childTier = findTier("Child");
            if (!adultTier || !youthTier || !childTier) return null;

            const lines = [
              { qty: 2, label: `Adults @ $${adultTier.price} each`, total: 2 * adultTier.price },
              { qty: 2, label: `Youth @ $${youthTier.price} each`, total: 2 * youthTier.price },
              { qty: 1, label: `Child @ $${childTier.price}`, total: childTier.price },
            ];
            const familyTotal = lines.reduce((sum, l) => sum + l.total, 0);
            const headCount = lines.reduce((sum, l) => sum + l.qty, 0);

            return (
              <div className={styles.tickets__familyExample}>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Family Package Example</h3>
                <p className="text-gray-700 mb-4">
                  Register your whole household in one transaction!
                </p>
                <div className={styles.tickets__familyCalc}>
                  <h4 className="font-semibold text-gray-900 mb-4">Sample Family of {headCount}:</h4>
                  <div className="space-y-2 mb-4">
                    {lines.map((line) => (
                      <div key={line.label} className="flex justify-between text-gray-700">
                        <span>{line.qty} {line.label}</span>
                        <span className="font-semibold">${line.total}</span>
                      </div>
                    ))}
                    <div className="border-t-2 border-gray-300 pt-3">
                      <div className="flex justify-between text-xl font-bold text-green-700">
                        <span>Total</span>
                        <span>${familyTotal}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 italic">
                    All {headCount} family members get full access to all activities, meals, and swag!
                  </p>
                </div>
              </div>
            );
          })()}
        </>
      ) : (
        <RegistrationForm
          selections={selections}
          formFields={event.formFields ?? DEFAULT_FORM_FIELDS}
          onBack={handleBack}
          onSubmit={handleSubmit}
        />
      )}

      <EventCheckout
        isOpen={showCheckout}
        spaceEventId={event.id}
        tenantId={event.tenantId}
        type="ticket"
        selections={selections}
        totalAmount={totalAmount}
        payerName={
          payerData
            ? `${payerData.payer.firstName} ${payerData.payer.lastName}`
            : undefined
        }
        payerEmail={payerData?.payer.email}
        attendees={payerData?.attendees.map((a) => ({
          firstName: a.firstName,
          lastName: a.lastName,
          type: a.type,
          city: a.city,
          relationship: a.relationship,
          tshirtSize: a.tshirtSize,
        }))}
        onClose={() => setShowCheckout(false)}
        onSuccess={() => {
          setShowCheckout(false);
          setStep("calculator");
          setSelections([]);
          onPaymentSuccess?.();
        }}
      />
    </div>
  );
};

export default EventTickets;
