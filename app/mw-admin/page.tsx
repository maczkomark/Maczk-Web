import type { Metadata } from "next";
import { AdminEditor } from "@/components/admin-editor";

export const metadata: Metadata = {
  title: "MW Admin",
  robots: { index: false, follow: false },
};

export default function MwAdminPage() {
  return (
    <div className="pt-24 min-h-screen bg-black">
      <AdminEditor />
    </div>
  );
}
