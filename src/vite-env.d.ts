/// <reference types="vite/client" />

interface Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  /** Localhost only. Lets tests run the same path as phone_conversion_callback. */
  __bahSimulateWebsiteCall?: (formattedNumber: string, mobileNumber: string) => void;
}
