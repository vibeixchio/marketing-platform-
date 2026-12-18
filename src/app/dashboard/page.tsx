import { redirect } from "next/navigation";

export default function DashboardRedirect() {
  redirect(`/workspace/${process.env.DEFAULT_WORKSPACE_ID ?? "00000000-0000-0000-0000-000000000001"}/dashboard`);
}
