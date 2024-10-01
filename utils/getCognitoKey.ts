function getCognitoKey(query: string) {
  if (typeof window === "undefined") return;
  const cookies = document.cookie.split("; ");
  const cookie = cookies.find((cookie) => new RegExp(query).test(cookie));
  const cookieValue = cookie?.split("=")[1];
  return cookieValue;
}

export default getCognitoKey;
