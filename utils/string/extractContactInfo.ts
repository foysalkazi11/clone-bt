interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
}

/**
 * Extracts contact information (firstName, lastName, email) from various text formats
 * @param text - The input text to parse
 * @returns ContactInfo object with extracted information
 */
export function extractContactInfo(text: string): ContactInfo {
  const result: ContactInfo = {
    firstName: "",
    lastName: "",
    email: "",
  };

  if (!text || typeof text !== "string") {
    return result;
  }

  // Email regex pattern
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = text.match(emailRegex);

  if (!emails || emails.length === 0) {
    return result;
  }

  // Use the first valid email found
  result.email = emails[0];

  // Remove the email from text for name extraction
  let textWithoutEmail = text.replace(result.email, "").trim();

  // Handle special case where email is embedded in the text with underscores
  // e.g., "md_kazi_foysalkazi11@gmail.com" should extract "md kazi" as names
  if (text.includes("_") && text.includes(result.email)) {
    const beforeEmail = text.split(result.email)[0];
    const parts = beforeEmail
      .split("_")
      .filter((part) => part.length > 0 && !part.includes("@"));
    if (parts.length >= 2) {
      result.firstName = parts[0];
      result.lastName = parts[1];
      return result;
    }
  }

  // Remove common separators and clean up
  textWithoutEmail = textWithoutEmail
    .replace(/[<>]/g, "") // Remove angle brackets
    .replace(/[,;]/g, " ") // Replace commas and semicolons with spaces
    .replace(/_/g, " ") // Replace underscores with spaces
    .replace(/\./g, " ") // Replace dots with spaces
    .replace(/\s+/g, " ") // Replace multiple spaces with single space
    .trim();

  // Split by spaces and filter out empty strings and numbers
  const words = textWithoutEmail
    .split(" ")
    .filter((word) => word.length > 0 && !/^\d+$/.test(word));

  if (words.length === 0) {
    // If no words found, try to extract name from email
    const emailName = extractNameFromEmail(result.email);
    result.firstName = emailName.firstName;
    result.lastName = emailName.lastName;
    return result;
  }

  if (words.length === 1) {
    // Single word - could be first name or last name
    const word = words[0];
    if (isValidName(word)) {
      result.firstName = word;
    }
  } else if (words.length >= 2) {
    // Multiple words - first is likely firstName, last is likely lastName
    const firstName = words[0];
    const lastName = words[words.length - 1];

    if (isValidName(firstName)) {
      result.firstName = firstName;
    }
    if (isValidName(lastName) && lastName !== firstName) {
      result.lastName = lastName;
    }
  }

  // If we still don't have names, try extracting from email
  if (!result.firstName && !result.lastName) {
    const emailName = extractNameFromEmail(result.email);
    result.firstName = emailName.firstName;
    result.lastName = emailName.lastName;
  }

  return result;
}

/**
 * Checks if a word is a valid name (contains only letters, no numbers or special chars)
 */
function isValidName(word: string): boolean {
  return /^[a-zA-Z]+$/.test(word) && word.length > 1;
}

/**
 * Extracts name parts from email address
 */
function extractNameFromEmail(email: string): {
  firstName: string;
  lastName: string;
} {
  const localPart = email.split("@")[0];

  // Try to split by common patterns first (before removing numbers)
  const patterns = [
    /([a-zA-Z]+)\.([a-zA-Z]+)/, // dot separated: john.doe
    /([a-zA-Z]+)_([a-zA-Z]+)/, // underscore separated: john_doe
    /([a-zA-Z]+)([A-Z][a-zA-Z]*)/, // camelCase: johnDoe -> john, Doe
  ];

  for (const pattern of patterns) {
    const match = localPart.match(pattern);
    if (match && match[1] && match[2]) {
      return {
        firstName: match[1].toLowerCase(),
        lastName: match[2].toLowerCase(),
      };
    }
  }

  // If no pattern matches, remove numbers and special characters, keep only letters
  const cleanName = localPart.replace(/[^a-zA-Z]/g, "");

  if (cleanName.length === 0) {
    return { firstName: "", lastName: "" };
  }

  // If no pattern matches, use the whole clean name as firstName
  return {
    firstName: cleanName.toLowerCase(),
    lastName: "",
  };
}

// Test cases (you can remove these in production)
export const testCases = [
  "md kazi <foysalkazi11@gmail.com>",
  "md_kazi_foysalkazi11@gmail.com",
  "md kazi foysalkazi11@gmail.com",
  "md <foysalkazi11@gmail.com>",
  "foysalkazi11@gmail.com",
  "foysal.kazi11@gmail.com",
  "john.doe@example.com",
  "jane_smith@company.org",
  "bob123@test.net",
  "alice <alice.wonder@domain.com>",
];

// Uncomment to test
// testCases.forEach(testCase => {
//   console.log(`Input: "${testCase}"`);
//   console.log(`Output:`, extractContactInfo(testCase));
//   console.log('---');
// });
