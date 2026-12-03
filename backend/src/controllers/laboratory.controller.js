// const prisma = require('../config/prisma');
// const ApiError = require('../utils/ApiError');
// const ApiResponse = require('../utils/ApiResponse');
// const asyncHandler = require('../utils/asyncHandler');

// const createLabRequest = asyncHandler(async (req, res) => {
//   const { patientId, doctorId, testId } = req.body;
  
//   const request = await prisma.labRequest.create({
//     data: { patientId, doctorId, testId },
//     include: { patient: { include: { user: true } }, test: true }
//   });

//   res.status(201).json(new ApiResponse(201, request, 'Lab test requested'));
// });

// const updateLabResult = asyncHandler(async (req, res) => {
//   const { id } = req.params;
//   const { resultData, status } = req.body;

//   const request = await prisma.labRequest.update({
//     where: { id },
//     data: { resultData, status }
//   });

//   res.status(200).json(new ApiResponse(200, request, 'Lab result updated'));
// });

// const getLabRequests = asyncHandler(async (req, res) => {
//   const requests = await prisma.labRequest.findMany({
//     include: { patient: { include: { user: true } }, test: true, doctor: { include: { user: true } } },
//     orderBy: { createdAt: 'desc' }
//   });
//   res.status(200).json(new ApiResponse(200, requests, 'Lab requests fetched'));
// });

// module.exports = { createLabRequest, updateLabResult, getLabRequests };

const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

// Add this function
const getLabTests = asyncHandler(async (req, res) => {
  const tests = await prisma.labTest.findMany();
  res.status(200).json(new ApiResponse(200, tests, 'Lab tests fetched'));
});

// Update your exports at the bottom
const createLabRequest = asyncHandler(async (req, res) => {
  const { patientId, doctorId, testId } = req.body;
  
  const request = await prisma.labRequest.create({
    data: { patientId, doctorId, testId },
    include: { patient: { include: { user: true } }, test: true }
  });

  res.status(201).json(new ApiResponse(201, request, 'Lab test requested'));
});

const updateLabResult = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { resultData, status } = req.body;

  const request = await prisma.labRequest.update({
    where: { id },
    data: { resultData, status }
  });

  res.status(200).json(new ApiResponse(200, request, 'Lab result updated'));
});

const getLabRequests = asyncHandler(async (req, res) => {
  const requests = await prisma.labRequest.findMany({
    include: { 
      patient: { include: { user: true } }, 
      test: true, 
      doctor: { include: { user: true } } 
    },
    orderBy: { createdAt: 'desc' }
  });
  res.status(200).json(new ApiResponse(200, requests, 'Lab requests fetched'));
});

module.exports = { createLabRequest, updateLabResult, getLabRequests ,getLabTests };
 
