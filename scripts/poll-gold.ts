import { fetchAndStoreSnapshot } from "@/lib/services/gold-service";
import { evaluateAlerts } from "@/lib/services/alert-evaluator";
import { listAlerts } from "@/lib/services/alert-repository";

async function run() {
  const snapshot = await fetchAndStoreSnapshot();
  const rules = await listAlerts();
  const triggered = evaluateAlerts(snapshot, rules);

  console.log(
    JSON.stringify(
      {
        ok: true,
        checkedAt: new Date().toISOString(),
        snapshot,
        triggered
      },
      null,
      2
    )
  );
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
