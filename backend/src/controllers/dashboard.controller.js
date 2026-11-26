const prisma = require('../config/prisma');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getDashboardStats = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    totalPatients,
    totalDoctors,
    totalStaff,
    todayAppointments,
    availableBeds,
    admittedPatients,
    revenueResult,
    pendingPayments,
    recentPatients,
    recentAppointments
  ] = await prisma.$transaction([
    prisma.patient.count(),
    prisma.doctor.count(),
    prisma.staff.count(),
    prisma.appointment.count({ where: { dateTime: { gte: today } } }),
    prisma.bed.count({ where: { status: 'AVAILABLE' } }),
    prisma.admission.count({ where: { status: 'ACTIVE' } }),
    prisma.payment.aggregate({ _sum: { amount: true } }),
    prisma.invoice.aggregate({ 
      where: { status: { in: ['PENDING', 'PARTIALLY_PAID'] } }, 
      _sum: { totalAmount: true } 
    }),
    prisma.patient.findMany({ take: 5, orderBy: { createdAt: 'desc' }, include: { user: true } }),
    prisma.appointment.findMany({ 
      where: { dateTime: { gte: today } }, 
      take: 5, 
      orderBy: { dateTime: 'asc' },
      include: { patient: { include: { user: true } }, doctor: { include: { user: true } } }
    })
  ]);

  const stats = {
    totalPatients,
    totalDoctors,
    totalStaff,
    todayAppointments,
    availableBeds,
    admittedPatients,
    totalRevenue: revenueResult._sum.amount || 0,
    pendingPayments: pendingPayments._sum.totalAmount || 0,
    recentPatients,
    recentAppointments
  };

  res.status(200).json(new ApiResponse(200, stats, 'Dashboard stats fetched'));
});

module.exports = { getDashboardStats };