import { POLL_INTERVAL_SECONDS } from "@/lib/config";
import { fetchAndStoreSnapshot } from "@/lib/services/gold-service";
import { evaluateAlerts } from "@/lib/services/alert-evaluator";
import { listAlerts } from "@/lib/services/alert-repository";

async function runOnce() {
  const snapshot = await fetchAndStoreSnapshot();
  const rules = await listAlerts();
  const triggered = evaluateAlerts(snapshot, rules);

  console.log(
    JSON.stringify(
      {
        checkedAt: new Date().toISOString(),
        marketPrice: snapshot.marketPrice,
        triggeredCount: triggered.length,
        source: snapshot.source
      },
      null,
      2
    )
  );
}

async function start() {
  await runOnce();
  setInterval(() => {
    runOnce().catch((error) => {
      console.error("poll-loop error", error);
    });
  }, POLL_INTERVAL_SECONDS * 1000);
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
