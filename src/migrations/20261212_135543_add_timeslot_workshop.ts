import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "time_slots" ADD COLUMN "workshop_id" integer;
  ALTER TABLE "time_slots" ADD CONSTRAINT "time_slots_workshop_id_workshops_id_fk" FOREIGN KEY ("workshop_id") REFERENCES "public"."workshops"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "time_slots_workshop_idx" ON "time_slots" USING btree ("workshop_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "time_slots" DROP CONSTRAINT "time_slots_workshop_id_workshops_id_fk";
  
  DROP INDEX "time_slots_workshop_idx";
  ALTER TABLE "time_slots" DROP COLUMN "workshop_id";`)
}
