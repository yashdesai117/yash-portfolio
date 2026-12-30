import { redirect } from "next/navigation";
import { OWNER } from "@/data/profile";

/**
 * Serves Yash's exact original 1-page CV PDF directly rather than an HTML re-render,
 * guaranteeing perfect formatting and 1-page resume hygiene.
 */
export default function CvRedirectPage() {
  redirect(OWNER.cvPdfPath);
}
