import { MonitorPanel } from "@/components/monitor-panel";
import { Shell } from "@/components/shell";
import { listAlerts } from "@/lib/services/alert-repository";
import { getCurrentOverview } from "@/lib/services/gold-service";

export const dynamic = "force-dynamic";

export default async function MonitorPage() {
  const [overview, rules] = await Promise.all([getCurrentOverview(), listAlerts()]);

  return (
    <Shell
      title="Alert Monitor"
      subtitle="Set threshold reminders inspired by lightweight gold reminder apps"
    >
      <MonitorPanel initialRules={rules} currentPrice={overview.current.marketPrice} />
    </Shell>
  );
}
