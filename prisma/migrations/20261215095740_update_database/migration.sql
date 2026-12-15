-- CreateTable
CREATE TABLE "mainFolder" (
    "name" TEXT NOT NULL,
    "folder" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "userEmail" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Folder" (
    "name" TEXT NOT NULL,
    "file" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "folder" TEXT[] DEFAULT ARRAY[]::TEXT[]
);

-- CreateTable
CREATE TABLE "File" (
    "name" TEXT NOT NULL,
    "content" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "mainFolder_name_key" ON "mainFolder"("name");

-- CreateIndex
CREATE UNIQUE INDEX "mainFolder_userEmail_key" ON "mainFolder"("userEmail");

-- CreateIndex
CREATE UNIQUE INDEX "Folder_name_key" ON "Folder"("name");

-- CreateIndex
CREATE UNIQUE INDEX "File_name_key" ON "File"("name");

-- AddForeignKey
ALTER TABLE "mainFolder" ADD CONSTRAINT "mainFolder_userEmail_fkey" FOREIGN KEY ("userEmail") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;
