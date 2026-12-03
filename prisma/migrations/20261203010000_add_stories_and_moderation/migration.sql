CREATE TABLE "Story" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT,
    "summary" TEXT,
    "content" TEXT NOT NULL,
    "externalUrl" TEXT,
    "visibility" "Visibility" NOT NULL DEFAULT 'PRIVATE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Story_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AdminModerationLog" (
    "id" TEXT NOT NULL,
    "adminId" TEXT,
    "adminEmail" TEXT NOT NULL,
    "targetType" TEXT NOT NULL,
    "targetId" TEXT NOT NULL,
    "targetName" TEXT NOT NULL,
    "ownerEmail" TEXT NOT NULL,
    "reason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AdminModerationLog_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Story_ownerId_idx" ON "Story"("ownerId");
CREATE INDEX "Story_visibility_idx" ON "Story"("visibility");
CREATE INDEX "Story_title_idx" ON "Story"("title");
CREATE INDEX "AdminModerationLog_createdAt_idx" ON "AdminModerationLog"("createdAt");
CREATE INDEX "AdminModerationLog_targetType_targetId_idx" ON "AdminModerationLog"("targetType", "targetId");

ALTER TABLE "Story"
  ADD CONSTRAINT "Story_ownerId_fkey"
  FOREIGN KEY ("ownerId") REFERENCES "User"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "AdminModerationLog"
  ADD CONSTRAINT "AdminModerationLog_adminId_fkey"
  FOREIGN KEY ("adminId") REFERENCES "User"("id")
  ON DELETE SET NULL ON UPDATE CASCADE;
