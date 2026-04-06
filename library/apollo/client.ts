import { ApolloLink, HttpLink, split } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";
import {
  NextSSRApolloClient,
  NextSSRInMemoryCache,
  SSRMultipartLink,
} from "@apollo/experimental-nextjs-app-support/ssr";
import cache from "@graphql/cache";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import { isAuthenticationError, isNetworkAuthenticationError, logAuthenticationError } from "utils/auth/errorDetection";
import { attemptTokenRefresh } from "utils/auth/tokenRefresh";

import { format } from "date-fns";

const headerLink = setContext((_, { headers }) => {
  // Return the headers to the context with the Authorization token
  return {
    headers: {
      ...headers,
      Authorization:
        "eyJraWQiOiJyb3BMbEh4U0RLRENocjJzU0ZOZ2FOZ1JzNUg4M0g1a0xrSThNQ2Nya1hVPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiIwNGY4NzQ1OC01MGExLTcwMWEtZTQyZS1kYWVkMDE4OGJjOTQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfR1duMndROEtLIiwiY29nbml0bzp1c2VybmFtZSI6IjA0Zjg3NDU4LTUwYTEtNzAxYS1lNDJlLWRhZWQwMTg4YmM5NCIsIm9yaWdpbl9qdGkiOiJkODNhNTRlOS1hNWIxLTQ1ZTUtYjMyZS0zM2U4OTMwOGZmMDAiLCJhdWQiOiI2OGoxOXNxYWNjbGs4czdnbnEwaXMzN2VibyIsImV2ZW50X2lkIjoiZTQ2NWU0NDctOTM1Zi00NzM5LThkYzEtYWRkMTU4ODFhNGNlIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MzI3OTY4MDcsImN1c3RvbTp1c2VySW5mbyI6IntcImJsZW5kaW5nXCI6e1widUlkXCI6XCI2NmVhM2YwZjA0NjFjMDQ4MmI5NTdlYTFcIixcInJsXCI6XCJNRU1CRVJcIixcImROXCI6XCJicmF1bi5nYWJyaWVsXCIsXCJ0SWRcIjpcIjY2ZTkxYzA0Y2U3ZjEwNzJlOTg4NGM4OVwifSxcInBvaWx5X2hlYWx0aFwiOntcInVJZFwiOlwiNjZlZjUyMDE4NDdmNDIxYmIzOGMyYWIxXCIsXCJybFwiOlwiQURNSU5cIixcImROXCI6XCJHYWJyaWVsIEJyYXVuXCIsXCJ0SWRcIjpcIjY2ZWYxNTkzZTJkYzUzNmY3M2QxMGJjMFwifX0iLCJleHAiOjE3MzMzNzM5NTUsImlhdCI6MTczMzI4NzU1NiwianRpIjoiMTA3MzI3ZDAtZDQ5NS00NmNmLWI5YjQtNmExNmE4NTlmZjE0IiwiZW1haWwiOiJicmF1bi5nYWJyaWVsQGdtYWlsLmNvbSJ9.t18CBbNwcS04Jvp6ullvL7y2XNPQY8q3cQ0UAyb5rLEJkt3RWd6-L3GInYulVVezKWEed_XedmlSzE8ijW5Kj6tCpnnc8DP2WFiIKaNkcrAN0aY2huknfEb5_4HfxtWjyrZfkkEgcbdALhUrphpwrzUr61sZZlvFdFoJ6XInNAUIv31IfIebJj4-maCGTq2-1VcWkSn0j3m2OqWl95bVHKlcHoksnzsmm0o4f3DqdGJdsgI_dZSlaEPkf9_D9_ojf42QRxT944QSFUBiay9x-IsRcSbYZ-gI7Ib74ZOro006RZsZvV6qGn5FkerzV4otEl0Gv5EAzjl7ujV3xQPSHw",
    },
  };
});

