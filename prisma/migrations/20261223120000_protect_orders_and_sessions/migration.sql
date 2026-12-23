BEGIN;

ALTER TABLE "Order" DROP CONSTRAINT "Order_userId_fkey",
  ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_productId_fkey",
  ADD CONSTRAINT "OrderItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE "RevokedSession" (
  "tokenHash" TEXT PRIMARY KEY,
  "expiresAt" TIMESTAMP(3) NOT NULL
);
CREATE INDEX "RevokedSession_expiresAt_idx" ON "RevokedSession"("expiresAt");

UPDATE "Otp" SET "code" = 'expired', "expiresAt" = CURRENT_TIMESTAMP
WHERE "code" ~ '^[0-9]{4,6}$';

COMMIT;
