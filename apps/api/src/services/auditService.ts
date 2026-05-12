import { db } from "../db";

export async function insertAudit(entry: {
  actorId: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  diff?: any;
}) {
  await db("audit_logs").insert({
    actor_id: entry.actorId,
    action: entry.action,
    entity_type: entry.entityType,
    entity_id: entry.entityId || null,
    diff: entry.diff || null
  });
}
