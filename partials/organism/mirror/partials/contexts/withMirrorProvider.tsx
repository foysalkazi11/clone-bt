import React from "react";
import { MirrorProvider } from "./MirrorContext";

interface WithMirrorProviderProps {
  autoSave?: boolean;
  debounceMs?: number;
}

// Default values for the provider props
const DEFAULT_PROPS: WithMirrorProviderProps = {
  autoSave: true,
  debounceMs: 500,
};

export const withMirrorProvider = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
  defaultProps: Partial<WithMirrorProviderProps> = {},
) => {
  const WithMirrorProvider: React.FC<P & Partial<WithMirrorProviderProps>> = (
    props,
  ) => {
    const {
      autoSave = defaultProps.autoSave ?? DEFAULT_PROPS.autoSave,
      debounceMs = defaultProps.debounceMs ?? DEFAULT_PROPS.debounceMs,
      ...componentProps
    } = props;

    return (
      <MirrorProvider autoSave={autoSave} debounceMs={debounceMs}>
        <WrappedComponent {...(componentProps as P)} />
      </MirrorProvider>
    );
  };

  // Set display name for better debugging
  WithMirrorProvider.displayName = `WithMirrorProvider(${getDisplayName(WrappedComponent)})`;

  return WithMirrorProvider;
};

// Helper function to get component display name
function getDisplayName<P>(WrappedComponent: React.ComponentType<P>): string {
  return WrappedComponent.displayName || WrappedComponent.name || "Component";
}

// Example usage:
/*
// With default values
const MirrorWithProvider = withMirrorProvider(Mirror);

// With custom values
const MirrorWithCustomProvider = withMirrorProvider(Mirror, {
  autoSave: false,
  debounceMs: 1000
});
*/
