import { redirect } from "next/navigation";

export default function WorkspacePage() {
  return redirect(`/workspace/${process.env.DEFAULT_WORKSPACE_ID ?? "00000000-0000-0000-0000-000000000001"}/dashboard`);
}
