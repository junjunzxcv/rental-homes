import type { Metadata } from "next";
import ReviewsScreen from "@/admin/reviews/ReviewsScreen";

export const metadata: Metadata = { title: "Reviews" };

export default function ReviewsPage() {
  return <ReviewsScreen />;
}
