import type { Metadata } from "next";
import GuestsScreen from "@/admin/guests/GuestsScreen";

export const metadata: Metadata = { title: "Guests" };

export default function GuestsPage() {
  return <GuestsScreen />;
}
