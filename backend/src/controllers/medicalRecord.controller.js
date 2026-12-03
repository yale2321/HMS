const prisma = require('../config/prisma');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError'); // <-- MUST BE HERE

const getRecords = asyncHandler(async (req, res) => {
  const records = await prisma.medicalRecord.findMany({ 
    include: { 
      patient: { include: { user: true } }, 
      doctor: { include: { user: true } } 
    },
    orderBy: { visitDate: 'desc' }
  });
  res.status(200).json(new ApiResponse(200, records, 'Records fetched'));
});

const createRecord = asyncHandler(async (req, res) => {
  const { patientId, doctorId, symptoms, diagnosis, treatment } = req.body;

  if (!patientId || !doctorId || !symptoms) {
    throw new ApiError(400, 'Patient, Doctor, and Symptoms are required');
  }
  
  const record = await prisma.medicalRecord.create({
    data: { 
      patientId, 
      doctorId, 
      symptoms, 
      diagnosis: diagnosis || null, 
      treatment: treatment || null 
    },
    include: { 
      patient: { include: { user: true } }, 
      doctor: { include: { user: true } } 
    }
  });
  
  res.status(201).json(new ApiResponse(201, record, 'Medical record created'));
});

module.exports = { getRecords, createRecord }; // <-- MUST BE HERE