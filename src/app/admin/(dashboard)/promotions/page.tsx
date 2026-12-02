import type { Metadata } from "next";
import PromotionsScreen from "@/admin/promotions/PromotionsScreen";

export const metadata: Metadata = { title: "Promotions" };

export default function Page() {
  return <PromotionsScreen />;
}
