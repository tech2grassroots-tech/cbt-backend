const express = require("express");
const adminController = require("../controllers/admin.controllers");
const studentController = require("../controllers/student.controllers");
const schoolController = require("../controllers/school.controllers");
const authenticate = require("../middleware/auth.middlewares");
const authorize = require("../middleware/role.middlewares");
const validate = require("../middleware/validate.middlewares");
const { createSchoolSchema } = require("../validators/school.validator");

const router = express.Router();

router.get(
	"/dashboard",
	authenticate,
	authorize("ADMIN"),
	adminController.getDashboardStats
);

router.patch(
	"/settings/password",
	authenticate,
	authorize("ADMIN"),
	adminController.changePassword
);

router.get(
	"/reports",
	authenticate,
	authorize("ADMIN"),
	adminController.getReports
);

router.get(
	"/students",
	authenticate,
	authorize("ADMIN"),
	studentController.getAllStudents
);

router.get(
	"/students/:studentId",
	authenticate,
	authorize("ADMIN"),
	studentController.getStudentById
);

router.get(
	"/schools",
	authenticate,
	authorize("ADMIN"),
	schoolController.getSchools
);

router.post(
	"/schools",
	authenticate,
	authorize("ADMIN"),
	validate(createSchoolSchema),
	schoolController.createSchool
);

router.patch(
	"/schools/:schoolId/activate",
	authenticate,
	authorize("ADMIN"),
	schoolController.activateSchool
);

router.patch(
	"/schools/:schoolId/deactivate",
	authenticate,
	authorize("ADMIN"),
	schoolController.deactivateSchool
);

module.exports = router;
