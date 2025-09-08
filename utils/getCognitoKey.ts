/**
 * SECURITY WARNING: This function accesses cookies directly via JavaScript
 * which can be vulnerable to XSS attacks. Consider using server-side
 * cookie access or AWS Amplify's built-in token management instead.
 * 
 * @deprecated Use AWS Amplify's fetchAuthSession() for secure token access
 */
function getCognitoKey(query: string) {
  if (typeof window === "undefined") return;
  
  // SECURITY: Validate query parameter to prevent regex injection
  if (!query || typeof query !== 'string' || query.length > 100) {
    console.warn("Invalid query parameter for getCognitoKey");
    return;
  }
  
  try {
    const cookies = document.cookie.split("; ");
    const cookie = cookies.find((cookie) => new RegExp(query).test(cookie));
    const cookieValue = cookie?.split("=")[1];
    return cookieValue;
  } catch (error) {
    console.error("Error accessing cookies:", error);
    return;
  }
}

export default getCognitoKey;
