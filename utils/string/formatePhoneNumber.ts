export const formatPhoneNumber = (phoneNumber: string | number): string => {
  // Convert to string and check for plus sign
  const hasPlus = String(phoneNumber).startsWith("+");

  // Remove all non-digits but keep the plus if it exists
  let cleaned = String(phoneNumber).replace(/[^\d+]/g, "");

  // Remove the plus temporarily for formatting
  if (hasPlus) {
    cleaned = cleaned.substring(1);
  }

  // Format the number
  let formatted = cleaned;
  if (cleaned.length === 10) {
    // US/CA format: XXX-XXX-XXXX
    formatted = cleaned.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
  } else if (cleaned.length === 11) {
    // With country code: X-XXX-XXX-XXXX
    formatted = cleaned.replace(/(\d{1})(\d{3})(\d{3})(\d{4})/, "$1-$2-$3-$4");
  } else if (cleaned.length === 12) {
    // International: XX-XXX-XXX-XXXX
    formatted = cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, "$1-$2-$3-$4");
  } else if (cleaned.length === 13) {
    // Extended: XXX-XXX-XXX-XXXX
    formatted = cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{4})/, "$1-$2-$3-$4");
  } else {
    // For other lengths, add dash every 3 digits
    formatted = cleaned.replace(/(\d{3})(?=\d)/g, "$1-");
  }

  // Add the plus back if it existed in the original number
  return hasPlus ? `+${formatted}` : formatted;
};
