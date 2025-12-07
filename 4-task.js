const cpuTable = [
  { id: 1, brand: "Intel", model: "Core i5-12400F", cores: 6 },
  { id: 2, brand: "AMD", model: "Ryzen 5 5600X", cores: 6 },
  { id: 3, brand: "Intel", model: "Core i7-13700K", cores: 16 },
  { id: 4, brand: "AMD", model: "Ryzen 7 7800X3D", cores: 8 }
];
const cpuModels = cpuTable.map(cpu => cpu.model);
console.log(cpuModels);