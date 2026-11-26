const bcrypt = require('bcryptjs');
const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

// Create Patient (User + Profile via Transaction)
const createPatient = asyncHandler(async (req, res) => {
  const { email, password, firstName, lastName, phone, dob, gender, bloodGroup, address } = req.body;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new ApiError(400, 'User with this email already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const patientNumber = `P-${Math.floor(10000 + Math.random() * 90000)}`; // Simple generator

  // Use Prisma Transaction to ensure both User and Patient are created
  const newPatient = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        role: 'PATIENT',
      },
    });

    const patient = await tx.patient.create({
      data: {
        userId: user.id,
        patientNumber,
        dob: new Date(dob),
        gender,
        bloodGroup,
        address,
      },
      include: { user: true },
    });

    return patient;
  });

  res.status(201).json(new ApiResponse(201, newPatient, 'Patient registered successfully'));
});

// Get All Patients (with Pagination & Search)
const getPatients = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const search = req.query.search || '';

  const whereClause = {
    OR: [
      { patientNumber: { contains: search, mode: 'insensitive' } },
      { user: { firstName: { contains: search, mode: 'insensitive' } } },
      { user: { lastName: { contains: search, mode: 'insensitive' } } },
    ],
  };

  const [patients, total] = await prisma.$transaction([
    prisma.patient.findMany({
      where: whereClause,
      include: { user: true },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.patient.count({ where: whereClause }),
  ]);

  res.status(200).json(
    new ApiResponse(200, {
      patients,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    }, 'Patients fetched successfully')
  );
});

module.exports = { createPatient, getPatients };