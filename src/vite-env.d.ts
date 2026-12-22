interface ImportMetaEnv {
  readonly VITE_GOOGLE_ANALYTICS_ID?: string;
  readonly VITE_LOGROCKET_ID?: string;
}

declare namespace React {
  interface CSSProperties {
    [customProperty: `--${string}`]: number | string | undefined;
  }
}
