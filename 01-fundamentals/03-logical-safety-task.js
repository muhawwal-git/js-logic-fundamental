// const rawTenants = [ 
//     { 
//         id: 1,
//         personalInfo: {fullName: "Siti Aminah", whatsapp:"08123456789"},
//         account: { isPaid: true, discount: 50000}
//     },
//     {
//         id: 2,
//         personalInfo: {fullName: "", whatsapp: null},
//         account: { isPaid: false, discount: 0}
//     },
//     {
//         id: 3,
//         personalInfo: null,
//         account: null
//     }
// ];

// const formattedReports = rawTenants.map((tenant) => {
//     const {personalInfo, account} = tenant

//     return { 
//         displayName: personalInfo?.fullName || "Anonymous Tenant",
//         contact: personalInfo?.whatsapp ?? "No phone Registered",
//         discountValue: account?.discount ?? 0,
//         securityAlert: personalInfo?.fullName && tenant.account.isPaid === false && "!!! ACTION REQUIRED!!!"

//     };
// })

// console.table(formattedReports);


// ?.
const serverA = {
  id: "SRV-01",
  specs: {
    cpu: { brand: "Intel Xeon", core: 16 }
  }
};

const serverB = {
  id: "SRV-02",
  specs: null
};

const cpuBrandA = serverA.specs?.cpu.brand;
const cpuBrandB = serverB.specs?.cpu.brand;

console.log(cpuBrandA)
console.log(cpuBrandB);


// ||
const studentProfile = {
  nickname: "", // Kosong
  major: null, // Belum pilih jurusan
  gpa: 0, // Nilai belum keluar
  isAlumni: false // Masih mahasiswa aktif
};

const displayName = studentProfile.nickname || " New student";
const department = studentProfile.major || "genral engineering";
const currentStatus = studentProfile.isAlumni || "active student";

console.log(displayName);
console.log(department)
console.log(currentStatus);


// &&
const systemStatus = {
  isUrgent: true,
  isServerDown: false,
  isUnderMaintenance: true,
  adminContact: "admin@pnup.ac.id"
};

const maintenanceAlert = systemStatus.isUnderMaintenance && "system is updating"
const criticalError = systemStatus.isServerDown && "critical: server down"
const emailAction = systemStatus.isUrgent && `${systemStatus.adminContact}`

console.log(emailAction);
console.log(maintenanceAlert);
console.log(criticalError)


// gabungan
const roomInfo = {
  roomNumber: 101,
  occupant: {
    profile: {
      name: "", // Nama tidak diisi
      phone: null // Phone hampa
    },
    payment: {
      balance: 0, // Saldo nol
      hasDebt: true // Masih ada tunggakan
    }
  }
};

const finalName = roomInfo.occupant.profile.name || "Anonymous Tenant"
const finalPhone = roomInfo.occupant.profile?.phone ?? "No phone"
const currenBalance = roomInfo.occupant.payment.balance ?? 0
const debtAlert = (roomInfo.occupant.payment.hasDebt && roomInfo.occupant.payment.balance === 0) && "pay immadiately"