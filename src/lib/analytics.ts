declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const initGoogleAnalytics = (id: string) => {
  const dataLayer = (window.dataLayer ??= []);

  // gtag.js only processes `arguments` objects, not arrays.
  const gtag: (...args: unknown[]) => void = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };

  gtag('js', new Date());
  gtag('config', id);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
};

export const initAnalytics = async () => {
  const { VITE_GOOGLE_ANALYTICS_ID, VITE_LOGROCKET_ID } = import.meta.env;

  if (VITE_GOOGLE_ANALYTICS_ID) initGoogleAnalytics(VITE_GOOGLE_ANALYTICS_ID);

  if (VITE_LOGROCKET_ID) {
    const { default: LogRocket } = await import('logrocket');
    LogRocket.init(VITE_LOGROCKET_ID);
  }
};
