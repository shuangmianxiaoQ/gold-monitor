import { HomeDashboard } from "@/components/home-dashboard";
import { Shell } from "@/components/shell";
import { getCurrentOverview } from "@/lib/services/gold-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const overview = await getCurrentOverview();

  return (
    <Shell
      title="金价监控台"
      subtitle="跟踪工行账户金与市场参考金价，支持 30 秒轮询、阈值提醒与后续数据库接入。"
    >
      <HomeDashboard initial={overview} />
    </Shell>
  );
}
