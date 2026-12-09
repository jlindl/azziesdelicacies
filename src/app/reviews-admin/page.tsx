import type { Metadata } from "next";
import ReviewsAdmin from "@/components/ReviewsAdmin";

export const metadata: Metadata = {
  title: "Approve reviews | Azzie's Delicacies",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ReviewsAdmin />;
}
