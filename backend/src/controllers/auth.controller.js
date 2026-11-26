// const bcrypt = require('bcryptjs');
// const prisma = require('../config/prisma');
// const ApiError = require('../utils/ApiError');
// const ApiResponse = require('../utils/ApiResponse');
// const asyncHandler = require('../utils/asyncHandler');
// const generateToken = require('../utils/generateToken');

// const login = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;

//   const user = await prisma.user.findUnique({ 
//     where: { email },
//     include: { doctorProfile: true, patientProfile: true }
//   });

//   if (!user) {
//     throw new ApiError(401, 'Invalid email or password');
//   }

//   const isPasswordValid = await bcrypt.compare(password, user.password);
//   if (!isPasswordValid) {
//     throw new ApiError(401, 'Invalid email or password');
//   }

//   const token = generateToken(user.id, user.role);
  
//   // Remove password from response
//   const { password: _, ...userWithoutPassword } = user;

//   res.status(200).json(
//     new ApiResponse(200, { user: userWithoutPassword, token }, 'Logged in successfully')
//   );
// });

// const getMe = asyncHandler(async (req, res) => {
//   const user = await prisma.user.findUnique({
//     where: { id: req.user.id },
//     include: { doctorProfile: true, patientProfile: true }
//   });
  
//   const { password: _, ...userWithoutPassword } = user;
//   res.status(200).json(new ApiResponse(200, userWithoutPassword, 'User profile fetched'));
// });

// module.exports = { login, getMe };
const bcrypt = require('bcryptjs');
const prisma = require('../config/prisma');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1. Find user by email
  const user = await prisma.user.findUnique({ 
    where: { email },
    include: { doctorProfile: true, patientProfile: true }
  });

  // 2. If no user found, return 401 immediately
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  // 3. Compare provided password with hashed password in DB
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password');
  }

  // 4. Generate JWT
  const token = generateToken(user.id, user.role);
  
  // 5. Remove password from response
  const { password: _, ...userWithoutPassword } = user;

  res.status(200).json(
    new ApiResponse(200, { user: userWithoutPassword, token }, 'Logged in successfully')
  );
});

const getMe = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    include: { doctorProfile: true, patientProfile: true }
  });
  
  const { password: _, ...userWithoutPassword } = user;
  res.status(200).json(new ApiResponse(200, userWithoutPassword, 'User profile fetched'));
});

module.exports = { login, getMe };