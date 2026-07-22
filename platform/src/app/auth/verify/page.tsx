import type { Metadata } from "next";
import { VerifyClient } from "./VerifyClient";

export const metadata: Metadata = {
  title: "Signing in · Scaffold",
  // No token is ever in this page's URL (it rides in the fragment), but set
  // no-referrer defensively so nothing about this navigation leaks onward.
  referrer: "no-referrer",
};

export const dynamic = "force-dynamic";

/**
 * Magic-link verification page (gate M1-full). The GET request for this page
 * carries no token (the token is in the URL fragment, which is never sent to the
 * server), so nothing sensitive reaches the Worker or its logs. The client
 * component reads the fragment and POSTs the token to the callback.
 */
export default function VerifyPage() {
  return <VerifyClient />;
}
