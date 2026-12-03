const schoolService = require("../services/school.service");

const getAvailableSchools = async (req, res, next) => {
  try {
    const schools = await schoolService.getAvailableSchools();
    return res.status(200).json({ success: true, data: schools });
  } catch (error) {
    next(error);
  }
};

const getSchools = async (req, res, next) => {
  try {
    const schools = await schoolService.getSchools();
    return res.status(200).json({ success: true, data: schools });
  } catch (error) {
    next(error);
  }
};

const createSchool = async (req, res, next) => {
  try {
    const school = await schoolService.createSchool(req.body);
    return res.status(201).json({
      success: true,
      message: "School created successfully",
      data: school,
    });
  } catch (error) {
    next(error);
  }
};

const activateSchool = async (req, res, next) => {
  try {
    const school = await schoolService.updateSchoolStatus(req.params.schoolId, true);
    return res.status(200).json({ success: true, data: school });
  } catch (error) {
    next(error);
  }
};

const deactivateSchool = async (req, res, next) => {
  try {
    const school = await schoolService.updateSchoolStatus(req.params.schoolId, false);
    return res.status(200).json({ success: true, data: school });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAvailableSchools,
  getSchools,
  createSchool,
  activateSchool,
  deactivateSchool,
};
