"use client";
import { Amplify } from "aws-amplify";
import { signIn } from "aws-amplify/auth";
import { signOut as awsSignOut } from "aws-amplify/auth";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import AmplifyConfig from "configs/aws";
import notification from "library/notification";
import { ITenantUser } from "utils/server/getUser";
import { DEFAULT_USER } from "data/users";
import { useParams, useRouter } from "next/navigation";
import useActivitiyStatus from "hooks/api/useActivitiyStatus";
import { useTokenExpirationMonitor } from "hooks/api/useTokenExpirationMonitor";
import { v4 as uuidv4 } from "uuid";
import { useQuery } from "@apollo/client";
import { GET_SOUND_SETTINGS } from "@graphql/user.graphql";
import { UserProfileQuery } from "@type/graphql";

type TProvider = "Amazon" | "Google" | "Facebook" | "Apple" | "Cognito";
Amplify.configure(AmplifyConfig, { ssr: true });

const defaultSoundControlSettings = {
  soundControlSettings: {
    direct_message: {
      sound: {
        url: "default_sound.mp3",
      },
      isTurnedOn: true,
      soundPercentage: 100,
    },
    direct_meet: {
      sound: {
        url: "default_sound.mp3",
      },
      isTurnedOn: true,
      soundPercentage: 100,
    },
    meet_now: {
      sound: {
        url: "default_sound.mp3",
      },
      isTurnedOn: true,
      soundPercentage: 100,
    },
    meetings: {
      sound: {
        url: "default_sound.mp3",
      },
      isTurnedOn: true,
      soundPercentage: 100,
    },
  },
};

interface IAuthContext {
  user: typeof DEFAULT_USER;
  sound: UserProfileQuery["getControlSetting"]["soundControlSettings"];
  isQuietHours: boolean;
  signIn: (
    email: string,
    password: string,
    onSuccess?: ((user: ITenantUser) => void) | null,
    onError?: ((error: ITenantUser) => void) | null,
  ) => void;
  oAuthSignIn: (
    provider: TProvider,
    onSuccess?: (user: ITenantUser) => void,
    onError?: (error: ITenantUser) => void,
  ) => void;
  signOut: (redirect?: string) => void;
}

const AuthContext = createContext<IAuthContext>({
  user: DEFAULT_USER,
  //@ts-ignore
  sound: defaultSoundControlSettings,
  isQuietHours: false,
  signIn: () => {},
  oAuthSignIn: () => {},
  signOut: () => {},
});

