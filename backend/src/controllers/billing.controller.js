const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const createInvoice = asyncHandler(async (req, res) => {
  const { patientId, items } = req.body; // items: [{ description, amount, quantity }]

  const totalAmount = items.reduce((acc, item) => acc + (item.amount * item.quantity), 0);
  const invoiceNumber = `INV-${Date.now()}`;

  const invoice = await prisma.invoice.create({
    data: {
      invoiceNumber,
      patientId,
      totalAmount,
      status: 'PENDING',
      items: {
        create: items
      }
    },
    include: { items: true, patient: { include: { user: true } } }
  });

  res.status(201).json(new ApiResponse(201, invoice, 'Invoice generated'));
});

const processPayment = asyncHandler(async (req, res) => {
  const { invoiceId, amount, method, transactionId } = req.body;

  const invoice = await prisma.invoice.findUnique({ 
    where: { id: invoiceId },
    include: { payments: true }
  });
  
  if (!invoice) throw new ApiError(404, 'Invoice not found');

  const totalPaidSoFar = invoice.payments.reduce((acc, p) => acc + Number(p.amount), 0);
  const newTotalPaid = totalPaidSoFar + Number(amount);

  let newStatus = invoice.status;
  if (newTotalPaid >= Number(invoice.totalAmount)) {
    newStatus = 'PAID';
  } else if (newTotalPaid > 0) {
    newStatus = 'PARTIALLY_PAID';
  }

  // Transaction to record payment and update invoice status
  const result = await prisma.$transaction(async (tx) => {
    const payment = await tx.payment.create({
      data: { invoiceId, amount, method, transactionId }
    });

    await tx.invoice.update({
      where: { id: invoiceId },
      data: { status: newStatus }
    });

    return payment;
  });

  res.status(201).json(new ApiResponse(201, result, 'Payment recorded successfully'));
});

const getInvoices = asyncHandler(async (req, res) => {
  const invoices = await prisma.invoice.findMany({
    include: { patient: { include: { user: true } }, payments: true },
    orderBy: { createdAt: 'desc' }
  });
  res.status(200).json(new ApiResponse(200, invoices, 'Invoices fetched'));
});

module.exports = { createInvoice, processPayment, getInvoices };