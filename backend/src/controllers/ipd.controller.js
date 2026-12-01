const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

// NEW: Fetch only beds with status 'AVAILABLE'
const getAvailableBeds = asyncHandler(async (req, res) => {
  const beds = await prisma.bed.findMany({ 
    where: { status: 'AVAILABLE' },
    include: { ward: true } 
  });
  res.status(200).json(new ApiResponse(200, beds, 'Available beds fetched'));
});

const admitPatient = asyncHandler(async (req, res) => {
  const { patientId, doctorId, bedId } = req.body;

  const bed = await prisma.bed.findUnique({ where: { id: bedId } });
  if (!bed || bed.status !== 'AVAILABLE') {
    throw new ApiError(400, 'Bed is not available');
  }

  const admission = await prisma.$transaction(async (tx) => {
    await tx.bed.update({
      where: { id: bedId },
      data: { status: 'OCCUPIED' }
    });

    return await tx.admission.create({
      data: { patientId, doctorId, bedId },
      include: { patient: { include: { user: true } }, bed: { include: { ward: true } } }
    });
  });

  res.status(201).json(new ApiResponse(201, admission, 'Patient admitted successfully'));
});

const dischargePatient = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const admission = await prisma.admission.findUnique({ where: { id } });
  if (!admission || admission.status === 'DISCHARGED') {
    throw new ApiError(400, 'Invalid or already discharged admission');
  }

  await prisma.$transaction(async (tx) => {
    await tx.bed.update({
      where: { id: admission.bedId },
      data: { status: 'AVAILABLE' }
    });

    await tx.admission.update({
      where: { id },
      data: { status: 'DISCHARGED', dischargeDate: new Date() }
    });
  });

  res.status(200).json(new ApiResponse(200, null, 'Patient discharged successfully'));
});

const getAdmissions = asyncHandler(async (req, res) => {
  const admissions = await prisma.admission.findMany({
    include: { patient: { include: { user: true } }, bed: { include: { ward: true } }, doctor: { include: { user: true } } },
    orderBy: { admissionDate: 'desc' }
  });
  res.status(200).json(new ApiResponse(200, admissions, 'Admissions fetched'));
});

// Add this function
const createBed = asyncHandler(async (req, res) => {
  const { wardId, bedNumber } = req.body;
  
  const bed = await prisma.bed.create({
    data: { wardId, bedNumber, status: 'AVAILABLE' },
    include: { ward: true }
  });
  
  res.status(201).json(new ApiResponse(201, bed, 'Bed added successfully'));
});
const getWards = asyncHandler(async (req, res) => {
  const wards = await prisma.ward.findMany();
  res.status(200).json(new ApiResponse(200, wards, 'Wards fetched'));
});

// Update exports
module.exports = { admitPatient, dischargePatient, getAdmissions, getAvailableBeds, createBed, getWards };











 

