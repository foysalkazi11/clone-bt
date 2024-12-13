/**
 * We are using fetch because we it would be on top of Apollo Provider, So we wont be able to use Apollo Client hooks
 */
import { useCallback } from "react";

const API_URL = "https://srcblending-production.up.railway.app/graphql";

const useAuth = () => {
  /**
   * To get user information from mongoDB database
   * THIS METHOD IS GETTING INVOKED TWICE. NEED TO FIX IT
   */
  const getUser = useCallback(async (user: any) => {
    try {
      // Extracting required data from session
      if (!user) return;
      let email, provider;
      if (user?.attributes?.email) {
        email = user?.attributes?.email;
        provider = "email";
      } else {
        email = user?.signInUserSession?.idToken?.payload?.email;
        provider = user?.signInUserSession?.idToken?.payload?.identities?.[0]?.providerName?.toLowerCase();
      }

      // Fetching the info from the database
      if (email && provider) {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            query: GET_USER,
            variables: {
              data: { email: email || user?.signInUserSession, provider },
            },
          }),
        })
          .then((res) => res.json())
          .catch((err) => {
            throw new Error(err);
          });

        const profile = response?.data?.createNewUser;
        return profile;
      } else {
        throw new Error("Email or provider not found");
      }
    } catch (err: any) {
      throw new Error(err);
    }
  }, []);

  return getUser;
};

export default useAuth;

const GET_USER = `
mutation GetUser($data: NewUserInput!) {
  createNewUser(data: $data) {
    _id
    displayName
    email
    image
    isCreated
    compareLength
    wikiCompareCount
  }
}
`;

const userData = {
  data: {
    // Provide values for the NewUserInput fields
    // For example:
    // displayName: "John Doe",
    // email: "john.doe@example.com",
    // image: "https://example.com/john-doe-image.jpg",
    // ...
  },
};
