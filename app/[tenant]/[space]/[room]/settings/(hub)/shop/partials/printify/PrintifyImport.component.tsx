"use client";
import React from "react";
import styles from "../../shop.module.scss";

interface PrintifyImportProps {
  params: Params;
}

export const PrintifyImport = ({ params }: PrintifyImportProps): React.ReactElement => {
  // Track 3 — backend Printify catalog + import endpoints not yet live.
  // This component will allow browsing the Printify catalog, selecting
  // products/variants, setting retail prices, and importing as hub products.

  return (
    <div className={styles.panel}>
      <h3 className={styles.form__title}>Import from Printify</h3>
      <div className={styles.empty}>
        <p>Print-on-demand import is coming in Track 3.</p>
        <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", opacity: 0.7 }}>
          Once Track 3 is live you&apos;ll be able to browse the Printify catalog,
          choose products and variants, set your retail prices, and import them
          directly into your hub&apos;s product library.
        </p>
      </div>
    </div>
  );
};
