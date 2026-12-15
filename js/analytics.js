/**
 * Optional, Privacy-First, CSP-Safe Analytics Hook
 * Disabled by default (enabled: false) so zero third-party requests fire until explicitly configured.
 * To enable Plausible: set enabled: true, provider: "plausible", domain: "naniprabhas1302.github.io"
 * To enable GA4: set enabled: true, provider: "ga4", ga4MeasurementId: "G-XXXXXXXXXX"
 */
(function () {
  "use strict";

  const config = Object.assign(
    {
      enabled: false,
      provider: "plausible",
      domain: "",
      ga4MeasurementId: "",
      respectDnt: true
    },
    window.PORTFOLIO_ANALYTICS_CONFIG || {}
  );

  window.PORTFOLIO_ANALYTICS_CONFIG = config;

  if (!config.enabled) return;
  if (config.respectDnt && (navigator.doNotTrack === "1" || window.doNotTrack === "1")) return;

  if (config.provider === "plausible" && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(config.domain)) {
    const script = document.createElement("script");
    script.defer = true;
    script.setAttribute("data-domain", config.domain);
    script.src = "https://plausible.io/js/script.js";
    document.head.appendChild(script);
  } else if (config.provider === "ga4" && /^G-[A-Z0-9]+$/i.test(config.ga4MeasurementId)) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(config.ga4MeasurementId);
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", config.ga4MeasurementId, { anonymize_ip: true });
  }
})();
