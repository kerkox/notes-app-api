/*
  Warnings:

  - You are about to drop the `_NoteTags` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropIndex
DROP INDEX "_NoteTags_B_index";

-- DropIndex
DROP INDEX "_NoteTags_AB_unique";

-- AlterTable
ALTER TABLE "Note" ADD COLUMN "links" TEXT;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "_NoteTags";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "NoteTag" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "noteId" INTEGER NOT NULL,
    "tagId" INTEGER NOT NULL,
    CONSTRAINT "NoteTag_noteId_fkey" FOREIGN KEY ("noteId") REFERENCES "Note" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "NoteTag_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_LinkPreview" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "image" TEXT,
    "url" TEXT NOT NULL,
    "noteId" INTEGER NOT NULL,
    CONSTRAINT "LinkPreview_noteId_fkey" FOREIGN KEY ("noteId") REFERENCES "Note" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_LinkPreview" ("id", "image", "noteId", "title", "url") SELECT "id", "image", "noteId", "title", "url" FROM "LinkPreview";
DROP TABLE "LinkPreview";
ALTER TABLE "new_LinkPreview" RENAME TO "LinkPreview";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "NoteTag_noteId_tagId_key" ON "NoteTag"("noteId", "tagId");