interface AuthProviderProps {
  user: ITenantUser;
  children: React.ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = (props) => {
  const { user, children } = props;
  const [profile, setProfile] = useState(user);
  const [isQuietHours, setIsQuietHours] = useState(false);

  const { tenant } = useParams<Params>();
  const router = useRouter();

  const [deviceId, setDeviceId] = useState<string>("");
  const broadcastChannel = useRef<BroadcastChannel | null>(null);

  const { data } = useQuery(GET_SOUND_SETTINGS, {
    onCompleted(data) {
      const quietHours = data.getControlSetting.quietHours;
      const isQuiet = isQuietTime(quietHours?.from!, quietHours?.to!);
      setIsQuietHours(isQuiet);
    },
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const getDeviceId = (): string => {
      let deviceId = localStorage.getItem("appDeviceId");
      if (!deviceId) {
        deviceId = uuidv4();
        localStorage.setItem("appDeviceId", deviceId);
      }
      return deviceId;
    };

    setDeviceId(getDeviceId());

    // BroadcastChannel for communication between tabs
    broadcastChannel.current = new BroadcastChannel("auth-channel");

    // Listen for messages from other tabs
    broadcastChannel.current.onmessage = (event) => {
      if (event.data.type === "logout") {
        handleLogoutFromOtherTab(event.data.redirectUrl);
      }
    };

    // Listen for token expiration events from Apollo client
    const handleTokenExpired = () => {
      console.log("🔒 Token expired event received, performing automatic logout");
      handleLogout();
      const loginUrl = `/${tenant}/login`;
      router.replace(loginUrl);
    };

    window.addEventListener('token-expired', handleTokenExpired);

    return () => {
      // Clean up the BroadcastChannel on component unmount
      broadcastChannel.current?.close();
      window.removeEventListener('token-expired', handleTokenExpired);
    };
  }, [tenant, router]);

  const socket = useActivitiyStatus(tenant, deviceId, profile);

  const handleLogout = async () => {
    try {
      socket?.close();
      await awsSignOut();
      setProfile(DEFAULT_USER);

      // Clear any auth-related data from localStorage/sessionStorage
      localStorage.removeItem("authToken");
      // Add any other auth-related cleanup here
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const handleLogoutFromOtherTab = async (redirectUrl?: string) => {
    await handleLogout();

    // Redirect to login page or specified URL
    const loginUrl = redirectUrl || `/${tenant}/login`;
    router.replace(loginUrl);
  };

  const handleSignIn = async (
    email: string,
    password: string,
    onSuccess?: ((user: ITenantUser) => void) | null,
    onError?: ((error: ITenantUser) => void) | null,
  ) => {
    try {
      await signIn({ username: email, password });
      if (onSuccess) await onSuccess(user);
    } catch (error: any) {
      notification("error", error?.message);
      if (onError) onError(error);
    }
  };

  const signOut = async (redirect?: string) => {
    try {
      // First, notify other tabs about the logout
      const logoutMessage = {
        type: "logout",
        redirectUrl: `/${tenant}/login`,
        timestamp: Date.now(),
      };

      broadcastChannel.current?.postMessage(logoutMessage);

      // Then perform logout for current tab
      await handleLogout();

      // Redirect current tab
      const redirectUrl = redirect || `/${tenant}/login`;
      window.location.replace(redirectUrl);
    } catch (error) {
      console.error("Error during sign out:", error);
    }
  };

  // Monitor token expiration and handle automatic logout/refresh
  // Only run if user is authenticated
  const isUserAuthenticated = Boolean(profile && profile.id);

  // Enable/disable user activity tracking based on authentication status
  useEffect(() => {
    const enableActivityTracking = async () => {
      const { userActivityTracker } = await import('utils/auth/userActivityTracker');
      
      if (isUserAuthenticated) {
        userActivityTracker.enable();
      } else {
        userActivityTracker.disable();
      }
    };

    enableActivityTracking();
  }, [isUserAuthenticated]);
  
  useTokenExpirationMonitor({
    onTokenExpired: () => {
      handleLogout();
      // Redirect to login page
      const loginUrl = `/${tenant}/login`;
      router.replace(loginUrl);
    },
    onTokenRefreshed: (newTokens) => {
      // Optionally update the user profile or trigger a re-fetch
      // The new tokens are automatically stored by Amplify
    },
    checkInterval: 30000, // Fallback interval if dynamic timing fails
    enableAutoRefresh: true, // Enable automatic token refresh
    enableDynamicTiming: true, // Enable dynamic timing based on token expiry
    // Only enable monitoring if user is authenticated
    enabled: isUserAuthenticated,
  });

  return (
    <AuthContext.Provider
      value={{
        user: profile,
        isQuietHours,
        sound: data?.getControlSetting.soundControlSettings!,
        signIn: handleSignIn,
        oAuthSignIn: () => {},
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useUser = () => {
  const { user } = useContext(AuthContext);
  return user;
};

export const useRingtone = () => {
  const { sound, isQuietHours } = useContext(AuthContext);
  function getRingtone(
    type:
      | "direct_message"
      | "direct_meet"
      | "meet_now"
      | "meetings" = "direct_meet",
  ) {
    const audio = sound[type];
    const ringtone = new Audio(audio?.sound?.url || `/assets/audio/call.mp3`);
    ringtone.volume = +audio?.soundPercentage! / 100 || 100;
    ringtone.muted = isQuietHours;
    return ringtone;
  }
  return getRingtone;
};

export const useAuthMethod = () => {
  const { user, ...methods } = useContext(AuthContext);
  return methods;
};

function isQuietTime(start: string, end: string): boolean {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [startHours, startMinutes] = start.split(":").map(Number);
  const [endHours, endMinutes] = end.split(":").map(Number);

  const startTotalMinutes = startHours * 60 + startMinutes;
  const endTotalMinutes = endHours * 60 + endMinutes;

  if (startTotalMinutes <= endTotalMinutes) {
    // Normal range, e.g., 16:44 to 23:21
    return (
      currentMinutes >= startTotalMinutes && currentMinutes <= endTotalMinutes
    );
  } else {
    // Range spans midnight, e.g., 23:00 to 05:00
    return (
      currentMinutes >= startTotalMinutes || currentMinutes <= endTotalMinutes
    );
  }
}
