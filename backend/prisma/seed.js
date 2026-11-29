// const { PrismaClient } = require('@prisma/client');
// const bcrypt = require('bcryptjs');

// const prisma = new PrismaClient();

// async function main() {
//   console.log('Starting seeding...');

//   // ---------------------------------------------------------
//   // 0. CLEAR EXISTING DATA (Prevents Unique Constraint Errors)
//   // ---------------------------------------------------------
//   console.log('Cleaning up existing database...');
//   await prisma.payment.deleteMany();
//   await prisma.invoiceItem.deleteMany();
//   await prisma.invoice.deleteMany();
//   await prisma.prescriptionItem.deleteMany();
//   await prisma.prescription.deleteMany();
//   await prisma.labRequest.deleteMany();
//   await prisma.admission.deleteMany();
//   await prisma.appointment.deleteMany();
//   await prisma.vitalSign.deleteMany();
//   await prisma.medicalRecord.deleteMany();
//   await prisma.patient.deleteMany();
//   await prisma.doctor.deleteMany();
//   await prisma.staff.deleteMany();
//   await prisma.user.deleteMany();
//   await prisma.bed.deleteMany();
//   await prisma.ward.deleteMany();
//   await prisma.medicineBatch.deleteMany();
//   await prisma.medicine.deleteMany();
//   await prisma.labTest.deleteMany();
//   await prisma.department.deleteMany();
  
//   console.log('Database cleaned. Inserting fresh data...');

//   // ---------------------------------------------------------
//   // 1. Create Departments
//   // ---------------------------------------------------------
//   const departments = await Promise.all([
//     prisma.department.create({ data: { name: 'Cardiology', description: 'Heart specialist' } }),
//     prisma.department.create({ data: { name: 'Neurology', description: 'Brain and nervous system' } }),
//     prisma.department.create({ data: { name: 'Pediatrics', description: 'Child care' } }),
//     prisma.department.create({ data: { name: 'Orthopedics', description: 'Bones and muscles' } }),
//   ]);

//   const passwordHash = await bcrypt.hash('password123', 10);

//   // ---------------------------------------------------------
//   // 2. Create Users based on Roles
//   // ---------------------------------------------------------
//   const usersData = [
//     { email: 'superadmin@medicore.com', firstName: 'Super', lastName: 'Admin', role: 'SUPER_ADMIN', phone: null },
//     { email: 'admin@medicore.com', firstName: 'Alex', lastName: 'Morgan', role: 'ADMIN', phone: null },
//     { email: 'doctor@medicore.com', firstName: 'James', lastName: 'Wilson', role: 'DOCTOR', phone: null },
//     { email: 'nurse@medicore.com', firstName: 'Sarah', lastName: 'Connor', role: 'NURSE', phone: null },
//     { email: 'reception@medicore.com', firstName: 'Emily', lastName: 'Clark', role: 'RECEPTIONIST', phone: null },
//     { email: 'pharmacist@medicore.com', firstName: 'John', lastName: 'Doe', role: 'PHARMACIST', phone: null },
//     { email: 'lab@medicore.com', firstName: 'Bruce', lastName: 'Banner', role: 'LAB_TECHNICIAN', phone: null },
//     { email: 'accountant@medicore.com', firstName: 'Peter', lastName: 'Parker', role: 'ACCOUNTANT', phone: null },
//     { email: 'patient@medicore.com', firstName: 'Olivia', lastName: 'Martin', role: 'PATIENT', phone: '+1 555-0198' },
//   ];

//   for (const u of usersData) {
//     const user = await prisma.user.create({
//       data: {
//         email: u.email,
//         password: passwordHash,
//         firstName: u.firstName,
//         lastName: u.lastName,
//         role: u.role,
//         phone: u.phone,
//       },
//     });

