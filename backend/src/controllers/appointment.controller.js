const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const createAppointment = asyncHandler(async (req, res) => {
  const { patientId, doctorId, dateTime, reason } = req.body;

  // 1. Check if patient and doctor exist
  const patient = await prisma.patient.findUnique({ where: { id: patientId } });
  const doctor = await prisma.doctor.findUnique({ where: { id: doctorId } });

  if (!patient || !doctor) {
    throw new ApiError(404, 'Patient or Doctor not found');
  }

  // 2. Check for overlapping appointment (simple check: same doctor, same exact time)
  const existingAppointment = await prisma.appointment.findFirst({
    where: {
      doctorId,
      dateTime: new Date(dateTime),
      status: { notIn: ['CANCELLED'] }
    }
  });

  if (existingAppointment) {
    throw new ApiError(400, 'Doctor is already booked at this time');
  }

  const appointment = await prisma.appointment.create({
    data: {
      patientId,
      doctorId,
      dateTime: new Date(dateTime),
      reason,
    },
    include: {
      patient: { include: { user: true } },
      doctor: { include: { user: true } },
    }
  });

  res.status(201).json(new ApiResponse(201, appointment, 'Appointment scheduled successfully'));
});

const getAppointments = asyncHandler(async (req, res) => {
  const appointments = await prisma.appointment.findMany({
    include: {
      patient: { include: { user: true } },
      doctor: { include: { user: true } },
    },
    orderBy: { dateTime: 'asc' },
  });

  res.status(200).json(new ApiResponse(200, appointments, 'Appointments fetched'));
});

module.exports = { createAppointment, getAppointments };