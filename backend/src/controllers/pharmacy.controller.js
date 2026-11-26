const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getMedicines = asyncHandler(async (req, res) => {
  const medicines = await prisma.medicine.findMany({
    include: { batches: true }
  });
  res.status(200).json(new ApiResponse(200, medicines, 'Medicines fetched'));
});

const createMedicine = asyncHandler(async (req, res) => {
  const { name, category, manufacturer, price } = req.body;
  const medicine = await prisma.medicine.create({
    data: { name, category, manufacturer, price }
  });
  res.status(201).json(new ApiResponse(201, medicine, 'Medicine created'));
});

const dispensePrescription = asyncHandler(async (req, res) => {
  const { prescriptionId } = req.body;
  
  const prescription = await prisma.prescription.findUnique({
    where: { id: prescriptionId },
    include: { items: { include: { medicine: true } } }
  });

  if (!prescription) throw new ApiError(404, 'Prescription not found');
  if (prescription.status === 'DISPENSED') throw new ApiError(400, 'Already dispensed');

  // Transaction to deduct stock and update status
  await prisma.$transaction(async (tx) => {
    for (const item of prescription.items) {
      // Find a batch with enough stock
      const batch = await tx.medicineBatch.findFirst({
        where: { medicineId: item.medicineId, stockQuantity: { gte: item.quantity } },
        orderBy: { expiryDate: 'asc' }
      });

      if (!batch) throw new ApiError(400, `Insufficient stock for ${item.medicine.name}`);

      await tx.medicineBatch.update({
        where: { id: batch.id },
        data: { stockQuantity: { decrement: item.quantity } }
      });
    }

    await tx.prescription.update({
      where: { id: prescriptionId },
      data: { status: 'DISPENSED' }
    });
  });

  res.status(200).json(new ApiResponse(200, null, 'Prescription dispensed successfully'));
});

module.exports = { getMedicines, createMedicine, dispensePrescription };