//     // Create specific profiles based on role
//     if (u.role === 'DOCTOR') {
//       await prisma.doctor.create({
//         data: {
//           userId: user.id,
//           departmentId: departments[0].id, // Cardiology
//           specialization: 'Interventional Cardiology',
//           licenseNumber: 'MD-12345',
//           consultationFee: 150.00,
//         },
//       });
//     } else if (u.role === 'PATIENT') {
//       await prisma.patient.create({
//         data: {
//           userId: user.id,
//           patientNumber: 'P-10984',
//           dob: new Date('1990-05-15'),
//           gender: 'FEMALE',
//           bloodGroup: 'O+',
//         },
//       });
//     }
//   }

//   // ---------------------------------------------------------
//   // 3. Create more mock Patients for the UI Table
//   // ---------------------------------------------------------
//   const p2 = await prisma.user.create({ 
//     data: { email: 'noah@test.com', password: passwordHash, firstName: 'Noah', lastName: 'Williams', role: 'PATIENT' } 
//   });
//   await prisma.patient.create({ 
//     data: { userId: p2.id, patientNumber: 'P-10985', dob: new Date('1985-11-20'), gender: 'MALE', bloodGroup: 'A-' } 
//   });

//   const p3 = await prisma.user.create({ 
//     data: { email: 'emma@test.com', password: passwordHash, firstName: 'Emma', lastName: 'Davis', role: 'PATIENT' } 
//   });
//   await prisma.patient.create({ 
//     data: { userId: p3.id, patientNumber: 'P-10986', dob: new Date('2010-02-10'), gender: 'FEMALE', bloodGroup: 'B+' } 
//   });

//   // ---------------------------------------------------------
//   // 4. Create Medicines
//   // ---------------------------------------------------------
//   await prisma.medicine.createMany({
//     data: [
//       { name: 'Amoxicillin 500mg', category: 'Antibiotics', price: 12.50 },
//       { name: 'Metformin 500mg', category: 'Diabetes', price: 8.00 },
//       { name: 'Atorvastatin 20mg', category: 'Cholesterol', price: 15.00 },
//       { name: 'Ibuprofen 400mg', category: 'Painkiller', price: 5.00 },
//     ],
//   });

//   // ---------------------------------------------------------
//   // 5. Create Wards and Beds
//   // ---------------------------------------------------------
//   const ward = await prisma.ward.create({ data: { name: 'General Ward A', type: 'General' } });
//   await prisma.bed.createMany({
//     data: [
//       { wardId: ward.id, bedNumber: 'A-01', status: 'AVAILABLE' },
//       { wardId: ward.id, bedNumber: 'A-02', status: 'OCCUPIED' },
//       { wardId: ward.id, bedNumber: 'A-03', status: 'AVAILABLE' },
//     ],
//   });

//   // ---------------------------------------------------------
//   // 6. Create Lab Tests
//   // ---------------------------------------------------------
//   await prisma.labTest.createMany({
//     data: [
//       { name: 'Complete Blood Count', price: 25.00 },
//       { name: 'Lipid Profile', price: 40.00 },
//       { name: 'Urinalysis', price: 15.00 },
//     ],
//   });

//   console.log('Seeding completed successfully.');
// }

// main()
//   .catch((e) => {
//     console.error(e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });





