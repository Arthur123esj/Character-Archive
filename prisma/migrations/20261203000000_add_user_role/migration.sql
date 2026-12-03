-- Create persistent roles for users. Every existing account remains a regular user
-- until an administrator explicitly promotes it.
CREATE TYPE "UserRole" AS ENUM ('USER', 'ADMIN');

ALTER TABLE "User"
ADD COLUMN "role" "UserRole" NOT NULL DEFAULT 'USER';
