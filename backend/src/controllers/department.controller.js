const prisma = require('../config/prisma');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getDepartments = asyncHandler(async (req, res) => {
  const departments = await prisma.department.findMany();
  res.status(200).json(new ApiResponse(200, departments, 'Departments fetched'));
});

module.exports = { getDepartments };