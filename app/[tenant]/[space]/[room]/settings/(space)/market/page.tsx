"use client";
import React from "react";
import { faMegaphone } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const SpaceMarket = () => {
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faMegaphone,
        middleText: "Market",
      }}
    >
      <div style={{ padding: "48px 24px", textAlign: "center" }}>
        <div style={{ marginBottom: "16px" }}>
          <svg width="48" height="48" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" viewBox="0 0 24 24" style={{ margin: "0 auto" }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H6.48a2.25 2.25 0 01-2.25-2.25v0a2.25 2.25 0 012.25-2.25h1.77c.704 0 1.402-.03 2.09-.09m0 4.68c.016.166.024.334.024.504v0a2.25 2.25 0 01-2.25 2.25h-.204c-.966 0-1.905-.166-2.774-.484m7.314-8.378a18.4 18.4 0 00-.214-1.476 3.446 3.446 0 00-1.57-2.235L9.78 5.25A3.306 3.306 0 007.865 4.5h-.5A2.25 2.25 0 005.115 6.75v0a48.7 48.7 0 003.426 8.556m7.914-8.378a18.4 18.4 0 01.214 1.476c.132.89.19 1.794.174 2.697a18.4 18.4 0 01-.214 1.476m0 0a48.11 48.11 0 01-3.478 8.556M16.455 8.928a3.446 3.446 0 011.57 2.235l.202.98a3.306 3.306 0 01-.762 2.865l-.354.354a2.25 2.25 0 01-1.591.659h-.5" />
          </svg>
        </div>
        <h3 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "8px", color: "var(--text-primary)" }}>
          Marketing
        </h3>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.6, maxWidth: "400px", margin: "0 auto" }}>
          Email campaigns, audience outreach, and lead generation tools are coming soon.
        </p>
      </div>
    </SettingPageWrapper>
  );
};

export default SpaceMarket;
