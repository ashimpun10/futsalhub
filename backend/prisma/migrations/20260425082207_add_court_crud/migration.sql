-- AlterTable
ALTER TABLE "courts" ADD COLUMN     "user_id" INTEGER;

-- CreateIndex
CREATE INDEX "courts_user_id_idx" ON "courts"("user_id");

-- AddForeignKey
ALTER TABLE "courts" ADD CONSTRAINT "courts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
