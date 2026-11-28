-- Separate portfolio tables prevent collisions with older showcases.
CREATE TABLE "HematitePortfolioContent" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "HematitePortfolioContent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "HematitePortfolioProject" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "category" TEXT NOT NULL DEFAULT 'client',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "HematitePortfolioProject_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "HematitePortfolioContent_key_key" ON "HematitePortfolioContent"("key");
CREATE INDEX "HematitePortfolioProject_sortOrder_createdAt_idx" ON "HematitePortfolioProject"("sortOrder", "createdAt");
