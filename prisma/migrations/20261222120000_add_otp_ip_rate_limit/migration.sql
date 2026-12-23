CREATE TABLE "OtpSendAttempt" (
    "id" SERIAL NOT NULL,
    "ipHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OtpSendAttempt_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "OtpSendAttempt_ipHash_createdAt_idx" ON "OtpSendAttempt"("ipHash", "createdAt");
CREATE INDEX "OtpSendAttempt_createdAt_idx" ON "OtpSendAttempt"("createdAt");
