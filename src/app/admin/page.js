import AdminView from "@/components/admin/AdminView";

export const metadata = { title: "Admin", robots: { index: false } };

// Protected by src/middleware.js (adminAuth) and by the backend on every call.
export default function AdminPage() {
  return <AdminView />;
}
