import type { Metadata } from "next";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Food gallery | Azzie's Delicacies, Milton Keynes",
  description: "Photos of Azzie's homemade halal sandwiches, wings and wraps, his kitchen and the events he caters.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Gallery />;
}
