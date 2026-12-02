import type { Metadata } from "next";
import { AdminProvider } from "@/admin/store";

export const metadata: Metadata = {
  title: { default: "Owner console", template: "%s · Owner console" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminProvider>{children}</AdminProvider>;
}
