import Script from 'next/script';

/**
 * Apollo.io website visitor tracker (T-28175). Identifies the companies that
 * visit the site so sales can follow up on warm visits.
 *
 * This is Apollo's own snippet, unchanged: it injects tracker.iife.js with a
 * random `nocache` query (Apollo's choice, so every visit fetches the current
 * tracker) and hands it our appId once it loads. `afterInteractive` keeps it
 * off the critical path, the same as GA4 in the root layout.
 */
const APOLLO_APP_ID = '6afa8a218f23a8000cd73c05';

export default function ApolloTracker() {
  return (
    <Script id="apollo-tracker" strategy="afterInteractive">
      {`function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
o.onload=function(){window.trackingFunctions.onLoad({appId:"${APOLLO_APP_ID}"})},
document.head.appendChild(o)}initApollo();`}
    </Script>
  );
}
