CREATE TYPE "Visibility" AS ENUM ('PRIVATE', 'UNLISTED', 'PUBLIC');

CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Character" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT,
    "age" TEXT,
    "species" TEXT,
    "description" TEXT NOT NULL,
    "appearance" TEXT,
    "personality" TEXT,
    "abilities" TEXT,
    "backstory" TEXT,
    "visibility" "Visibility" NOT NULL DEFAULT 'PRIVATE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Universe" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "genre" TEXT,
    "description" TEXT NOT NULL,
    "setting" TEXT,
    "geography" TEXT,
    "cultures" TEXT,
    "factions" TEXT,
    "rules" TEXT,
    "timeline" TEXT,
    "visibility" "Visibility" NOT NULL DEFAULT 'PRIVATE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Universe_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE INDEX "Character_ownerId_idx" ON "Character"("ownerId");
CREATE INDEX "Character_visibility_idx" ON "Character"("visibility");
CREATE INDEX "Character_name_idx" ON "Character"("name");
CREATE INDEX "Universe_ownerId_idx" ON "Universe"("ownerId");
CREATE INDEX "Universe_visibility_idx" ON "Universe"("visibility");
CREATE INDEX "Universe_name_idx" ON "Universe"("name");

CREATE TABLE "_CharacterUniverses" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_CharacterUniverses_AB_pkey" PRIMARY KEY ("A", "B")
);

CREATE INDEX "_CharacterUniverses_B_index" ON "_CharacterUniverses"("B");

ALTER TABLE "Character"
  ADD CONSTRAINT "Character_ownerId_fkey"
  FOREIGN KEY ("ownerId") REFERENCES "User"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Universe"
  ADD CONSTRAINT "Universe_ownerId_fkey"
  FOREIGN KEY ("ownerId") REFERENCES "User"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "_CharacterUniverses"
  ADD CONSTRAINT "_CharacterUniverses_A_fkey"
  FOREIGN KEY ("A") REFERENCES "Character"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "_CharacterUniverses"
  ADD CONSTRAINT "_CharacterUniverses_B_fkey"
  FOREIGN KEY ("B") REFERENCES "Universe"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;
