const prisma = require('../config/prisma');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getInventory = asyncHandler(async (req, res) => {
  const items = await prisma.inventoryItem.findMany();
  res.status(200).json(new ApiResponse(200, items, 'Inventory fetched'));
});
module.exports = { getInventory };