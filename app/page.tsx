import { HomeDashboard } from "@/components/home-dashboard";
import { Shell } from "@/components/shell";
import { getCurrentOverview } from "@/lib/services/gold-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const overview = await getCurrentOverview();

  return (
    <Shell
      title="Gold Pulse"
      subtitle="Track ICBC account-gold and market reference with a poll-ready 30s backend flow"
    >
      <HomeDashboard initial={overview} />
    </Shell>
  );
}
