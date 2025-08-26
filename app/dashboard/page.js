import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import DashboardClient from "./DashboardClient";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  // If not logged in, send to login page
  if (!session) {
    redirect("/login");
  }

  return <DashboardClient user={session.user} />;
}