const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seeding...');

  // CLEANUP
  await prisma.payment.deleteMany();
  await prisma.invoiceItem.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.prescriptionItem.deleteMany();
  await prisma.prescription.deleteMany();
  await prisma.labRequest.deleteMany();
  await prisma.admission.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.vitalSign.deleteMany();
  await prisma.medicalRecord.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.user.deleteMany();
  await prisma.bed.deleteMany();
  await prisma.ward.deleteMany();
  await prisma.medicineBatch.deleteMany();
  await prisma.medicine.deleteMany();
  await prisma.labTest.deleteMany();
  await prisma.department.deleteMany();
  await prisma.inventoryItem.deleteMany();

  // DEPARTMENTS
  const depts = await Promise.all([
    prisma.department.create({ data: { name: 'Cardiology', description: 'Heart' } }),
    prisma.department.create({ data: { name: 'Neurology', description: 'Brain' } }),
  ]);

  const passwordHash = await bcrypt.hash('password123', 10);

  // USERS 
    // USERS
   
  const superAdminUser = await prisma.user.create({ data: { email: 'superadmin@medicore.com', password: passwordHash, firstName: 'Super', lastName: 'Admin', role: 'SUPER_ADMIN' } });
  const adminUser = await prisma.user.create({ data: { email: 'admin@medicore.com', password: passwordHash, firstName: 'Alex', lastName: 'Morgan', role: 'ADMIN' } });
  const doctorUser = await prisma.user.create({ data: { email: 'doctor@medicore.com', password: passwordHash, firstName: 'James', lastName: 'Wilson', role: 'DOCTOR' } });
  const nurseUser = await prisma.user.create({ data: { email: 'nurse@medicore.com', password: passwordHash, firstName: 'Sarah', lastName: 'Connor', role: 'NURSE' } });
  const receptionUser = await prisma.user.create({ data: { email: 'reception@medicore.com', password: passwordHash, firstName: 'Emily', lastName: 'Clark', role: 'RECEPTIONIST' } });
  const pharmacistUser = await prisma.user.create({ data: { email: 'pharmacist@medicore.com', password: passwordHash, firstName: 'John', lastName: 'Doe', role: 'PHARMACIST' } });
  const labTechUser = await prisma.user.create({ data: { email: 'lab@medicore.com', password: passwordHash, firstName: 'Bruce', lastName: 'Banner', role: 'LAB_TECHNICIAN' } });
  const accountantUser = await prisma.user.create({ data: { email: 'accountant@medicore.com', password: passwordHash, firstName: 'Peter', lastName: 'Parker', role: 'ACCOUNTANT' } });
  const patientUser = await prisma.user.create({ data: { email: 'patient@medicore.com', password: passwordHash, firstName: 'Olivia', lastName: 'Martin', role: 'PATIENT', phone: '+1 555-0198' } });
  // PROFILES
  const doctor = await prisma.doctor.create({ data: { userId: doctorUser.id, departmentId: depts[0].id, specialization: 'Cardiology', licenseNumber: 'MD-123', consultationFee: 150.00 } });
  const patient = await prisma.patient.create({ data: { userId: patientUser.id, patientNumber: 'P-10984', dob: new Date('1990-05-15'), gender: 'FEMALE', bloodGroup: 'O+' } });

  // APPOINTMENTS
  await prisma.appointment.create({
    data: { patientId: patient.id, doctorId: doctor.id, dateTime: new Date(), reason: 'Routine Checkup', status: 'CHECKED_IN' }
  });

  // MEDICAL RECORDS
  await prisma.medicalRecord.create({
    data: { patientId: patient.id, doctorId: doctor.id, symptoms: 'Chest pain', diagnosis: 'Mild Arrhythmia', treatment: 'Prescribed beta blockers' }
  });

  // WARDS & BEDS
  const ward = await prisma.ward.create({ data: { name: 'General Ward A', type: 'General' } });
  const bed = await prisma.bed.create({ data: { wardId: ward.id, bedNumber: 'A-01', status: 'AVAILABLE' } });

  // IPD ADMISSION
  await prisma.admission.create({
    data: { patientId: patient.id, doctorId: doctor.id, bedId: bed.id, status: 'ACTIVE' }
  });

  // LAB TESTS & REQUESTS
  const labTest = await prisma.labTest.create({ data: { name: 'Complete Blood Count', price: 25.00 } });
  await prisma.labRequest.create({
    data: { patientId: patient.id, doctorId: doctor.id, testId: labTest.id, status: 'PROCESSING' }
  });

  // INVOICES
  await prisma.invoice.create({
    data: { invoiceNumber: 'INV-1001', patientId: patient.id, totalAmount: 150.00, status: 'PENDING', items: { create: [{ description: 'Consultation', amount: 150, quantity: 1 }] } }
  });

  // INVENTORY
  await prisma.inventoryItem.createMany({
    data: [
      { name: 'Surgical Gloves', category: 'Consumables', quantity: 500, reorderLevel: 100, price: 0.50 },
      { name: 'Syringes', category: 'Consumables', quantity: 1200, reorderLevel: 200, price: 0.20 }
    ]
  });

  console.log('Seeding completed successfully.');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });