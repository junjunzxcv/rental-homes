import type { Metadata } from "next";
import HomesScreen from "@/admin/homes/HomesScreen";

export const metadata: Metadata = { title: "Homes" };

export default function Page() {
  return <HomesScreen />;
}
