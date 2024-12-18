// OTPInput.tsx
import React, { useState, useRef, useCallback } from "react";
import styles from "./Otp.module.scss";

interface OTPInputProps {
  length?: number;
  onComplete: (code: string) => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ length = 6, onComplete }) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>(
    new Array(length).fill(null),
  );

  const handleChange = useCallback(
    (index: number, value: string) => {
      // Only allow numeric input
      if (!/^\d*$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Move to next input if current is filled
      if (value && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }

      // Check if OTP is complete
      if (newOtp.every((digit) => digit !== "")) {
        onComplete(newOtp.join(""));
      }
    },
    [otp, length, onComplete],
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      // Allow backspace to clear current input and move to previous
      if (e.key === "Backspace" && !otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    },
    [otp],
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLDivElement>) => {
      e.preventDefault();
      const pastedText = e.clipboardData.getData("text").slice(0, length);
      const digits = pastedText.replace(/\D/g, "");

      const newOtp = new Array(length).fill("");
      digits.split("").forEach((digit, index) => {
        if (index < length) {
          newOtp[index] = digit;
        }
      });

      setOtp(newOtp);

      // Focus on the last input after paste
      if (digits.length > 0) {
        inputRefs.current[Math.min(digits.length - 1, length - 1)]?.focus();
      }

      // Check if OTP is complete
      if (newOtp.every((digit) => digit !== "")) {
        onComplete(newOtp.join(""));
      }
    },
    [length, onComplete],
  );

  return (
    <div className={styles.otpContainer} onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          //@ts-ignore
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className={styles.otpInput}
          inputMode="numeric"
          pattern="\d*"
          autoComplete="off"
          placeholder="-"
        />
      ))}
    </div>
  );
};

export default OTPInput;
