const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const bcrypt = require('bcryptjs');

const getDoctors = asyncHandler(async (req, res) => {
  const doctors = await prisma.doctor.findMany({ include: { user: true, department: true } });
  res.status(200).json(new ApiResponse(200, doctors, 'Doctors fetched'));
});

const createDoctor = asyncHandler(async (req, res) => {
  const { email, password, firstName, lastName, departmentId, specialization, licenseNumber, consultationFee } = req.body;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) throw new ApiError(400, 'Email already exists');

  const hashedPassword = await bcrypt.hash(password, 10);

  const newDoctor = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: { email, password: hashedPassword, firstName, lastName, role: 'DOCTOR' },
    });

    return await tx.doctor.create({
      data: { userId: user.id, departmentId, specialization, licenseNumber, consultationFee },
      include: { user: true, department: true }
    });
  });

  res.status(201).json(new ApiResponse(201, newDoctor, 'Doctor added successfully'));
});

module.exports = { getDoctors, createDoctor };