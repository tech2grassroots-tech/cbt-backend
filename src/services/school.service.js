const prisma = require("../config/database");

const getAvailableSchools = async () => {
  return prisma.school.findMany({
    where: { isActive: true },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
};

const getSchools = async () => {
  return prisma.school.findMany({
    orderBy: { name: "asc" },
  });
};

const createSchool = async ({ name }) => {
  const existingSchool = await prisma.school.findFirst({
    where: { name: { equals: name, mode: "insensitive" } },
  });

  if (existingSchool) {
    const error = new Error("A school with this name already exists");
    error.statusCode = 409;
    throw error;
  }

  return prisma.school.create({ data: { name } });
};

const updateSchoolStatus = async (id, isActive) => {
  const school = await prisma.school.findUnique({ where: { id } });

  if (!school) {
    const error = new Error("School not found");
    error.statusCode = 404;
    throw error;
  }

  return prisma.school.update({
    where: { id },
    data: { isActive },
  });
};

module.exports = {
  getAvailableSchools,
  getSchools,
  createSchool,
  updateSchoolStatus,
};
