ALTER TABLE "Transcript" ADD COLUMN "schoolName" TEXT;

INSERT INTO "School" ("id", "name", "isActive", "createdAt", "updatedAt")
SELECT
    'c6c303d1-ec2a-4a46-9e7a-74e461e46064',
    'Havillah Secondary School',
    true,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
WHERE NOT EXISTS (
    SELECT 1
    FROM "School"
    WHERE LOWER("name") = LOWER('Havillah Secondary School')
);

UPDATE "Student"
SET "schoolId" = (
    SELECT "id"
    FROM "School"
    WHERE LOWER("name") = LOWER('Havillah Secondary School')
    ORDER BY "createdAt"
    LIMIT 1
)
WHERE "schoolId" IS NULL;
