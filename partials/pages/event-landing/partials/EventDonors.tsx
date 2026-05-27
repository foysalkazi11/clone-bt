"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_EVENT_DONATIONS_GLOBAL } from "@graphql/event.graphql";
import { format, parseISO } from "date-fns";
import type { EventData, AccessLevel, Donor, DonationTier } from "data/events/types";
import AccessCodeGate from "./AccessCodeGate";
import DonationForm from "./DonationForm";
import styles from "./EventDonors.module.scss";

/** Format ISO date string to readable format, pass through already-formatted dates */
function formatDate(dateStr?: string): string | undefined {
  if (!dateStr) return undefined;
  try {
    // If it looks like ISO format, parse and format it
    if (dateStr.includes("T") || dateStr.match(/^\d{4}-\d{2}-\d{2}/)) {
      return format(parseISO(dateStr), "MMM d, yyyy");
    }
    return dateStr;
  } catch {
    return dateStr;
  }
}

interface EventDonorsProps {
  event: EventData;
  accessLevel: AccessLevel;
  hasCodeAccess: boolean;
  onVerifyCode: (code: string) => boolean;
  showAmounts: boolean;
  onPaymentSuccess?: () => void;
  /** Reports computed donor count and total to parent for stats bar / tab counts */
  onDataReady?: (donorCount: number, totalDonations: number) => void;
}

interface TieredGroup {
  tier: DonationTier;
  donors: Donor[];
}

const EventDonors = ({ event, accessLevel, hasCodeAccess, onVerifyCode, showAmounts, onPaymentSuccess, onDataReady }: EventDonorsProps): React.ReactElement => {
  // Fetch live donor data from backend (Global = API_KEY auth, works on public pages)
  const { data: liveData, refetch: refetchDonations } = useQuery(GET_EVENT_DONATIONS_GLOBAL, {
    variables: { eventId: event.id },
    fetchPolicy: "cache-and-network",
  });

  // Also fetch from Stripe REST API as fallback (same pattern as EventAttendees)
  const [stripeDonors, setStripeDonors] = useState<Donor[]>([]);
  const [stripeFetchKey, setStripeFetchKey] = useState(0);

  useEffect(() => {
    if (!event.id) return;
    fetch(`/api/stripe/event-registrations?eventId=${encodeURIComponent(event.id)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.donors?.length) {
          setStripeDonors(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data.donors.map((d: any) => ({
              id: d.id || d.paymentIntentId || String(Math.random()),
              name: d.name || "Anonymous",
              amount: d.amount ?? 0,
              message: d.message || undefined,
              date: formatDate(d.date),
            })),
          );
        }
      })
      .catch(() => {
        // REST fetch failed — GQL/seed data will be used instead
      });
  }, [event.id, stripeFetchKey]);

  // Wrap onPaymentSuccess to also refetch both data sources
  const handlePaymentSuccess = (): void => {
    refetchDonations();
    setStripeFetchKey((k) => k + 1);
    onPaymentSuccess?.();
  };

  // Priority: GQL Global > Stripe REST > seed data
  const donors = useMemo((): Donor[] => {
    const donations = liveData?.getEventDonationsGlobal;
    if (donations && donations.length > 0) {
      return donations.map((d: Record<string, string | number>) => ({
        id: String(d._id),
        name: String(d.name),
        amount: Number(d.amount) || 0,
        message: d.message ? String(d.message) : undefined,
        date: formatDate(d.date ? String(d.date) : undefined),
      }));
    }
    if (stripeDonors.length > 0) {
      return stripeDonors;
    }
    return event.donors;
  }, [liveData, stripeDonors, event.donors]);

  const sortedDonors = useMemo(
    () => [...donors].sort((a, b) => b.amount - a.amount),
    [donors]
  );

  const totalDonated = useMemo(
    () => sortedDonors.reduce((sum, d) => sum + d.amount, 0),
    [sortedDonors]
  );

  // Report donor count and total to parent for stats bar / tab counts
  useEffect(() => {
    onDataReady?.(sortedDonors.length, totalDonated);
  }, [sortedDonors.length, totalDonated, onDataReady]);

  // Group donors into tiers (sorted by minAmount descending)
  const tieredGroups = useMemo((): TieredGroup[] => {
    const tiers = event.donationTiers;
    if (!tiers || tiers.length === 0) return [];

    const sorted = [...tiers].sort((a, b) => b.minAmount - a.minAmount);
    const groups: TieredGroup[] = sorted.map((tier) => ({ tier, donors: [] }));
    const ungrouped: Donor[] = [];

    for (const donor of sortedDonors) {
      let placed = false;
      for (const group of groups) {
        if (donor.amount >= group.tier.minAmount) {
          group.donors.push(donor);
          placed = true;
          break;
        }
      }
      if (!placed) ungrouped.push(donor);
    }

    // If there are donors below all tiers, add them as "Other Supporters"
    if (ungrouped.length > 0) {
      groups.push({
        tier: { id: "other", name: "Other Supporters", emoji: "🙏", minAmount: 0, color: "#f9fafb", description: "" },
        donors: ungrouped,
      });
    }

    return groups.filter((g) => g.donors.length > 0);
  }, [sortedDonors, event.donationTiers]);

  const hasTiers = tieredGroups.length > 0;

  const [showDonateForm, setShowDonateForm] = useState(false);

  // Gate: if access requires a code and user hasn't entered it, show the gate
  const isGated = accessLevel === "code" && !hasCodeAccess;

  if (isGated) {
    return (
      <AccessCodeGate
        onVerify={onVerifyCode}
        eventName={event.name}
        tabLabel="donors"
      />
    );
  }

  if (showDonateForm) {
    return (
      <DonationForm
        eventId={event.id}
        eventName={event.name}
        tenantId={event.tenantId}
        onBack={() => setShowDonateForm(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />
    );
  }

  return (
    <div className={styles.donors}>
      {/* Header with Total Raised */}
      <div className={styles.donors__header}>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Generous Donors</h2>
          <p className="text-gray-600">
            {sortedDonors.length} donors have contributed
          </p>
        </div>
        <div className={styles.donors__totalCard}>
          <div className={styles.donors__totalLabel}>Total Raised</div>
          <div className={styles.donors__totalValue}>${totalDonated.toLocaleString()}</div>
        </div>
      </div>

      {/* Green Banner with Donate Button */}
      <div className={styles.donors__banner}>
        <div className={styles.donors__bannerIcon}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <div className={styles.donors__bannerContent}>
          <h3 className={styles.donors__bannerTitle}>Thank You to Our Supporters!</h3>
          <p className={styles.donors__bannerText}>
            Your generosity helps make this reunion possible
          </p>
        </div>
        <button type="button" className={styles.donors__bannerBtn} onClick={() => setShowDonateForm(true)}>Donate</button>
      </div>

      {/* Tiered Donor Display */}
      {hasTiers ? (
        <div className={styles.donors__tiered}>
          {tieredGroups.map((group) => {
            const isTopTier = group.tier.minAmount >= 250;
            return (
              <div key={group.tier.id} className={styles.donors__tierSection}>
                <div className={styles.donors__tierHeader}>
                  <span className={styles.donors__tierEmoji}>{group.tier.emoji}</span>
                  <span className={styles.donors__tierName}>{group.tier.name}</span>
                  {group.tier.minAmount > 0 && (
                    <span className={styles.donors__tierMin}>(${group.tier.minAmount}+)</span>
                  )}
                </div>
                {group.tier.description && (
                  <p className={styles.donors__tierDesc}>{group.tier.description}</p>
                )}

                {isTopTier ? (
                  /* Featured cards for top tier */
                  <div className={styles.donors__grid}>
                    {group.donors.map((donor) => (
                      <div
                        key={donor.id}
                        className={styles.donors__card}
                        style={{ borderColor: group.tier.color, backgroundColor: group.tier.color }}
                      >
                        <div className={styles.donors__cardTop}>
                          <div className={styles.donors__cardInfo}>
                            <div className={styles.donors__cardName}>{donor.name}</div>
                            {donor.date && <div className={styles.donors__cardDate}>{donor.date}</div>}
                          </div>
                          {showAmounts && (
                            <div className={styles.donors__cardAmount}>${donor.amount.toLocaleString()}</div>
                          )}
                        </div>
                        {donor.message && (
                          <div className={styles.donors__cardMessage}>
                            &ldquo;{donor.message}&rdquo;
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : group.tier.minAmount >= 100 ? (
                  /* Medium cards for mid tiers */
                  <div className={styles.donors__gridCompact}>
                    {group.donors.map((donor) => (
                      <div
                        key={donor.id}
                        className={styles.donors__cardCompact}
                        style={{ backgroundColor: group.tier.color }}
                      >
                        <div className={styles.donors__cardName}>{donor.name}</div>
                        {showAmounts && (
                          <div className={styles.donors__cardAmountSmall}>
                            ${donor.amount.toLocaleString()}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Simple list for lower tiers */
                  <div className={styles.donors__listSimple}>
                    {group.donors.map((donor) => (
                      <div key={donor.id} className={styles.donors__listItem}>
                        <span className={styles.donors__listName}>{donor.name}</span>
                        {showAmounts && (
                          <span className={styles.donors__listAmount}>
                            ${donor.amount.toLocaleString()}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Flat grid fallback when no tiers configured */
        <div className={styles.donors__grid}>
          {sortedDonors.map((donor, i) => (
            <div key={donor.id} className={styles.donors__card}>
              <div className={styles.donors__cardTop}>
                <div className={styles.donors__cardAvatar}>
                  {i < 3 ? (
                    <span className={styles.donors__cardMedal}>
                      {["🥇", "🥈", "🥉"][i]}
                    </span>
                  ) : (
                    <span className={styles.donors__cardInitial}>
                      {donor.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className={styles.donors__cardInfo}>
                  <div className={styles.donors__cardName}>{donor.name}</div>
                  <div className={styles.donors__cardDate}>{donor.date}</div>
                </div>
                {showAmounts && (
                  <div className={styles.donors__cardAmount}>${donor.amount.toLocaleString()}</div>
                )}
              </div>
              {donor.message && (
                <div className={styles.donors__cardMessage}>
                  &ldquo;{donor.message}&rdquo;
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Green CTA Footer */}
      <div className={styles.donors__cta}>
        <h3 className={styles.donors__ctaTitle}>Join Our Supporters!</h3>
        <p className={styles.donors__ctaText}>
          Your donation helps cover venue costs, activities, and keeps our family connected for years to come.
        </p>
        <button type="button" className={styles.donors__ctaBtn} onClick={() => setShowDonateForm(true)}>
          Make a Donation
        </button>
      </div>
    </div>
  );
};

export default EventDonors;