export function createApolloClient(token: string, tenant: string = "tenant") {
  // Import the token cache manager
  const { TokenCacheManager } = require("utils/auth/tokenCacheManager");
  const tokenCache = new TokenCacheManager(token);

  const authLink = setContext(async (_, { headers }) => {
    let currentToken = tokenCache.getCachedToken();
    
    // Only fetch fresh token if needed and on client-side
    if (typeof window !== 'undefined' && tokenCache.shouldRefreshToken()) {
      try {
        const { fetchAuthSession } = await import("aws-amplify/auth");
        const session = await fetchAuthSession();
        
        if (session?.tokens?.idToken) {
          const newToken = session.tokens.idToken.toString();
          tokenCache.updateToken(newToken);
          currentToken = newToken;
        }
      } catch (error) {
        // Silent fallback to cached token
      }
    }
    
    return {
      headers: {
        ...headers,
        Authorization: currentToken,
        tenant_id: tenant,
        "x-local-time": format(new Date(), "yyyy-MM-dd"),
      },
    };
  });

  // Error handling link for token expiration with retry capability
  const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
    if (graphQLErrors) {
      graphQLErrors.forEach((error) => {
        const { message, locations, path, extensions } = error;
        const errorType = extensions?.errorType || extensions?.code;
        
        // GraphQL error detected
        
        // Use comprehensive authentication error detection
        if (isAuthenticationError(error as any)) {
          logAuthenticationError(error as any, `GraphQL - ${operation.operationName || 'Unknown Operation'}`);
          
          // Attempt to refresh token before triggering logout
          if (typeof window !== 'undefined') {
            attemptTokenRefresh(
              async (newTokens) => {
                // Update operation context with new token
                const newToken = newTokens?.idToken?.toString();
                if (newToken) {
                  tokenCache.updateToken(newToken);
                  
                  operation.setContext({
                    headers: {
                      ...operation.getContext().headers,
                      Authorization: newToken,
                    },
                  });
                }
                // Retry the operation with new token
                try {
                  const result = await forward(operation);
                  return result;
                } catch (retryError) {
                  window.dispatchEvent(new CustomEvent('token-expired'));
                }
              },
              () => {
                // Only trigger logout if refresh fails
                window.dispatchEvent(new CustomEvent('token-expired'));
              }
            );
          }
        }
      });
    }

    if (networkError) {
      // Use comprehensive network authentication error detection
      if (isNetworkAuthenticationError(networkError as any)) {
        logAuthenticationError(networkError as any, `Network - ${operation.operationName || 'Unknown Operation'}`);
        
        // Attempt to refresh token before triggering logout
        if (typeof window !== 'undefined') {
          attemptTokenRefresh(
            async (newTokens) => {
              // Update operation context with new token
              const newToken = newTokens?.idToken?.toString();
              if (newToken) {
                tokenCache.updateToken(newToken);
                
                operation.setContext({
                  headers: {
                    ...operation.getContext().headers,
                    Authorization: newToken,
                  },
                });
              }
              // Retry the operation with new token
              try {
                const result = await forward(operation);
                return result;
              } catch (retryError) {
                window.dispatchEvent(new CustomEvent('token-expired'));
              }
            },
            () => {
              // Only trigger logout if refresh fails
              window.dispatchEvent(new CustomEvent('token-expired'));
            }
          );
        }
      }
    }
  });

  const config: any = {
    url: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
    region: "us-east-1",
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: process.env.NEXT_PUBLIC_APPSYNC_API_KEY || "",
      jwtToken: async () => {
        // Use token cache for AppSync subscriptions
        if (typeof window !== 'undefined') {
          try {
            // Check if we should refresh token
            if (tokenCache.shouldRefreshToken()) {
              const { fetchAuthSession } = await import("aws-amplify/auth");
              const session = await fetchAuthSession();
              
              if (session?.tokens?.idToken) {
                const newToken = session.tokens.idToken.toString();
                tokenCache.updateToken(newToken);
                console.log("🔄 AppSync Auth: Token refreshed for subscription");
                return newToken;
              }
            }
            
            // Use cached token
            const cachedToken = tokenCache.getCachedToken();
            return cachedToken || token;
          } catch (error) {
            return token;
          }
        }
        return token;
      },
    },
  };

  // Public operations (unauthenticated) use API_KEY auth, bypassing Cognito
  const PUBLIC_OPERATIONS = [
    "CreatePaymentIntent",
    "ConfirmOrderGlobal",        // shop — post-payment order confirmation (GlobalBigtopaAPIsLambda, @aws_api_key)
    "GetSpaceProducts",          // shop storefront — needs @aws_lambda added on backend (currently @aws_api_key only)
    "RecordCampaignView",        // campaign attribution — public analytics (@aws_api_key)
    "ConfirmEventAccessGlobal",
    "GetASpaceEventGlobal",
    "GetSpaceEventBySlugGlobal",
    "GetEventRegistrationsGlobal",
    "GetEventDonationsGlobal",
  ];
  const isPublicOperation = (operation: { operationName: string }): boolean =>
    PUBLIC_OPERATIONS.includes(operation.operationName);

  const publicLink = ApolloLink.from([
    errorLink,
    new HttpLink({
      uri: config.url,
      headers: { "x-api-key": config.auth.apiKey },
    }),
  ]);

  // Authenticated link chain (Cognito)
  const authenticatedLink = ApolloLink.from([
    errorLink,
    authLink,
    createAuthLink(config),
    createSubscriptionHandshakeLink(
      config,
      new HttpLink({ uri: config.url }),
    ),
  ]);

  // Route public mutations through API_KEY, everything else through Cognito
  const linkChain = split(isPublicOperation, publicLink, authenticatedLink);

  return new NextSSRApolloClient({
    cache: new NextSSRInMemoryCache(cache),
    link: ApolloLink.from([
      ...(typeof window === "undefined"
        ? [
            new SSRMultipartLink({
              stripDefer: true,
            }),
          ]
        : []),
      linkChain,
    ]),
  });
}
